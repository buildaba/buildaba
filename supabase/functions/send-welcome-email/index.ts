import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface WelcomeEmailRequest {
  practiceModel?: string;
  state?: string;
  dashboardUrl: string;
}

async function getAgentMailApiKey() {
  const hostname = Deno.env.get("REPLIT_CONNECTORS_HOSTNAME");
  const xReplitToken = Deno.env.get("REPL_IDENTITY")
    ? "repl " + Deno.env.get("REPL_IDENTITY")
    : Deno.env.get("WEB_REPL_RENEWAL")
    ? "depl " + Deno.env.get("WEB_REPL_RENEWAL")
    : null;

  if (!hostname || !xReplitToken) {
    throw new Error("Replit credentials not found");
  }

  const response = await fetch(
    "https://" +
      hostname +
      "/api/v2/connection?include_secrets=true&connector_names=agentmail",
    {
      headers: {
        Accept: "application/json",
        X_REPLIT_TOKEN: xReplitToken,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch AgentMail credentials");
  }

  const data = await response.json();
  const connectionSettings = data.items?.[0];

  if (!connectionSettings || !connectionSettings.settings.api_key) {
    throw new Error("AgentMail not connected");
  }

  return connectionSettings.settings.api_key;
}

function getWelcomeEmailTemplate(data: WelcomeEmailRequest): string {
  const { email, practiceModel, state, dashboardUrl } = data;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Build ABA</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #f9fafb;">
      <table role="presentation" style="width: 100%; border-collapse: collapse;">
        <tr>
          <td align="center" style="padding: 40px 20px;">
            <table role="presentation" style="width: 100%; max-width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              
              <tr>
                <td style="padding: 40px 40px 20px;">
                  <h1 style="margin: 0 0 24px; font-size: 28px; font-weight: 700; color: #111827; line-height: 1.3;">
                    Welcome to Build ABA! 👋
                  </h1>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 20px;">
                  <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: #374151;">
                    Hi there,
                  </p>
                  <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: #374151;">
                    You just completed the Practice Model Assessment for Build ABA${
                      practiceModel
                        ? ` and discovered that the <strong>${practiceModel}</strong> model might be a great fit for you`
                        : ""
                    }!
                  </p>
                  <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: #374151;">
                    This is the beginning of your journey to building an independent BCBA practice. Here's what you can do next:
                  </p>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 24px;">
                  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #fef3c7; border-radius: 6px; padding: 20px;">
                    <tr>
                      <td>
                        <h2 style="margin: 0 0 12px; font-size: 18px; font-weight: 600; color: #92400e;">
                          🎯 Your Next Steps
                        </h2>
                        <ul style="margin: 0; padding-left: 20px; color: #92400e;">
                          <li style="margin-bottom: 8px;">Explore your personalized dashboard</li>
                          <li style="margin-bottom: 8px;">Download practice templates and tools</li>
                          <li style="margin-bottom: 8px;">${
                            state
                              ? `Review ${state}-specific compliance requirements`
                              : "Review your state compliance requirements"
                          }</li>
                          <li style="margin-bottom: 0;">Start building your practice launch plan</li>
                        </ul>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 32px;" align="center">
                  <a href="${dashboardUrl}" style="display: inline-block; padding: 14px 32px; background-color: #f8d481; color: #000000; text-decoration: none; font-weight: 600; font-size: 16px; border-radius: 6px; text-align: center;">
                    Go to My Dashboard →
                  </a>
                </td>
              </tr>

              <tr>
                <td style="padding: 0 40px 32px; border-top: 1px solid #e5e7eb;">
                  <p style="margin: 24px 0 0; font-size: 14px; line-height: 1.6; color: #6b7280;">
                    Questions? Reply to this email - I read every message.<br>
                    <br>
                    Best,<br>
                    <strong>The Build ABA Team</strong>
                  </p>
                </td>
              </tr>

              <tr>
                <td style="padding: 20px 40px; background-color: #f9fafb; border-radius: 0 0 8px 8px;">
                  <p style="margin: 0; font-size: 12px; color: #9ca3af; text-align: center;">
                    Build ABA | Helping BCBAs Build Independent Practices
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Get authorization token
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing authorization header" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 401 }
      );
    }

    // Create Supabase client with user's auth token
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: {
        headers: {
          Authorization: authHeader,
        },
      },
    });

    // Verify user is authenticated and get their email
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return new Response(
        JSON.stringify({ success: false, error: "Unauthorized" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 401 }
      );
    }

    const requestData: WelcomeEmailRequest = await req.json();
    const { practiceModel, state, dashboardUrl } = requestData;

    // Use the authenticated user's email (don't trust client input)
    const email = user.email!;

    // Get AgentMail API key
    const apiKey = await getAgentMailApiKey();

    // Get inbox list to find the inbox ID
    const inboxesResponse = await fetch(
      "https://api.agentmail.to/inboxes",
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!inboxesResponse.ok) {
      throw new Error("Failed to fetch AgentMail inboxes");
    }

    const inboxes = await inboxesResponse.json();

    if (!inboxes || inboxes.length === 0) {
      throw new Error(
        "No AgentMail inbox found. Please create an inbox in AgentMail dashboard."
      );
    }

    const inboxId = inboxes[0].id;

    // Generate email HTML
    const emailHtml = getWelcomeEmailTemplate(requestData);

    // Send email via AgentMail
    const sendResponse = await fetch(
      `https://api.agentmail.to/inboxes/${inboxId}/messages/send`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: email,
          subject: practiceModel
            ? `Welcome to Build ABA - Your ${practiceModel} Journey Starts Here`
            : "Welcome to Build ABA - Let's Build Your Practice",
          html: emailHtml,
          text: `Welcome to Build ABA! You just completed the Practice Model Assessment${
            practiceModel
              ? ` and discovered that the ${practiceModel} model might be a great fit for you`
              : ""
          }. Visit your dashboard to get started: ${dashboardUrl}`,
        }),
      }
    );

    if (!sendResponse.ok) {
      const errorText = await sendResponse.text();
      throw new Error(`Failed to send email: ${errorText}`);
    }

    const result = await sendResponse.json();

    return new Response(
      JSON.stringify({
        success: true,
        messageId: result.message_id,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error sending welcome email:", error);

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
