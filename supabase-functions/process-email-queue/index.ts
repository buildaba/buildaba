// Supabase Edge Function: process-email-queue
// Purpose: Process pending emails from the queue and send them via Resend
// Scheduled to run every 5 minutes via cron job

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // SECURITY: Only allow requests with service role key (for cron jobs)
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
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!supabaseUrl || !serviceRoleKey || !resendApiKey) {
      throw new Error("Missing required environment variables");
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);

    console.log("Starting email queue processing...");

    // Get pending emails that are due to be sent
    const now = new Date().toISOString();
    const { data: pendingEmails, error: queueError } = await supabase
      .from("email_queue")
      .select(
        `
        *,
        email_sequences (*),
        email_enrollments (
          user_id,
          campaign_id,
          email_campaigns (*)
        )
      `
      )
      .eq("status", "pending")
      .lte("scheduled_for", now)
      .limit(50);

    if (queueError) throw queueError;

    if (!pendingEmails || pendingEmails.length === 0) {
      console.log("No pending emails to process");
      return new Response(
        JSON.stringify({
          success: true,
          processed: 0,
          message: "No emails to process",
        }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log(`Found ${pendingEmails.length} emails to process`);

    const results = {
      sent: 0,
      failed: 0,
      skipped: 0,
    };

    // Process each email
    for (const emailItem of pendingEmails) {
      try {
        // Mark as sending
        await supabase
          .from("email_queue")
          .update({ status: "sending" })
          .eq("id", emailItem.id);

        const userId = emailItem.user_id;
        const sequence = emailItem.email_sequences;
        const enrollment = emailItem.email_enrollments;
        const campaign = enrollment.email_campaigns;

        // Get user details
        const { data: user, error: userError } = await supabase.auth.admin.getUserById(userId);
        
        if (userError || !user) {
          throw new Error(`User ${userId} not found`);
        }

        const userEmail = user.user.email;

        // Get user profile for personalization
        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, email")
          .eq("id", userId)
          .single();

        const { data: quizResponses } = await supabase
          .from("quiz_responses")
          .select("state")
          .eq("user_id", userId)
          .single();

        const { data: trackScores } = await supabase
          .from("track_scores")
          .select("top_track")
          .eq("user_id", userId)
          .single();

        // Check email preferences
        const { data: preferences } = await supabase
          .from("email_preferences")
          .select("*")
          .eq("user_id", userId)
          .single();

        if (preferences?.unsubscribed_all) {
          console.log(`Skipping: User ${userId} unsubscribed from all`);
          await supabase
            .from("email_queue")
            .update({ status: "cancelled" })
            .eq("id", emailItem.id);
          results.skipped++;
          continue;
        }

        // Personalize email content
        const firstName = profile?.full_name?.split(" ")[0] || "there";
        const state = quizResponses?.state || "your state";
        const practiceModel = trackScores?.top_track || "your practice model";

        let subject = sequence.subject_template;
        let body = sequence.body_template;

        // Replace personalization tokens
        subject = subject
          .replace(/\{\{firstName\}\}/g, firstName)
          .replace(/\{\{state\}\}/g, state)
          .replace(/\{\{practiceModel\}\}/g, practiceModel);

        body = body
          .replace(/\{\{firstName\}\}/g, firstName)
          .replace(/\{\{state\}\}/g, state)
          .replace(/\{\{practiceModel\}\}/g, practiceModel);

        // Add unsubscribe link
        const unsubscribeToken =
          preferences?.unsubscribe_token ||
          crypto.randomUUID().replace(/-/g, "");
        
        if (!preferences?.unsubscribe_token) {
          await supabase
            .from("email_preferences")
            .upsert({
              user_id: userId,
              unsubscribe_token: unsubscribeToken,
            });
        }

        // Fix unsubscribe URL to use functions domain (not database URL)
        const supabaseProjectRef = Deno.env.get("SUPABASE_URL")?.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1];
        const unsubscribeUrl = `https://${supabaseProjectRef}.functions.supabase.co/unsubscribe?token=${unsubscribeToken}`;
        body += `\n\n<p style="color: #666; font-size: 12px; margin-top: 40px;"><a href="${unsubscribeUrl}" style="color: #666;">Unsubscribe</a> from these emails</p>`;

        // Send email via Resend
        console.log(`Sending email to ${userEmail}: ${subject}`);

        const resendResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "hello@updates.buildaba.com",
            to: [userEmail],
            subject: subject,
            html: body,
            tags: [
              { name: "user_id", value: userId },
              { name: "campaign_id", value: campaign.id },
              { name: "campaign_name", value: campaign.name },
            ],
          }),
        });

        const resendData = await resendResponse.json();

        if (!resendResponse.ok) {
          throw new Error(
            `Resend API error: ${resendData.message || "Unknown error"}`
          );
        }

        // Log successful send
        await supabase.from("email_logs").insert({
          queue_id: emailItem.id,
          user_id: userId,
          campaign_id: campaign.id,
          sequence_id: sequence.id,
          email_address: userEmail,
          subject: subject,
          body: body,
          sent_at: new Date().toISOString(),
          metadata: { resend_id: resendData.id },
        });

        // Update queue status
        await supabase
          .from("email_queue")
          .update({
            status: "sent",
            sent_at: new Date().toISOString(),
          })
          .eq("id", emailItem.id);

        // Update enrollment last sent sequence
        await supabase
          .from("email_enrollments")
          .update({
            last_sent_sequence_id: sequence.id,
          })
          .eq("id", emailItem.enrollment_id);

        results.sent++;
        console.log(`Successfully sent email ${emailItem.id}`);
      } catch (error) {
        console.error(`Error processing email ${emailItem.id}:`, error);

        // Update retry count
        const newRetryCount = (emailItem.retry_count || 0) + 1;
        const maxRetries = 3;

        if (newRetryCount >= maxRetries) {
          // Mark as failed after max retries
          await supabase
            .from("email_queue")
            .update({
              status: "failed",
              error_message: error.message,
              retry_count: newRetryCount,
            })
            .eq("id", emailItem.id);
        } else {
          // Reset to pending for retry
          await supabase
            .from("email_queue")
            .update({
              status: "pending",
              error_message: error.message,
              retry_count: newRetryCount,
            })
            .eq("id", emailItem.id);
        }

        results.failed++;
      }
    }

    console.log(
      `Queue processing complete: ${results.sent} sent, ${results.failed} failed, ${results.skipped} skipped`
    );

    return new Response(
      JSON.stringify({
        success: true,
        processed: pendingEmails.length,
        results,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error processing queue:", error);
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
