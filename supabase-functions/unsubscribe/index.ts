// Supabase Edge Function: unsubscribe
// Purpose: Handle email unsubscribe requests
// Accessed via link in email footer

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  try {
    const url = new URL(req.url);
    const token = url.searchParams.get("token");
    const type = url.searchParams.get("type") || "marketing";

    if (!token) {
      return new Response(
        `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Invalid Link</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
            .error { color: #d32f2f; }
          </style>
        </head>
        <body>
          <h1 class="error">Invalid Unsubscribe Link</h1>
          <p>This unsubscribe link is invalid or has expired.</p>
        </body>
        </html>
      `,
        {
          status: 400,
          headers: { "Content-Type": "text/html" },
        }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Supabase credentials not configured");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Find user by unsubscribe token
    const { data: preferences, error: prefError } = await supabase
      .from("email_preferences")
      .select("user_id, unsubscribed_marketing, unsubscribed_all")
      .eq("unsubscribe_token", token)
      .single();

    if (prefError || !preferences) {
      return new Response(
        `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Link Not Found</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
            .error { color: #d32f2f; }
          </style>
        </head>
        <body>
          <h1 class="error">Link Not Found</h1>
          <p>We couldn't find your unsubscribe preferences. Please contact support.</p>
        </body>
        </html>
      `,
        {
          status: 404,
          headers: { "Content-Type": "text/html" },
        }
      );
    }

    // Update preferences based on type
    const updates: any = {};
    if (type === "all") {
      updates.unsubscribed_all = true;
      updates.unsubscribed_marketing = true;
      updates.unsubscribed_product = true;
    } else if (type === "marketing") {
      updates.unsubscribed_marketing = true;
    }

    await supabase
      .from("email_preferences")
      .update(updates)
      .eq("user_id", preferences.user_id);

    // Cancel any pending enrollments
    if (updates.unsubscribed_all || updates.unsubscribed_marketing) {
      await supabase
        .from("email_enrollments")
        .update({ status: "unsubscribed" })
        .eq("user_id", preferences.user_id)
        .eq("status", "active");

      await supabase
        .from("email_queue")
        .update({ status: "cancelled" })
        .eq("user_id", preferences.user_id)
        .eq("status", "pending");
    }

    console.log(
      `User ${preferences.user_id} unsubscribed from ${type} emails`
    );

    return new Response(
      `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Unsubscribed Successfully</title>
        <style>
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            max-width: 600px; 
            margin: 50px auto; 
            padding: 20px;
            background: #f5f5f5;
          }
          .container {
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          h1 { color: #2e7d32; margin-top: 0; }
          p { line-height: 1.6; color: #333; }
          .success-icon { font-size: 48px; text-align: center; margin-bottom: 20px; }
          a { color: #1976d2; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="success-icon">✓</div>
          <h1>You've Been Unsubscribed</h1>
          ${
            type === "all"
              ? "<p>You've been removed from all Build ABA email lists.</p>"
              : "<p>You've been removed from marketing emails. You'll still receive important account updates.</p>"
          }
          <p>Changed your mind? <a href="https://buildaba.com/settings">Update your email preferences</a></p>
        </div>
      </body>
      </html>
    `,
      {
        status: 200,
        headers: { "Content-Type": "text/html" },
      }
    );
  } catch (error) {
    console.error("Error processing unsubscribe:", error);
    return new Response(
      `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Error</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
          .error { color: #d32f2f; }
        </style>
      </head>
      <body>
        <h1 class="error">Something Went Wrong</h1>
        <p>We encountered an error processing your request. Please try again later or contact support.</p>
      </body>
      </html>
    `,
      {
        status: 500,
        headers: { "Content-Type": "text/html" },
      }
    );
  }
});
