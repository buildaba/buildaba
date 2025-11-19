import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { saveQuizDataToDatabase } from "../lib/db/quiz";
import SignupModal from "../components/SignupModal";
import StateSelector from "../components/StateSelector";
import { quizQuestions } from "../data/quizQuestions";
import SEO from "../components/SEO";

const questions = quizQuestions;

export default function NewQuizPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [multiSelectAnswers, setMultiSelectAnswers] = useState([]);
  const [showSignupModal, setShowSignupModal] = useState(false);

  const question = questions[currentQuestion];
  // Start at 17% on first question, reach 100% on last
  const baseProgress = 17;
  const progressRange = 100 - baseProgress;
  const progress =
    baseProgress + (currentQuestion / (questions.length - 1)) * progressRange;

  const handleSingleAnswer = (option) => {
    console.log("handleSingleAnswer called", {
      currentQuestion,
      questionId: question.id,
      option,
      totalQuestions: questions.length,
    });

    const newAnswers = {
      ...answers,
      [question.id]: option,
    };
    setAnswers(newAnswers);

    // Check if this is a qualifier question that routes to community
    // Note: We intentionally don't persist quiz data for disqualified users (non-BCBAs or community-only seekers)
    // They're not our target audience, so we skip analytics tracking and route them directly to community
    if (question.qualifier && option.routeTo === "community") {
      console.log("Qualifier question - routing to community");
      setTimeout(() => {
        navigate("/community");
      }, 200);
      return;
    }

    if (currentQuestion < questions.length - 1) {
      console.log("Advancing to next question");
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setMultiSelectAnswers([]);
      }, 200);
    } else {
      console.log("Last question - calling finishQuiz");
      setTimeout(() => {
        finishQuiz(newAnswers);
      }, 200);
    }
  };

  const handleMultiSelect = (option) => {
    const isSelected = multiSelectAnswers.some((a) => a.value === option.value);

    if (isSelected) {
      setMultiSelectAnswers(
        multiSelectAnswers.filter((a) => a.value !== option.value),
      );
    } else {
      if (multiSelectAnswers.length < question.maxSelections) {
        setMultiSelectAnswers([...multiSelectAnswers, option]);
      }
    }
  };

  const handleMultiContinue = () => {
    const newAnswers = {
      ...answers,
      [question.id]: multiSelectAnswers,
    };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setMultiSelectAnswers([]);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = async (finalAnswers) => {
    try {
      console.log("finishQuiz called", { finalAnswers, user: user?.id });

      const quizData = {
        answers: finalAnswers,
        userId: user?.id || null,
        timestamp: Date.now(),
      };
      localStorage.setItem("quizAnswers", JSON.stringify(quizData));
      console.log("Quiz data saved to localStorage");

      // Always navigate to AI processing screen first
      navigate("/quiz/processing", { replace: true });
    } catch (error) {
      console.error("Error in finishQuiz:", error);
      // Fallback: navigate to processing anyway
      navigate("/quiz/processing", { replace: true });
    }
  };

  const canContinue =
    question.type === "multiple" ? multiSelectAnswers.length > 0 : false;

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      {/* Header with branding and progress */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-base md:text-lg font-bold text-gray-900">
              BCBA Practice Roadmap Assessment
            </h1>
            <span className="text-[#FF6B58] font-semibold text-sm">
              {Math.round(progress)}% Complete
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-3 md:h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF6B58] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Step {currentQuestion + 1} of {questions.length}
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="max-w-3xl mx-auto px-6 sm:px-6 lg:px-8 py-6 md:py-12">
        <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            {question.question}
          </h2>
          {question.subQuestion && (
            <p className="text-sm text-gray-600 mb-5">{question.subQuestion}</p>
          )}

          {question.type === "state_selector" ? (
            <StateSelector onSelect={handleSingleAnswer} />
          ) : (
            <div className="space-y-4">
              {question.options?.map((option) => {
                const isSelected =
                  question.type === "multiple"
                    ? multiSelectAnswers.some((a) => a.value === option.value)
                    : false;

                return (
                  <button
                    key={option.value}
                    onClick={() =>
                      question.type === "single"
                        ? handleSingleAnswer(option)
                        : handleMultiSelect(option)
                    }
                    className={`w-full text-left p-5 border-2 rounded-xl transition-all ${
                      isSelected
                        ? "bg-[#FF6B58]/5 border-[#FF6B58] shadow-md"
                        : "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300 active:bg-gray-100 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {question.type === "multiple" && (
                        <div
                          className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            isSelected
                              ? "bg-[#FF6B58] border-[#FF6B58]"
                              : "border-gray-300"
                          }`}
                        >
                          {isSelected && (
                            <svg
                              className="w-4 h-4 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </div>
                      )}
                      <div className="flex-1">
                        <div
                          className={`text-sm font-medium ${isSelected ? "text-gray-900" : "text-gray-800"}`}
                        >
                          {option.text}
                        </div>
                        {option.subtext && (
                          <div className="text-sm text-gray-500 mt-1">
                            {option.subtext}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {question.type === "multiple" && (
            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-sm text-gray-600">
                {multiSelectAnswers.length} of {question.maxSelections} selected
              </p>
              <button
                onClick={handleMultiContinue}
                disabled={!canContinue}
                className="px-6 py-3.5 bg-[#FF6B58] text-white text-sm font-semibold rounded-lg hover:bg-[#FF5544] active:bg-[#FF5544] transition shadow-md disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#FF6B58] flex items-center gap-2"
              >
                Next
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        featureName="Your BCBA Blueprint"
      />
    </div>
  );
}
