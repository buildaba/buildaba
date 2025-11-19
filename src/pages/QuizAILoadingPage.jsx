import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import { calculateQuizResults } from "../utils/quizMapping";
import { assignArchetype } from "../utils/archetypeMapping";
import SignupModal from "../components/SignupModal";
import SignInModal from "../components/SignInModal";
import CompletionModal from "../components/CompletionModal";
import SEO from "../components/SEO";

export default function QuizAILoadingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [quizResultId, setQuizResultId] = useState(null);

  useEffect(() => {
    if (!quizResultId) {
      // Initial run - save quiz results
      saveQuizResultsAndRedirect();
    } else if (user && quizResultId) {
      // User just authenticated, show completion modal
      const pendingResultId = localStorage.getItem("pendingQuizResultId");
      if (pendingResultId) {
        // Don't remove pendingQuizResultId here - let CompletionModal handlers do it when user clicks a button
        setShowCompletionModal(true);
      }
    }
  }, [navigate, user, quizResultId]);

  const saveQuizResultsAndRedirect = async () => {
    try {
      // Get quiz answers from localStorage
      const quizAnswersJson = localStorage.getItem("quizAnswers");
      if (!quizAnswersJson) {
        navigate("/quiz", { replace: true });
        return;
      }

      const data = JSON.parse(quizAnswersJson);
      console.log("Parsed quiz data:", data);

      const answersObj = data.answers || data;
      console.log("Answers object:", answersObj);

      // Ensure answersObj is properly formatted
      if (!answersObj || typeof answersObj !== "object") {
        throw new Error("Invalid quiz answers format");
      }

      // Calculate results
      console.log("Calculating quiz results...");
      const answers = Array.isArray(answersObj)
        ? answersObj
        : Object.values(answersObj);
      console.log("Answers array for calculation:", answers);

      const tracksArray = calculateQuizResults(answers);
      console.log("Track scores array:", tracksArray);

      // Convert tracks array to object format for database storage
      const practiceModelScores = {};
      tracksArray.forEach((track) => {
        practiceModelScores[track.code] = {
          score: track.score,
          normalizedScore: track.percentage,
          name: track.name,
          slug: track.slug,
          category: track.category,
        };
      });
      console.log("Practice model scores object:", practiceModelScores);

      const archetypeResult = assignArchetype(answersObj);
      console.log("Archetype result:", archetypeResult);

      // Save to quiz_results table (shareable)
      const { data: quizResult, error } = await supabase
        .from("quiz_results")
        .insert({
          user_id: user?.id || null,
          answers: answersObj,
          archetype_id: archetypeResult?.archetypeId || null,
          practice_model_scores: practiceModelScores,
        })
        .select("id")
        .single();

      if (error) {
        console.error("Error saving quiz results:", error);
        alert(
          `Failed to save quiz results: ${error.message}. Please try again.`,
        );
        navigate("/quiz/start", { replace: true });
        return;
      }

      console.log("Quiz result saved with ID:", quizResult.id);

      // Wait for animation to complete (3 seconds)
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Store result ID
      setQuizResultId(quizResult.id);

      // Check if user is authenticated
      if (!user) {
        // Create quiz session via Edge Function (secure, server-side)
        console.log("Creating quiz session for anonymous user...");

        let sessionToken = null;

        try {
          const response = await fetch(
            `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-quiz-session`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
              },
              body: JSON.stringify({
                quizResultId: quizResult.id,
              }),
            },
          );

          const result = await response.json();

          if (response.ok && result.success) {
            console.log("Quiz session created successfully:", result.sessionId);
            sessionToken = result.sessionToken;
          } else {
            console.error("Failed to create quiz session:", result);
            // Fallback to old localStorage approach
            localStorage.setItem("pendingQuizResultId", quizResult.id);
          }
        } catch (createError) {
          console.error(
            "Error calling create-quiz-session Edge Function:",
            createError,
          );
          // Fallback to old localStorage approach
          localStorage.setItem("pendingQuizResultId", quizResult.id);
        }

        // Navigate to signup page with session token in URL
        if (sessionToken) {
          navigate(`/quiz/signup?session=${sessionToken}`, { replace: true });
        } else {
          // Fallback: Show modal without session token (old flow)
          setShowSignupModal(true);
        }
      } else {
        // User is authenticated, show completion modal directly
        localStorage.removeItem("pendingQuizResultId");
        sessionStorage.removeItem("quizSessionToken");
        sessionStorage.removeItem("pendingQuizResultId");
        setShowCompletionModal(true);
      }
    } catch (error) {
      console.error("Error in saveQuizResultsAndRedirect:", error);
      alert(`An error occurred: ${error.message}. Please try again.`);
      navigate("/quiz/start", { replace: true });
    }
  };

  const steps = [
    { text: "Analyzing your business stage and goals", delay: 0 },
    { text: "Identifying optimal strategies for your situation", delay: 800 },
    { text: "Generating your personalized action plan", delay: 1600 },
  ];

  return (
    <>
      <SEO />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 md:p-8">
            {/* Loading Spinner */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-[#FF6B58]/20 rounded-full"></div>
                <div className="w-16 h-16 border-4 border-[#FF6B58] border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl font-bold text-gray-900 text-center mb-3">
              Creating Your Personalized Roadmap
            </h1>

            <p className="text-sm text-gray-600 text-center mb-8">
              Our AI is analyzing your responses to create a custom business
              strategy tailored specifically to your goals and situation.
            </p>

            {/* Progress Steps */}
            <div className="space-y-3">
              {steps.map((step, index) => (
                <AnimatedStep
                  key={index}
                  text={step.text}
                  delay={step.delay}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Trust Message */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              Your personalized roadmap will be ready in just a moment...
            </p>
          </div>
        </div>
      </div>

      {/* Signup Modal - shown if user is not authenticated */}
      <SignupModal
        isOpen={showSignupModal}
        onClose={() => {
          setShowSignupModal(false);
          // Clear pending result ID and quiz answers to prevent bypass
          localStorage.removeItem("pendingQuizResultId");
          localStorage.removeItem("quizAnswers");
          // After closing without signup, go to quiz start
          if (!user) {
            navigate("/quiz/start", { replace: true });
          }
        }}
        onSignInClick={() => {
          setShowSignupModal(false);
          setShowSignInModal(true);
        }}
      />

      {/* Sign In Modal */}
      <SignInModal
        isOpen={showSignInModal}
        onClose={() => {
          setShowSignInModal(false);
          // Clear pending result ID and quiz answers to prevent bypass
          localStorage.removeItem("pendingQuizResultId");
          localStorage.removeItem("quizAnswers");
          // After closing without signin, go to quiz start
          if (!user) {
            navigate("/quiz/start", { replace: true });
          }
        }}
        onSignUpClick={() => {
          setShowSignInModal(false);
          setShowSignupModal(true);
        }}
      />

      {/* Completion Modal - shown after successful auth */}
      <CompletionModal
        isOpen={showCompletionModal}
        onViewResults={() => {
          setShowCompletionModal(false);
          // Prefer fresh quizResultId over stale pendingQuizResultId
          const resultId =
            quizResultId || localStorage.getItem("pendingQuizResultId");
          if (resultId) {
            localStorage.removeItem("pendingQuizResultId");
            navigate(`/quiz/results/${resultId}`, { replace: true });
          }
        }}
        onShare={() => {
          setShowCompletionModal(false);
          // Prefer fresh quizResultId over stale pendingQuizResultId
          const resultId =
            quizResultId || localStorage.getItem("pendingQuizResultId");
          if (resultId) {
            const shareUrl = `${window.location.origin}/quiz/results/${resultId}`;
            navigator.clipboard.writeText(shareUrl);
            localStorage.removeItem("pendingQuizResultId");
            navigate(`/quiz/results/${resultId}`, { replace: true });
          }
        }}
      />
    </>
  );
}

function AnimatedStep({ text, delay, index }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const visibleTimer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    const completeTimer = setTimeout(() => {
      setIsComplete(true);
    }, delay + 1200);

    return () => {
      clearTimeout(visibleTimer);
      clearTimeout(completeTimer);
    };
  }, [delay]);

  if (!isVisible) {
    return (
      <div className="flex items-center gap-2.5 opacity-0">
        <div className="w-5 h-5" />
        <span className="text-sm text-gray-600">{text}</span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2.5 transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      {isComplete ? (
        <CheckCircle2 className="w-5 h-5 text-[#FF6B58] flex-shrink-0" />
      ) : (
        <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
          <div className="w-2.5 h-2.5 bg-[#FF6B58] rounded-full animate-pulse" />
        </div>
      )}
      <span
        className={`text-sm ${isComplete ? "text-gray-900 font-medium" : "text-gray-600"}`}
      >
        {text}
      </span>
    </div>
  );
}
