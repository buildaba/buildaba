import { supabase } from "../supabase";
import { logger } from "../../utils/logger";

export async function sendChatMessage(message, chatId = null) {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      throw new Error("User not authenticated");
    }

    // Call Supabase Edge Function
    const { data, error } = await supabase.functions.invoke(
      "practice-ai-chat",
      {
        body: { message, chatId },
      },
    );

    if (error) {
      if (error.message?.includes("Premium") || data?.upgrade) {
        throw new Error("PREMIUM_REQUIRED");
      }
      throw error;
    }

    return {
      message: data.message,
      chatId: data.chatId,
    };
  } catch (error) {
    logger.error("Error sending chat message:", error);
    throw error;
  }
}

export async function getChatHistory(userId) {
  try {
    const { data, error } = await supabase
      .from("practice_ai_chats")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        // No chat history found
        return null;
      }
      throw error;
    }

    return data;
  } catch (error) {
    logger.error("Error fetching chat history:", error);
    return null;
  }
}

export async function clearChatHistory(chatId) {
  try {
    const { error } = await supabase
      .from("practice_ai_chats")
      .delete()
      .eq("id", chatId);

    if (error) throw error;

    return true;
  } catch (error) {
    logger.error("Error clearing chat history:", error);
    throw error;
  }
}
