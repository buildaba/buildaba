import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing environment variables");
    }

    // Create Supabase client with service role (bypasses RLS)
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Parse request body
    const { quizResultId } = await req.json();

    if (!quizResultId) {
      return new Response(
        JSON.stringify({
          error: "Missing required parameter: quizResultId",
        }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    console.log(`Creating quiz session for quiz_result: ${quizResultId}`);

    // Verify that the quiz_result exists
    const { data: quizResult, error: fetchError } = await supabase
      .from("quiz_results")
      .select("id")
      .eq("id", quizResultId)
      .single();

    if (fetchError || !quizResult) {
      console.error("Quiz result not found:", fetchError);
      return new Response(
        JSON.stringify({
          error: "Quiz result not found",
          code: "QUIZ_RESULT_NOT_FOUND",
        }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    // Create the quiz session
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24); // 24 hours from now

    const { data: session, error: createError } = await supabase
      .from("quiz_sessions")
      .insert({
        quiz_result_id: quizResultId,
        status: "pending",
        expires_at: expiresAt.toISOString(),
      })
      .select("session_token, id, expires_at")
      .single();

    if (createError || !session) {
      console.error("Error creating quiz session:", createError);
      return new Response(
        JSON.stringify({
          error: "Failed to create quiz session",
          code: "SESSION_CREATE_FAILED",
          details: createError?.message,
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    console.log(`Quiz session created successfully: ${session.id}`);

    // Return the session token
    return new Response(
      JSON.stringify({
        success: true,
        sessionToken: session.session_token,
        sessionId: session.id,
        expiresAt: session.expires_at,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Error in create-quiz-session:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "An unexpected error occurred",
        code: "INTERNAL_ERROR",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
