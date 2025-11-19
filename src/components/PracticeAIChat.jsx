import { useState, useEffect } from "react";
import { Lock, Send, Sparkles } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { sendChatMessage, getChatHistory } from "../lib/db/practiceAIChat";

const POPULAR_QUESTIONS = [
  "What are the LLC formation requirements in my state?",
  "How do I get business insurance as a BCBA?",
  "What banking setup do I need for my practice?",
  "Which licenses do I need to start?",
];

export default function PracticeAIChat() {
  const { user, userTier } = useAuth();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const isPremium = userTier === "paid";

  useEffect(() => {
    if (isPremium && user) {
      loadChatHistory();
    }
  }, [isPremium, user]);

  const loadChatHistory = async () => {
    try {
      const history = await getChatHistory(user.id);
      if (history && history.messages) {
        setMessages(history.messages);
        setChatId(history.id);
      }
    } catch (error) {
      console.error("Failed to load chat history:", error);
    }
  };

  const handleSendMessage = async (messageText = inputValue) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await sendChatMessage(messageText, chatId);

      const assistantMessage = { role: "assistant", content: response.message };
      setMessages((prev) => [...prev, assistantMessage]);

      if (!chatId) {
        setChatId(response.chatId);
      }
    } catch (error) {
      console.error("Error sending message:", error);

      if (error.message === "PREMIUM_REQUIRED") {
        const errorMessage = {
          role: "assistant",
          content:
            "This feature requires a premium membership. Please upgrade to continue.",
        };
        setMessages((prev) => [...prev, errorMessage]);
      } else {
        const errorMessage = {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuestionClick = (question) => {
    if (isPremium) {
      handleSendMessage(question);
    }
  };

  // FREE USER VIEW - Locked State (matches template card design)
  if (!isPremium) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition">
        {/* Header with icon + badge (matching template card layout) */}
        <div className="flex items-start justify-between mb-3">
          <Sparkles className="w-8 h-8 text-gray-900" />
          <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
            PREMIUM
          </span>
        </div>

        <h3 className="font-semibold text-gray-900 mb-2">
          Practice Launch AI Assistant
        </h3>

        <p className="text-sm text-gray-600 mb-4">
          Get instant answers about LLC formation, compliance, insurance,
          banking, and licensing
        </p>

        {/* Popular Questions */}
        <div className="mb-4">
          <p className="text-xs font-medium text-gray-500 mb-2">
            POPULAR QUESTIONS
          </p>
          <div className="space-y-2">
            {POPULAR_QUESTIONS.map((question, index) => (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded p-2 text-xs text-gray-600 relative opacity-70"
              >
                {question}
                <Lock className="w-3 h-3 absolute top-2 right-2 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Upgrade CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" />
            <span className="text-xs text-gray-500">Premium feature</span>
          </div>
          <a
            href="https://skool.com/buildaba"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-accent hover:bg-accent-dark text-gray-900 text-sm font-medium rounded transition"
          >
            Join Program
          </a>
        </div>
      </div>
    );
  }

  // PREMIUM USER VIEW - Clean chat interface
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <Sparkles className="w-8 h-8 text-gray-900" />
        <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
          PREMIUM
        </span>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2">
        Practice Launch AI Assistant
      </h3>

      <p className="text-sm text-gray-600 mb-4">
        Ask anything about your practice launch
      </p>

      {/* Chat Messages */}
      {messages.length > 0 && (
        <div className="border border-gray-200 rounded-lg p-3 mb-4 max-h-80 overflow-y-auto bg-gray-50">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-3 last:mb-0 ${msg.role === "user" ? "text-right" : "text-left"}`}
            >
              <div
                className={`inline-block max-w-[85%] p-2.5 rounded text-sm ${
                  msg.role === "user"
                    ? "bg-gray-900 text-white"
                    : "bg-white border border-gray-200 text-gray-900"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-left">
              <div className="inline-block bg-white border border-gray-200 p-2.5 rounded">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100" />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Input Area */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Ask a question..."
          className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          disabled={isLoading}
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputValue.trim() || isLoading}
          className="px-3 py-2 bg-accent hover:bg-accent-dark text-gray-900 rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Popular Questions (show when no messages) */}
      {messages.length === 0 && (
        <div>
          <p className="text-xs font-medium text-gray-500 mb-2">
            POPULAR QUESTIONS
          </p>
          <div className="space-y-2">
            {POPULAR_QUESTIONS.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuestionClick(question)}
                className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-xs text-gray-700 text-left hover:bg-gray-100 hover:border-gray-300 transition"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <p className="text-xs text-gray-400 text-center mt-4">Powered by AI</p>
    </div>
  );
}
