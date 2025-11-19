// Supabase Edge Function: resend-webhook
// Purpose: Handle Resend webhook events (unsubscribes, bounces, etc.)
// Syncs unsubscribes from Resend back to database
// SECURITY: Verifies Svix/Resend webhook signatures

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

// Convert base64url to base64
function base64urlToBase64(base64url: string): string {
  // Replace URL-safe characters with standard base64 characters
  let base64 = base64url.replace(/-/g, "+").replace(/_/g, "/");
  // Add padding if necessary
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }
  return base64;
}

// Verify Svix webhook signature
async function verifySvixSignature(
  payload: string,
  headers: Headers
): Promise<boolean> {
  const svixId = headers.get("svix-id");
  const svixTimestamp = headers.get("svix-timestamp");
  const svixSignature = headers.get("svix-signature");
  const webhookSecret = Deno.env.get("RESEND_WEBHOOK_SECRET");

  if (!svixId || !svixTimestamp || !svixSignature || !webhookSecret) {
    console.error("Missing Svix headers or webhook secret");
    return false;
  }

  try {
    // Svix webhook secret format: "whsec_" followed by base64url-encoded key
    const secretKey = webhookSecret.startsWith("whsec_") 
      ? webhookSecret.slice(6)  // Remove "whsec_" prefix
      : webhookSecret;

    // Convert base64url to base64, then decode
    const base64Key = base64urlToBase64(secretKey);
    const decodedSecret = Uint8Array.from(atob(base64Key), c => c.charCodeAt(0));

    // Svix signature format: svix-id.svix-timestamp.payload
    const signedContent = `${svixId}.${svixTimestamp}.${payload}`;
    
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      decodedSecret,
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );

    const signature = await crypto.subtle.sign(
      "HMAC",
      key,
      encoder.encode(signedContent)
    );

    const signatureBase64 = btoa(String.fromCharCode(...new Uint8Array(signature)));
    
    // Svix sends multiple signatures separated by spaces
    // Format: "v1,<signature> v1,<signature2>"
    const signatures = svixSignature.split(" ");
    for (const sig of signatures) {
      const parts = sig.split(",");
      if (parts.length === 2 && parts[1] === signatureBase64) {
        console.log("Svix signature verified successfully");
        return true;
      }
    }

    console.error("Svix signature verification failed: no matching signature");
    return false;
  } catch (error) {
    console.error("Error during Svix signature verification:", error);
    return false;
  }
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

    // Read raw body for signature verification
    const rawBody = await req.text();

    // SECURITY: Verify webhook signature
    const isValid = await verifySvixSignature(rawBody, req.headers);
    if (!isValid) {
      console.error("Invalid webhook signature");
      return new Response(
        JSON.stringify({ error: "Invalid signature" }),
        {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);

    // Parse webhook payload
    const event: ResendWebhookEvent = JSON.parse(rawBody);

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
