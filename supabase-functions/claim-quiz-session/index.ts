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
    const { sessionToken, userId } = await req.json();

    if (!sessionToken || !userId) {
      return new Response(
        JSON.stringify({
          error: "Missing required parameters: sessionToken and userId",
        }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log(`Claiming quiz session: ${sessionToken} for user: ${userId}`);

    // Step 1: Find the quiz session by token
    const { data: session, error: fetchError } = await supabase
      .from("quiz_sessions")
      .select("*")
      .eq("session_token", sessionToken)
      .single();

    if (fetchError || !session) {
      console.error("Session not found:", fetchError);
      return new Response(
        JSON.stringify({
          error: "Quiz session not found or invalid",
          code: "SESSION_NOT_FOUND",
        }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Step 2: Check if session is already claimed
    if (session.status === "claimed") {
      console.log("Session already claimed");
      
      // If already claimed by this user, return the quiz result (idempotent)
      if (session.user_id === userId) {
        return new Response(
          JSON.stringify({
            success: true,
            quizResultId: session.quiz_result_id,
            alreadyClaimed: true,
          }),
          {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      
      // Claimed by different user - this is an error
      return new Response(
        JSON.stringify({
          error: "This quiz session has already been claimed by another user",
          code: "ALREADY_CLAIMED",
        }),
        {
          status: 409,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Step 3: Check if session is expired
    const now = new Date();
    const expiresAt = new Date(session.expires_at);
    
    if (now > expiresAt || session.status === "expired") {
      console.log("Session expired");
      
      // Mark as expired
      await supabase
        .from("quiz_sessions")
        .update({ status: "expired" })
        .eq("id", session.id);

      return new Response(
        JSON.stringify({
          error:
            "This quiz session has expired. Please retake the quiz to see your results.",
          code: "SESSION_EXPIRED",
        }),
        {
          status: 410,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Step 4: Claim the session (update quiz_sessions + quiz_results in transaction)
    const { error: updateSessionError } = await supabase
      .from("quiz_sessions")
      .update({
        user_id: userId,
        status: "claimed",
        claimed_at: new Date().toISOString(),
      })
      .eq("id", session.id);

    if (updateSessionError) {
      console.error("Error updating quiz session:", updateSessionError);
      throw updateSessionError;
    }

    // Step 5: Link quiz_results to user
    const { error: updateResultError } = await supabase
      .from("quiz_results")
      .update({ user_id: userId })
      .eq("id", session.quiz_result_id);

    if (updateResultError) {
      console.error("Error updating quiz result:", updateResultError);
      // Rollback session claim
      await supabase
        .from("quiz_sessions")
        .update({
          user_id: null,
          status: "pending",
          claimed_at: null,
        })
        .eq("id", session.id);
      
      throw updateResultError;
    }

    console.log(
      `Successfully claimed session. Quiz result ${session.quiz_result_id} now linked to user ${userId}`
    );

    // Step 6: Return success with quiz result ID
    return new Response(
      JSON.stringify({
        success: true,
        quizResultId: session.quiz_result_id,
        alreadyClaimed: false,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in claim-quiz-session:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "An unexpected error occurred",
        code: "INTERNAL_ERROR",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
