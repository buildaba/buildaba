// Supabase Edge Function: enroll-user-in-campaign
// Purpose: Enroll a user in an email campaign and schedule initial emails
// Called by database triggers or manually

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface EnrollmentRequest {
  userId: string;
  campaignId: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // SECURITY: Only allow requests with service role key
    const authHeader = req.headers.get("Authorization");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Missing authorization header" }),
        {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const providedKey = authHeader.replace("Bearer ", "");
    if (providedKey !== serviceRoleKey) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        {
          status: 403,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");

    if (!supabaseUrl || !serviceRoleKey) {
      throw new Error("Supabase credentials not configured");
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { userId, campaignId }: EnrollmentRequest = await req.json();

    if (!userId || !campaignId) {
      return new Response(
        JSON.stringify({ error: "Missing userId or campaignId" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log(`Enrolling user ${userId} in campaign ${campaignId}`);

    // Check if user is already enrolled
    const { data: existingEnrollment } = await supabase
      .from("email_enrollments")
      .select("id, status")
      .eq("user_id", userId)
      .eq("campaign_id", campaignId)
      .single();

    if (existingEnrollment) {
      if (existingEnrollment.status === "active") {
        return new Response(
          JSON.stringify({
            message: "User already enrolled in this campaign",
            enrollmentId: existingEnrollment.id,
          }),
          {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      } else {
        // Reactivate enrollment
        const { data: reactivated, error: reactivateError } = await supabase
          .from("email_enrollments")
          .update({
            status: "active",
            enrolled_at: new Date().toISOString(),
          })
          .eq("id", existingEnrollment.id)
          .select()
          .single();

        if (reactivateError) throw reactivateError;

        console.log(`Reactivated enrollment ${reactivated.id}`);
      }
    }

    // Get campaign sequences
    const { data: sequences, error: sequencesError } = await supabase
      .from("email_sequences")
      .select("*")
      .eq("campaign_id", campaignId)
      .eq("status", "active")
      .order("sequence_order", { ascending: true });

    if (sequencesError) throw sequencesError;

    if (!sequences || sequences.length === 0) {
      throw new Error(`No active sequences found for campaign ${campaignId}`);
    }

    console.log(`Found ${sequences.length} sequences for campaign`);

    // Check user's email preferences
    const { data: preferences } = await supabase
      .from("email_preferences")
      .select("*")
      .eq("user_id", userId)
      .single();

    // Skip if user has unsubscribed from all emails
    if (preferences?.unsubscribed_all) {
      console.log(`User ${userId} has unsubscribed from all emails`);
      return new Response(
        JSON.stringify({
          message: "User has unsubscribed from all emails",
          enrolled: false,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Get campaign details to check type
    const { data: campaign } = await supabase
      .from("email_campaigns")
      .select("trigger_type")
      .eq("id", campaignId)
      .single();

    // Check marketing preferences for marketing campaigns
    if (
      campaign?.trigger_type === "premium_click" ||
      campaign?.trigger_type === "manual"
    ) {
      if (preferences?.unsubscribed_marketing) {
        console.log(`User ${userId} has unsubscribed from marketing emails`);
        return new Response(
          JSON.stringify({
            message: "User has unsubscribed from marketing emails",
            enrolled: false,
          }),
          {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
    }

    // Create enrollment if it doesn't exist
    let enrollmentId = existingEnrollment?.id;
    if (!existingEnrollment) {
      const { data: newEnrollment, error: enrollmentError } = await supabase
        .from("email_enrollments")
        .insert({
          user_id: userId,
          campaign_id: campaignId,
          status: "active",
        })
        .select()
        .single();

      if (enrollmentError) throw enrollmentError;
      enrollmentId = newEnrollment.id;
      console.log(`Created enrollment ${enrollmentId}`);
    }

    // Schedule all sequence emails
    const now = new Date();
    const queueItems = sequences.map((sequence) => {
      const scheduledTime = new Date(
        now.getTime() + sequence.delay_hours * 60 * 60 * 1000
      );
      return {
        enrollment_id: enrollmentId,
        sequence_id: sequence.id,
        user_id: userId,
        scheduled_for: scheduledTime.toISOString(),
        status: "pending",
      };
    });

    const { data: queuedEmails, error: queueError } = await supabase
      .from("email_queue")
      .insert(queueItems)
      .select();

    if (queueError) throw queueError;

    console.log(`Scheduled ${queuedEmails.length} emails for user ${userId}`);

    return new Response(
      JSON.stringify({
        success: true,
        enrollmentId,
        scheduledEmails: queuedEmails.length,
        sequences: sequences.map((s) => ({
          order: s.sequence_order,
          delay_hours: s.delay_hours,
        })),
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error enrolling user:", error);
    return new Response(
      JSON.stringify({
        error: error.message,
        success: false,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
