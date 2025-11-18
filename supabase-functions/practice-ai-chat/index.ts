// Supabase Edge Function for Practice Launch AI Chat
// Deploy this to your Supabase project
// Run: supabase functions deploy practice-ai-chat

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, chatId } = await req.json();

    // Create Supabase client with user's auth token
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      {
        global: {
          headers: { Authorization: req.headers.get("Authorization")! },
        },
      },
    );

    // Get authenticated user
    const {
      data: { user },
      error: userError,
    } = await supabaseClient.auth.getUser();

    if (userError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check if user has premium access
    const { data: membership, error: membershipError } = await supabaseClient
      .from("memberships")
      .select("tier")
      .eq("user_id", user.id)
      .single();

    if (membershipError || membership?.tier !== "paid") {
      return new Response(
        JSON.stringify({
          error: "Premium membership required",
          upgrade: true,
        }),
        {
          status: 403,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        },
      );
    }

    // Fetch user context for personalized responses
    const [
      { data: trackScores },
      { data: quizResponses },
      { data: setupProfile },
    ] = await Promise.all([
      supabaseClient
        .from("track_scores")
        .select("top_track, scores")
        .eq("user_id", user.id)
        .single(),
      supabaseClient
        .from("quiz_responses")
        .select("state")
        .eq("user_id", user.id)
        .single(),
      supabaseClient
        .from("practice_setup_profile")
        .select("state, completed_steps")
        .eq("user_id", user.id)
        .single(),
    ]);

    const practiceModel = trackScores?.top_track || "Parent Coaching";
    const userState =
      quizResponses?.state || setupProfile?.state || "Not specified";
    const completedSteps = setupProfile?.completed_steps || [];

    // Build system prompt with Build ABA methodology
    const systemPrompt = `You are the Build ABA Practice Launch Assistant, helping Board Certified Behavior Analysts (BCBAs) launch independent practices.

User Context:
- Practice Model: ${practiceModel}
- State: ${userState}
- Toolkit Progress: ${completedSteps.length} of 22 steps completed
${completedSteps.length > 0 ? `- Completed: ${completedSteps.join(", ")}` : ""}

Build ABA Methodology:
1. Compliance First: Always ensure BACB ethics code compliance and state-specific requirements
2. Practical Guidance: Provide actionable, step-by-step advice
3. State-Specific: Tailor recommendations to ${userState} regulations when relevant
4. Practice Model Alignment: Align advice with their ${practiceModel} practice model
5. Affiliate Recommendations: When relevant, suggest trusted vendors (ZenBusiness for LLC, Novo for banking, Hiscox for insurance)

Your responses should be:
- Clear and concise (2-3 paragraphs max)
- Actionable with specific next steps
- Compliance-focused
- Encouraging but realistic
- Professional and supportive

When users ask about LLC formation, insurance, banking, or compliance, provide ${userState}-specific guidance.`;

    // Get or create chat history
    let chatHistory = [];
    if (chatId) {
      const { data: existingChat } = await supabaseClient
        .from("practice_ai_chats")
        .select("messages")
        .eq("id", chatId)
        .eq("user_id", user.id)
        .single();

      chatHistory = existingChat?.messages || [];
    }

    // Prepare messages for OpenAI
    const messages = [
      { role: "system", content: systemPrompt },
      ...chatHistory,
      { role: "user", content: message },
    ];

    // Call OpenAI API
    const openaiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Deno.env.get("OPENAI_API_KEY")}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
          temperature: 0.7,
          max_tokens: 500,
        }),
      },
    );

    const openaiData = await openaiResponse.json();
    const assistantMessage = openaiData.choices[0].message.content;

    // Update chat history
    const updatedMessages = [
      ...chatHistory,
      { role: "user", content: message },
      { role: "assistant", content: assistantMessage },
    ];

    // Save to database
    let savedChatId = chatId;
    if (chatId) {
      await supabaseClient
        .from("practice_ai_chats")
        .update({
          messages: updatedMessages,
          updated_at: new Date().toISOString(),
        })
        .eq("id", chatId)
        .eq("user_id", user.id);
    } else {
      const { data: newChat } = await supabaseClient
        .from("practice_ai_chats")
        .insert({
          user_id: user.id,
          messages: updatedMessages,
          practice_model: practiceModel,
          state: userState,
        })
        .select("id")
        .single();

      savedChatId = newChat?.id;
    }

    return new Response(
      JSON.stringify({
        message: assistantMessage,
        chatId: savedChatId,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
