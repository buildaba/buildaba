// Supabase Edge Function: resend-webhook
// Purpose: Handle Resend webhook events (unsubscribes, bounces, etc.)
// Syncs unsubscribes from Resend back to database

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, svix-id, svix-timestamp, svix-signature",
};

interface ResendWebhookEvent {
  type: string;
  created_at: string;
  data: {
    email_id?: string;
    to?: string;
    from?: string;
    subject?: string;
    tags?: Array<{ name: string; value: string }>;
  };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !serviceRoleKey) {
      throw new Error("Missing required environment variables");
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);

    // Parse webhook payload
    const event: ResendWebhookEvent = await req.json();

    console.log("Received Resend webhook event:", event.type);

    // Handle different event types
    switch (event.type) {
      case "email.complained":
      case "email.unsubscribed": {
        // User clicked unsubscribe via Resend's interface
        const emailAddress = event.data.to;
        
        if (!emailAddress) {
          console.log("No email address in event");
          break;
        }

        console.log(`Processing unsubscribe for: ${emailAddress}`);

        // Find user by email
        const { data: authUser, error: userError } = await supabase.auth.admin.listUsers();
        if (userError) throw userError;

        const user = authUser.users.find((u) => u.email === emailAddress);
        if (!user) {
          console.log(`User not found for email: ${emailAddress}`);
          break;
        }

        // Update email preferences
        await supabase
          .from("email_preferences")
          .upsert({
            user_id: user.id,
            unsubscribed_all: event.type === "email.complained",
            unsubscribed_marketing: true,
            updated_at: new Date().toISOString(),
          });

        // Cancel all pending emails for this user
        await supabase
          .from("email_queue")
          .update({ status: "cancelled" })
          .eq("user_id", user.id)
          .in("status", ["pending", "sending"]);

        // Update enrollments
        await supabase
          .from("email_enrollments")
          .update({ status: "unsubscribed" })
          .eq("user_id", user.id)
          .eq("status", "active");

        console.log(`Unsubscribed ${emailAddress} from all campaigns`);
        break;
      }

      case "email.bounced": {
        // Email bounced - log it
        const emailAddress = event.data.to;
        console.log(`Email bounced: ${emailAddress}`);
        
        // You could add bounce handling logic here
        // For now, just log it
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return new Response(
      JSON.stringify({ success: true, received: event.type }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error processing Resend webhook:", error);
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
