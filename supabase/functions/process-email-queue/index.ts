// Supabase Edge Function: process-email-queue
// Processes pending emails from the queue and sends them via send-email function
// Should be called by a cron job every 15 minutes

import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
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

  // SECURITY: Verify authorization
  const authHeader = req.headers.get("Authorization");
  const expectedKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return new Response(
      JSON.stringify({ error: "Missing authorization header" }),
      { headers: corsHeaders, status: 401 }
    );
  }

  const providedKey = authHeader.replace("Bearer ", "");
  if (providedKey !== expectedKey) {
    return new Response(
      JSON.stringify({ error: "Invalid authorization" }),
      { headers: corsHeaders, status: 403 }
    );
  }

  try {
    // Initialize Supabase client with service role
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get pending emails scheduled for now or earlier
    const { data: pendingEmails, error: fetchError } = await supabase
      .from("email_queue")
      .select(
        `
        *,
        sequence:email_sequences(*),
        enrollment:email_enrollments(
          *,
          campaign:email_campaigns(*)
        )
      `,
      )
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
        },
      );
    }

    console.log(`Processing ${pendingEmails.length} pending emails`);

    let successCount = 0;
    let failCount = 0;

    // Process each email
    for (const queueItem of pendingEmails) {
      try {
        const sequence = queueItem.sequence;
        const enrollment = queueItem.enrollment;

        if (!enrollment || !sequence) {
          console.error("Missing enrollment or sequence data:", queueItem.id);
          continue;
        }

        // Fetch user profile data separately
        const { data: user, error: userError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", enrollment.user_id)
          .single();

        if (userError || !user) {
          console.error(
            "Could not fetch user profile:",
            enrollment.user_id,
            userError,
          );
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
          userData,
        );

        // Add unsubscribe link
        const unsubscribeLink = `https://buildaba.com/unsubscribe?token=${preferences?.unsubscribe_token || ""}`;
        const finalBody = body.replace(
          /\{\{unsubscribe_link\}\}/g,
          unsubscribeLink,
        );

        // Mark as sending to prevent duplicate processing
        await supabase
          .from("email_queue")
          .update({ status: "sending" })
          .eq("id", queueItem.id);

        // Call send-email Edge Function
        const { data: sendResult, error: sendError } =
          await supabase.functions.invoke("send-email", {
            body: {
              queueId: queueItem.id,
              to: user.email,
              subject,
              body: finalBody,
            },
          });

        if (sendError) {
          console.error(`Failed to invoke send-email for ${queueItem.id}:`, sendError);
          
          // Edge Function invocation failed - mark for retry
          const { data: currentItem } = await supabase
            .from("email_queue")
            .select("retry_count")
            .eq("id", queueItem.id)
            .single();

          const retryCount = (currentItem?.retry_count || 0) + 1;
          const maxRetries = 3;

          if (retryCount < maxRetries) {
            // Retry with exponential backoff
            const delayHours = Math.pow(4, retryCount - 1);
            const retryTime = new Date();
            retryTime.setHours(retryTime.getHours() + delayHours);

            await supabase
              .from("email_queue")
              .update({
                status: "pending",
                retry_count: retryCount,
                error_message: `Function invocation failed: ${sendError.message}`,
                scheduled_for: retryTime.toISOString(),
              })
              .eq("id", queueItem.id);
          } else {
            // Max retries reached
            await supabase
              .from("email_queue")
              .update({
                status: "failed",
                retry_count: retryCount,
                error_message: `Max retries exceeded: ${sendError.message}`,
              })
              .eq("id", queueItem.id);
          }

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
      },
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
      },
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

// Full email template rendering with all templates from templates.js
function renderEmailTemplate(
  templateKey: string,
  userData: UserData,
): EmailTemplate {
  const templates: Record<string, EmailTemplate> = {
    ONBOARDING_DAY_0: {
      subject: "Your {{practice_model}} blueprint is ready 🎯",
      body: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 32px;">
      <h1 style="margin: 0; font-size: 24px; font-weight: 700; color: #111827;">Build ABA</h1>
    </div>

    <!-- Main Content -->
    <div style="background: white; border-radius: 8px; padding: 32px; border: 1px solid #e5e7eb;">
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">Hey {{first_name}},</p>
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        Congrats! Your practice model assessment revealed something powerful:
      </p>

      <div style="background: #f9fafb; border-left: 4px solid #f8d481; padding: 16px; margin: 24px 0; border-radius: 4px;">
        <p style="margin: 0; font-size: 18px; font-weight: 600; color: #111827;">
          <strong>{{practice_model}}</strong> is your #1 match for building an independent BCBA practice.
        </p>
      </div>

      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        Here's what that means: This model aligns with your goals, experience level, and timeline. You're not starting from zero—you have a clear direction.
      </p>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        <strong>Over the next 7 days, I'll walk you through exactly how to launch:</strong>
      </p>

      <ul style="margin: 0 0 24px 0; padding-left: 20px; color: #374151;">
        <li style="margin-bottom: 8px;">Day 1: Your {{state}}-specific compliance checklist</li>
        <li style="margin-bottom: 8px;">Day 2: The 3 essential systems every new practice needs</li>
        <li style="margin-bottom: 8px;">Day 3: {{practice_model}}-specific revenue strategies</li>
        <li style="margin-bottom: 8px;">Days 4-7: Premium features sneak peek</li>
      </ul>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        But first, let's get you moving <strong>TODAY</strong>.
      </p>

      <!-- CTA Button -->
      <div style="text-align: center; margin: 32px 0;">
        <a href="https://buildaba.com/toolkit" style="display: inline-block; background: #f8d481; color: #111827; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 600; font-size: 16px;">
          Start Your {{state}} Setup Checklist
        </a>
      </div>

      <p style="margin: 24px 0 0 0; font-size: 16px; color: #374151;">
        This is the exact checklist I wish I had when I was a BCBA trying to figure out private practice. 5 categories, state-specific requirements, zero guesswork.
      </p>

      <p style="margin: 20px 0 0 0; font-size: 16px; color: #374151;">
        Questions? Just reply—I read every email.
      </p>

      <p style="margin: 24px 0 0 0; font-size: 16px; color: #374151;">
        Talk soon,<br>
        <strong>Your Name</strong><br>
        <span style="color: #6b7280; font-size: 14px;">Founder, Build ABA</span>
      </p>

    </div>

    <!-- Footer -->
    <div style="margin-top: 32px; text-align: center; color: #6b7280; font-size: 14px;">
      <p style="margin: 0 0 8px 0;">Build ABA - Independent BCBA Practice Platform</p>
      <p style="margin: 0;">
        <a href="{{unsubscribe_link}}" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a> | 
        <a href="https://buildaba.com" style="color: #6b7280; text-decoration: underline;">Visit Website</a>
      </p>
    </div>

  </div>
</body>
</html>
      `,
    },

    ONBOARDING_DAY_1: {
      subject: "Most BCBAs skip this step (don't make that mistake)",
      body: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    
    <div style="background: white; border-radius: 8px; padding: 32px; border: 1px solid #e5e7eb;">
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">Hey {{first_name}},</p>
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        Here's the #1 mistake I see BCBAs make when starting independent practice:
      </p>

      <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; margin: 24px 0; border-radius: 4px;">
        <p style="margin: 0; font-size: 16px; font-weight: 600; color: #92400e;">
          They skip the compliance foundation and dive straight into client acquisition.
        </p>
      </div>

      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        I get it. You want clients. You want revenue. But operating without proper legal structure and insurance is a ticking time bomb.
      </p>

      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        <strong>Here's what you need in {{state}}:</strong>
      </p>

      <ul style="margin: 0 0 24px 0; padding-left: 20px; color: #374151;">
        <li style="margin-bottom: 8px;">✅ Legal entity (LLC, S-Corp, or Sole Proprietor)</li>
        <li style="margin-bottom: 8px;">✅ Professional liability insurance</li>
        <li style="margin-bottom: 8px;">✅ State-specific BCBA practice requirements</li>
        <li style="margin-bottom: 8px;">✅ HIPAA-compliant systems (even for non-clinical models)</li>
      </ul>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        Our Practice Launch Toolkit breaks down every single requirement for {{state}}. No guesswork, no missed steps.
      </p>

      <div style="text-align: center; margin: 32px 0;">
        <a href="https://buildaba.com/toolkit" style="display: inline-block; background: #f8d481; color: #111827; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 600; font-size: 16px;">
          View {{state}} Compliance Checklist
        </a>
      </div>

      <p style="margin: 24px 0 0 0; font-size: 16px; color: #374151;">
        Tomorrow, I'll show you the 3 operational systems you need before your first client.
      </p>

      <p style="margin: 20px 0 0 0; font-size: 16px; color: #374151;">
        <strong>Your Name</strong><br>
        <span style="color: #6b7280; font-size: 14px;">Founder, Build ABA</span>
      </p>

    </div>

    <div style="margin-top: 32px; text-align: center; color: #6b7280; font-size: 14px;">
      <p style="margin: 0;">
        <a href="{{unsubscribe_link}}" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a>
      </p>
    </div>

  </div>
</body>
</html>
      `,
    },

    ONBOARDING_DAY_2: {
      subject: "Set these up NOW (before client #1)",
      body: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background: white; border-radius: 8px; padding: 32px; border: 1px solid #e5e7eb;">
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">{{first_name}},</p>
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        You've got your compliance foundation in place. Now let's talk about the 3 systems every BCBA practice needs BEFORE your first client:
      </p>

      <div style="background: #f9fafb; padding: 20px; margin: 24px 0; border-radius: 8px; border: 1px solid #e5e7eb;">
        <h3 style="margin: 0 0 16px 0; font-size: 18px; font-weight: 600; color: #111827;">1. Client Management System</h3>
        <p style="margin: 0; font-size: 15px; color: #4b5563;">Central Source (free tier), TherapyNotes, or even a well-organized spreadsheet. You need to track sessions, notes, and billing.</p>
      </div>

      <div style="background: #f9fafb; padding: 20px; margin: 24px 0; border-radius: 8px; border: 1px solid #e5e7eb;">
        <h3 style="margin: 0 0 16px 0; font-size: 18px; font-weight: 600; color: #111827;">2. Secure Communication</h3>
        <p style="margin: 0; font-size: 15px; color: #4b5563;">HIPAA-compliant email (Google Workspace with BAA) or a secure portal. NO regular Gmail or texting client data.</p>
      </div>

      <div style="background: #f9fafb; padding: 20px; margin: 24px 0; border-radius: 8px; border: 1px solid #e5e7eb;">
        <h3 style="margin: 0 0 16px 0; font-size: 18px; font-weight: 600; color: #111827;">3. Payment Processing</h3>
        <p style="margin: 0; font-size: 15px; color: #4b5563;">Stripe, Square, or your bank's solution. Set it up before you need it—nothing kills momentum like scrambling to invoice your first client.</p>
      </div>

      <p style="margin: 24px 0 0 0; font-size: 16px; color: #374151;">
        Our <strong>Practice Launch Toolkit</strong> has setup guides and recommendations for all 3 (with affiliate discount codes where available).
      </p>

      <div style="text-align: center; margin: 32px 0;">
        <a href="https://buildaba.com/toolkit" style="display: inline-block; background: #f8d481; color: #111827; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 600; font-size: 16px;">View Systems Setup Guide</a>
      </div>

      <p style="margin: 20px 0 0 0; font-size: 16px; color: #374151;"><strong>Your Name</strong><br><span style="color: #6b7280; font-size: 14px;">Founder, Build ABA</span></p>
    </div>
    <div style="margin-top: 32px; text-align: center; color: #6b7280; font-size: 14px;">
      <p style="margin: 0;"><a href="{{unsubscribe_link}}" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a></p>
    </div>
  </div>
</body>
</html>
      `,
    },

    ONBOARDING_DAY_3: {
      subject: "The {{practice_model}} revenue playbook",
      body: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background: white; border-radius: 8px; padding: 32px; border: 1px solid #e5e7eb;">
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">Hey {{first_name}},</p>
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        Let's talk money. Specifically, how {{practice_model}} BCBAs actually generate revenue.
      </p>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        Based on your quiz answers, here's your revenue reality check:
      </p>

      <ul style="margin: 0 0 24px 0; padding-left: 20px; color: #374151; font-size: 16px;">
        <li style="margin-bottom: 12px;"><strong>Typical client value:</strong> $2,000-$8,000/month depending on intensity</li>
        <li style="margin-bottom: 12px;"><strong>Realistic timeline to first dollar:</strong> 30-90 days (compliance → lead → conversion)</li>
        <li style="margin-bottom: 12px;"><strong>Common mistake:</strong> Underpricing to "be competitive" (you're not Walmart, you're a clinical expert)</li>
      </ul>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        Our premium dashboard breaks down {{practice_model}}-specific pricing strategies, client acquisition costs, and profit margins. It's data you won't find in BACB coursework.
      </p>

      <div style="text-align: center; margin: 32px 0;">
        <a href="https://buildaba.com/dashboard" style="display: inline-block; background: #f8d481; color: #111827; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 600; font-size: 16px;">Explore {{practice_model}} Revenue Model</a>
      </div>

      <p style="margin: 20px 0 0 0; font-size: 16px; color: #374151;"><strong>Your Name</strong><br><span style="color: #6b7280; font-size: 14px;">Founder, Build ABA</span></p>
    </div>
    <div style="margin-top: 32px; text-align: center; color: #6b7280; font-size: 14px;">
      <p style="margin: 0;"><a href="{{unsubscribe_link}}" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a></p>
    </div>
  </div>
</body>
</html>
      `,
    },

    ONBOARDING_DAY_4: {
      subject: "Can I ask you something?",
      body: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background: white; border-radius: 8px; padding: 32px; border: 1px solid #e5e7eb;">
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">{{first_name}},</p>
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        Quick question: <strong>Why did you take the practice model assessment?</strong>
      </p>

      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        I'm genuinely curious. Hit reply and let me know—I read every response.
      </p>

      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        Because here's the thing: I built Build ABA out of frustration. I watched brilliant BCBAs burn out in agencies, scared to go independent because there was no clear roadmap.
      </p>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        So I created one. Not theory, not fluff—actual systems, checklists, and tools that work in the real world.
      </p>

      <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 16px; margin: 24px 0; border-radius: 4px;">
        <p style="margin: 0; font-size: 16px; color: #92400e;"><strong>Full transparency:</strong> This is a business. I make money when you upgrade to premium. But I only succeed if you succeed first.</p>
      </div>

      <p style="margin: 24px 0 0 0; font-size: 16px; color: #374151;">
        Tomorrow, I'll show you something cool: our AI assistant that answers your {{state}}-specific practice questions instantly.
      </p>

      <p style="margin: 20px 0 0 0; font-size: 16px; color: #374151;"><strong>Your Name</strong><br><span style="color: #6b7280; font-size: 14px;">Founder, Build ABA</span></p>
    </div>
    <div style="margin-top: 32px; text-align: center; color: #6b7280; font-size: 14px;">
      <p style="margin: 0;"><a href="{{unsubscribe_link}}" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a></p>
    </div>
  </div>
</body>
</html>
      `,
    },

    ONBOARDING_DAY_5: {
      subject: "Ask me anything about your {{state}} practice 🤖",
      body: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background: white; border-radius: 8px; padding: 32px; border: 1px solid #e5e7eb;">
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">{{first_name}},</p>
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        This is my favorite new feature: the <strong>Practice Launch AI Assistant</strong>.
      </p>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        Ask it anything about launching your {{practice_model}} practice in {{state}}. It knows:
      </p>

      <ul style="margin: 0 0 24px 0; padding-left: 20px; color: #374151; font-size: 16px;">
        <li style="margin-bottom: 8px;">{{state}}-specific BCBA requirements</li>
        <li style="margin-bottom: 8px;">{{practice_model}} setup steps</li>
        <li style="margin-bottom: 8px;">Pricing, insurance, contracts, legal stuff</li>
        <li style="margin-bottom: 8px;">Your exact quiz results (so advice is personalized)</li>
      </ul>

      <div style="background: #f9fafb; border: 2px dashed #e5e7eb; padding: 20px; margin: 24px 0; border-radius: 8px;">
        <p style="margin: 0 0 12px 0; font-size: 14px; color: #6b7280; font-weight: 600;">Example Questions</p>
        <ul style="margin: 0; padding-left: 20px; color: #4b5563; font-size: 15px;">
          <li style="margin-bottom: 8px;">"What LLC formation service should I use in {{state}}?"</li>
          <li style="margin-bottom: 8px;">"How do I price parent training sessions?"</li>
          <li style="margin-bottom: 8px;">"Do I need a business license in {{state}}?"</li>
        </ul>
      </div>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        It's like having a BCBA business consultant available 24/7. Premium members get unlimited access.
      </p>

      <div style="text-align: center; margin: 32px 0;">
        <a href="https://buildaba.com/dashboard" style="display: inline-block; background: #f8d481; color: #111827; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 600; font-size: 16px;">Try the AI Assistant</a>
      </div>

      <p style="margin: 20px 0 0 0; font-size: 16px; color: #374151;"><strong>Your Name</strong><br><span style="color: #6b7280; font-size: 14px;">Founder, Build ABA</span></p>
    </div>
    <div style="margin-top: 32px; text-align: center; color: #6b7280; font-size: 14px;">
      <p style="margin: 0;"><a href="{{unsubscribe_link}}" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a></p>
    </div>
  </div>
</body>
</html>
      `,
    },

    ONBOARDING_DAY_6: {
      subject: "The shortcut (if you want it)",
      body: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1f2937;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <div style="background: white; border-radius: 8px; padding: 32px; border: 1px solid #e5e7eb;">
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">{{first_name}},</p>
      
      <p style="margin: 0 0 20px 0; font-size: 16px; color: #374151;">
        You can absolutely launch your {{practice_model}} practice with just the free tools. Hundreds of BCBAs have.
      </p>

      <p style="margin: 0 0 24px 0; font-size: 16px; color: #374151;">
        But if you want to <strong>skip the trial-and-error phase</strong>, here's what premium gets you:
      </p>

      <div style="background: #f9fafb; padding: 20px; margin: 16px 0; border-radius: 8px; border-left: 4px solid #f8d481;">
        <p style="margin: 0; font-size: 16px; color: #111827;">✓ <strong>Full {{practice_model}} dashboard</strong> with step-by-step launch plan</p>
      </div>
      <div style="background: #f9fafb; padding: 20px; margin: 16px 0; border-radius: 8px; border-left: 4px solid #f8d481;">
        <p style="margin: 0; font-size: 16px; color: #111827;">✓ <strong>Compliance Operating System</strong> (state audit checklists, BACB ethics guides)</p>
      </div>
      <div style="background: #f9fafb; padding: 20px; margin: 16px 0; border-radius: 8px; border-left: 4px solid #f8d481;">
        <p style="margin: 0; font-size: 16px; color: #111827;">✓ <strong>Practice Launch AI Assistant</strong> (unlimited questions, personalized to {{state}})</p>
      </div>
      <div style="background: #f9fafb; padding: 20px; margin: 16px 0; border-radius: 8px; border-left: 4px solid #f8d481;">
        <p style="margin: 0; font-size: 16px; color: #111827;">✓ <strong>Contract templates</strong> (client agreements, service contracts, NDAs)</p>
      </div>
      <div style="background: #f9fafb; padding: 20px; margin: 16px 0; border-radius: 8px; border-left: 4px solid #f8d481;">
        <p style="margin: 0; font-size: 16px; color: #111827;">✓ <strong>Premium CEU tracking</strong> (auto-reminders, certificate storage)</p>
      </div>

      <p style="margin: 24px 0 0 0; font-size: 16px; color: #374151;">
        <strong>Investment:</strong> $29/month. Cancel anytime. If you bill just one client consultation this month, it pays for itself.
      </p>

      <div style="text-align: center; margin: 32px 0;">
        <a href="https://buildaba.com/pricing" style="display: inline-block; background: #f8d481; color: #111827; text-decoration: none; padding: 16px 40px; border-radius: 6px; font-weight: 700; font-size: 18px;">Upgrade to Premium</a>
      </div>

      <p style="margin: 24px 0 0 0; font-size: 14px; color: #6b7280; text-align: center;">
        Early adopter pricing ends soon. Lock it in now.
      </p>

      <p style="margin: 32px 0 0 0; font-size: 16px; color: #374151;">Questions? Just reply—I'm here to help.</p>

      <p style="margin: 20px 0 0 0; font-size: 16px; color: #374151;"><strong>Your Name</strong><br><span style="color: #6b7280; font-size: 14px;">Founder, Build ABA</span></p>
    </div>
    <div style="margin-top: 32px; text-align: center; color: #6b7280; font-size: 14px;">
      <p style="margin: 0;"><a href="{{unsubscribe_link}}" style="color: #6b7280; text-decoration: underline;">Unsubscribe</a></p>
    </div>
  </div>
</body>
</html>
      `,
    },

    PREMIUM_CLICK_0: {
      subject: "Unlock {{feature_name}} now",
      body: `[Premium feature unlock template]`,
    },

    PREMIUM_CLICK_1: {
      subject: "How {{state}} BCBAs use {{feature_name}}",
      body: `[Social proof template]`,
    },

    PREMIUM_CLICK_2: {
      subject: "Last chance: Founding member pricing ends tonight",
      body: `[Final urgency template]`,
    },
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
