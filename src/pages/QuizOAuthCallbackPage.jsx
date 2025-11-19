import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import CompletionModal from "../components/CompletionModal";
import SEO from "../components/SEO";

export default function QuizOAuthCallbackPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quizResultId, setQuizResultId] = useState(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  useEffect(() => {
    if (user) {
      claimQuizSession();
    }
  }, [user]);

  const claimQuizSession = async () => {
    try {
      // Get the auth attempt ID and corresponding session token
      const authAttemptId = sessionStorage.getItem("oauth_auth_attempt_id");
      const sessionToken = authAttemptId
        ? sessionStorage.getItem(`oauth_quiz_session_${authAttemptId}`)
        : sessionStorage.getItem("quizSessionToken");

      if (!sessionToken) {
        console.log("No quiz session token found, redirecting to dashboard");
        navigate("/dashboard", { replace: true });
        return;
      }

      if (!user) {
        console.log("No user found, waiting for auth...");
        return;
      }

      console.log("Claiming quiz session after OAuth...");

      // Call Edge Function to claim the session
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/claim-quiz-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            sessionToken,
            userId: user.id,
          }),
        },
      );

      const result = await response.json();

      if (response.ok && result.success) {
        console.log("Quiz session claimed successfully:", result);
        
        // Clean up session storage
        if (authAttemptId) {
          sessionStorage.removeItem(`oauth_quiz_session_${authAttemptId}`);
          sessionStorage.removeItem("oauth_auth_attempt_id");
        }
        sessionStorage.removeItem("quizSessionToken");
        sessionStorage.removeItem("pendingQuizResultId");

        // Store result ID and show completion modal
        setQuizResultId(result.quizResultId);
        setLoading(false);
        setShowCompletionModal(true);
      } else {
        console.error("Failed to claim quiz session:", result);
        
        // Check if session expired
        if (result.code === "SESSION_EXPIRED") {
          setError(
            "Your quiz session has expired. Please retake the quiz to see your personalized results.",
          );
        } else {
          setError(
            result.error || "Unable to load your quiz results. Please try again.",
          );
        }
        setLoading(false);
      }
    } catch (err) {
      console.error("Error claiming quiz session:", err);
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <SEO title="Loading Your Results | Build ABA" />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center">
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8">
              {/* Loading Spinner */}
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="w-12 h-12 border-4 border-[#FF6B58]/20 rounded-full"></div>
                  <div className="w-12 h-12 border-4 border-[#FF6B58] border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                </div>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Loading Your Personalized Results...
              </h2>
              <p className="text-sm text-gray-600">
                Just a moment while we retrieve your practice roadmap.
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <SEO title="Error | Build ABA" />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full">
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Unable to Load Results
              </h2>
              <p className="text-gray-600 mb-6">{error}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => navigate("/quiz", { replace: true })}
                  className="px-6 py-2.5 bg-[#FF6B58] text-white rounded-lg hover:bg-[#FF5644] transition font-medium"
                >
                  Retake Quiz
                </button>
                <button
                  onClick={() => navigate("/dashboard", { replace: true })}
                  className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  Go to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO title="Your Results | Build ABA" />
      <CompletionModal
        isOpen={showCompletionModal}
        onViewResults={() => {
          setShowCompletionModal(false);
          if (quizResultId) {
            navigate(`/quiz/results/${quizResultId}`, { replace: true });
          }
        }}
        onShare={() => {
          setShowCompletionModal(false);
          if (quizResultId) {
            const shareUrl = `${window.location.origin}/quiz/results/${quizResultId}`;
            navigator.clipboard.writeText(shareUrl);
            navigate(`/quiz/results/${quizResultId}`, { replace: true });
          }
        }}
      />
    </>
  );
}
