// Supabase Edge Function: process-email-queue
// Processes pending emails from the queue and sends them via send-email function
// Should be called by a cron job every 15 minutes

import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface EmailTemplate {
  subject: string;
  body: string;
}

interface UserData {
  firstName: string;
  topTrack: string;
  state: string;
  email: string;
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Initialize Supabase client with service role
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get pending emails scheduled for now or earlier
    const { data: pendingEmails, error: fetchError } = await supabase
      .from("email_queue")
      .select(`
        *,
        sequence:email_sequences(*),
        enrollment:email_enrollments(
          user:profiles(*),
          campaign:email_campaigns(*)
        )
      `)
      .eq("status", "pending")
      .lte("scheduled_for", new Date().toISOString())
      .limit(50); // Process 50 at a time

    if (fetchError) {
      console.error("Error fetching pending emails:", fetchError);
      throw fetchError;
    }

    if (!pendingEmails || pendingEmails.length === 0) {
      return new Response(
        JSON.stringify({ processed: 0, message: "No pending emails" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 200,
        }
      );
    }

    console.log(`Processing ${pendingEmails.length} pending emails`);

    let successCount = 0;
    let failCount = 0;

    // Process each email
    for (const queueItem of pendingEmails) {
      try {
        const user = queueItem.enrollment?.user;
        const sequence = queueItem.sequence;

        if (!user || !sequence) {
          console.error("Missing user or sequence data:", queueItem.id);
          continue;
        }

        // Check if user has unsubscribed
        const { data: preferences } = await supabase
          .from("email_preferences")
          .select("unsubscribed_all, unsubscribe_token")
          .eq("user_id", user.id)
          .single();

        if (preferences?.unsubscribed_all) {
          console.log(`User ${user.id} has unsubscribed, skipping email`);
          // Mark as cancelled
          await supabase
            .from("email_queue")
            .update({ status: "cancelled" })
            .eq("id", queueItem.id);
          continue;
        }

        // Get user data for personalization
        const { data: trackScores } = await supabase
          .from("track_scores")
          .select("top_track")
          .eq("user_id", user.id)
          .single();

        const { data: quizResponses } = await supabase
          .from("quiz_responses")
          .select("state")
          .eq("user_id", user.id)
          .single();

        const userData: UserData = {
          firstName: user.full_name?.split(" ")[0] || "there",
          topTrack: trackScores?.top_track || "SUP",
          state: quizResponses?.state || "CA",
          email: user.email,
        };

        // Render email template
        const { subject, body } = renderEmailTemplate(
          sequence.body_template,
          userData
        );

        // Add unsubscribe link
        const unsubscribeLink = `https://buildaba.com/unsubscribe?token=${preferences?.unsubscribe_token || ""}`;
        const finalBody = body.replace(/\{\{unsubscribe_link\}\}/g, unsubscribeLink);

        // Call send-email Edge Function
        const { data: sendResult, error: sendError } = await supabase.functions.invoke(
          "send-email",
          {
            body: {
              queueId: queueItem.id,
              to: user.email,
              subject,
              body: finalBody,
            },
          }
        );

        if (sendError) {
          console.error(`Failed to send email ${queueItem.id}:`, sendError);
          failCount++;
        } else {
          console.log(`Email sent successfully: ${queueItem.id}`);
          successCount++;
        }
      } catch (emailError) {
        console.error(`Error processing email ${queueItem.id}:`, emailError);
        failCount++;
      }
    }

    return new Response(
      JSON.stringify({
        processed: successCount + failCount,
        success: successCount,
        failed: failCount,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error in process-email-queue:", error);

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

// =====================================================
// TEMPLATE RENDERING (simplified version)
// =====================================================

function getPracticeModelName(code: string): string {
  const models: Record<string, string> = {
    SUP: "Supervision Practice",
    PAR: "Parent Coaching",
    CON: "Consulting & Training",
    ASS: "Assessment Services",
    CLI: "1:1 Clinical Practice",
    HYB: "Hybrid Model",
  };
  return models[code] || "Independent Practice";
}

function getStateName(code: string): string {
  const states: Record<string, string> = {
    CA: "California",
    TX: "Texas",
    FL: "Florida",
    NY: "New York",
    // Add more as needed
  };
  return states[code] || code;
}

function personalizeEmail(template: string, userData: UserData): string {
  const practiceModelName = getPracticeModelName(userData.topTrack);

  const replacements: Record<string, string> = {
    "{{first_name}}": userData.firstName,
    "{{practice_model}}": practiceModelName,
    "{{practice_model_code}}": userData.topTrack,
    "{{state}}": userData.state,
    "{{state_full}}": getStateName(userData.state),
  };

  let result = template;
  Object.entries(replacements).forEach(([key, value]) => {
    result = result.replace(new RegExp(key, "g"), value);
  });

  return result;
}

// Simplified template rendering - in production, import full EMAIL_TEMPLATES
function renderEmailTemplate(templateKey: string, userData: UserData): EmailTemplate {
  // For now, return a basic structure
  // In production, import the full template system from templates.js
  
  const templates: Record<string, EmailTemplate> = {
    ONBOARDING_DAY_0: {
      subject: "Your {{practice_model}} blueprint is ready 🎯",
      body: `[Full HTML template from templates.js]`,
    },
    // Add other templates as needed
  };

  const template = templates[templateKey];
  if (!template) {
    throw new Error(`Template ${templateKey} not found`);
  }

  return {
    subject: personalizeEmail(template.subject, userData),
    body: personalizeEmail(template.body, userData),
  };
}
