// Supabase Edge Function: send-email
// Sends emails via AgentMail API with retry logic and error handling

import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface SendEmailRequest {
  queueId: string;
  to: string;
  subject: string;
  body: string;
  metadata?: Record<string, any>;
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  // Parse request body once and store it
  let requestData: SendEmailRequest;
  let supabase;
  
  try {
    requestData = (await req.json()) as SendEmailRequest;
    const { queueId, to, subject, body, metadata = {} } = requestData;

    if (!queueId || !to || !subject || !body) {
      throw new Error("Missing required fields: queueId, to, subject, body");
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    supabase = createClient(supabaseUrl, supabaseKey);

    // Get AgentMail credentials from Replit Connectors
    const agentMailApiKey = await getAgentMailApiKey();

    // Send email via AgentMail
    const messageId = await sendViaAgentMail({
      apiKey: agentMailApiKey,
      to,
      subject,
      body,
    });

    // Update email_queue status
    await supabase
      .from("email_queue")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
      })
      .eq("id", queueId);

    // Log the sent email
    const { data: queueData } = await supabase
      .from("email_queue")
      .select("user_id, enrollment_id, sequence_id")
      .eq("id", queueId)
      .single();

    if (queueData) {
      const { data: enrollmentData } = await supabase
        .from("email_enrollments")
        .select("campaign_id")
        .eq("id", queueData.enrollment_id)
        .single();

      await supabase.from("email_logs").insert({
        queue_id: queueId,
        user_id: queueData.user_id,
        campaign_id: enrollmentData?.campaign_id,
        sequence_id: queueData.sequence_id,
        email_address: to,
        subject,
        body,
        sent_at: new Date().toISOString(),
        agentmail_message_id: messageId,
        metadata,
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        messageId,
        queueId,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error sending email:", error);

    // Try to update queue status with retry logic
    if (requestData?.queueId) {
      try {
        // Initialize Supabase if not already done
        if (!supabase) {
          const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
          const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
          supabase = createClient(supabaseUrl, supabaseKey);
        }

        // Get current retry count
        const { data: queueItem } = await supabase
          .from("email_queue")
          .select("retry_count")
          .eq("id", requestData.queueId)
          .single();

        const currentRetries = queueItem?.retry_count || 0;
        const maxRetries = 3;

        if (currentRetries < maxRetries) {
          // Calculate exponential backoff delay (1hr, 4hr, 16hr)
          const delayHours = Math.pow(4, currentRetries);
          const retryTime = new Date();
          retryTime.setHours(retryTime.getHours() + delayHours);

          // Mark for retry with exponential backoff
          await supabase
            .from("email_queue")
            .update({
              status: "pending", // Re-queue for retry
              error_message: error.message,
              retry_count: currentRetries + 1,
              scheduled_for: retryTime.toISOString(),
            })
            .eq("id", requestData.queueId);

          console.log(
            `Email ${requestData.queueId} failed, retry ${currentRetries + 1}/${maxRetries} scheduled for ${delayHours}h from now`
          );
        } else {
          // Max retries reached, mark as permanently failed
          await supabase
            .from("email_queue")
            .update({
              status: "failed",
              error_message: `Max retries (${maxRetries}) exceeded: ${error.message}`,
              retry_count: currentRetries + 1,
            })
            .eq("id", requestData.queueId);

          console.log(
            `Email ${requestData.queueId} permanently failed after ${maxRetries} retries`
          );
        }
      } catch (updateError) {
        console.error("Failed to update queue status:", updateError);
      }
    }

    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});

// Get AgentMail API key from Replit Connectors
async function getAgentMailApiKey(): Promise<string> {
  const hostname = Deno.env.get("REPLIT_CONNECTORS_HOSTNAME");
  const xReplitToken = Deno.env.get("REPL_IDENTITY")
    ? "repl " + Deno.env.get("REPL_IDENTITY")
    : Deno.env.get("WEB_REPL_RENEWAL")
    ? "depl " + Deno.env.get("WEB_REPL_RENEWAL")
    : null;

  if (!xReplitToken || !hostname) {
    throw new Error("Replit environment variables not found");
  }

  const response = await fetch(
    `https://${hostname}/api/v2/connection?include_secrets=true&connector_names=agentmail`,
    {
      headers: {
        Accept: "application/json",
        X_REPLIT_TOKEN: xReplitToken,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch AgentMail credentials: ${response.statusText}`);
  }

  const data = await response.json();
  const connectionSettings = data.items?.[0];

  if (!connectionSettings || !connectionSettings.settings.api_key) {
    throw new Error("AgentMail not connected or API key missing");
  }

  return connectionSettings.settings.api_key;
}

// Send email via AgentMail API
async function sendViaAgentMail({
  apiKey,
  to,
  subject,
  body,
}: {
  apiKey: string;
  to: string;
  subject: string;
  body: string;
}): Promise<string> {
  const response = await fetch("https://api.agentmail.to/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      to: [to],
      subject,
      html: body,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`AgentMail API error: ${response.status} - ${errorText}`);
  }

  const result = await response.json();
  return result.id || result.messageId || "unknown";
}
