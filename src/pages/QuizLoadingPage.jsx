import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { BarChart3, Target, Map, Sparkles } from "lucide-react";
import SEO from "../components/SEO";

const steps = [
  {
    icon: BarChart3,
    text: "Analyzing your goals and constraints",
    duration: 2000,
  },
  {
    icon: Target,
    text: "Matching you with ideal business tracks",
    duration: 2000,
  },
  {
    icon: Map,
    text: "Building your custom roadmap",
    duration: 2000,
  },
  {
    icon: Sparkles,
    text: "Personalizing action steps",
    duration: 2000,
  },
];

export default function QuizLoadingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // Quiz data is already saved by SignupModal
        // Just check for pendingQuizResultId to navigate to results
        const pendingQuizResultId = localStorage.getItem("pendingQuizResultId");

        if (user && pendingQuizResultId) {
          navigate(`/quiz/results/${pendingQuizResultId}`, { replace: true });
        } else if (user) {
          navigate("/dashboard", { replace: true });
        } else {
          navigate("/quiz/signup", { replace: true });
        }
      }
    }, steps[currentStep].duration);

    return () => clearTimeout(timer);
  }, [currentStep, user, navigate]);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <SEO />
      <div className="max-w-lg w-full">
        {/* Main Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
          <div className="text-center mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
              Calculating Your Blueprint
            </h2>
            <p className="text-sm text-gray-500">Analyzing your responses...</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full bg-gray-900 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-400">Progress</span>
              <span className="text-xs font-medium text-gray-600">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = index === currentStep;
              const isComplete = index < currentStep;

              return (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-md transition-all duration-500 ${
                    isActive ? "bg-gray-50" : ""
                  }`}
                  style={{
                    opacity: isComplete ? 0.5 : isActive ? 1 : 0.3,
                  }}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      isActive
                        ? "bg-gray-900 text-white"
                        : isComplete
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {isComplete ? (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      <StepIcon
                        className="w-4 h-4"
                        strokeWidth={2}
                        style={{
                          animation: isActive
                            ? "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
                            : "none",
                        }}
                      />
                    )}
                  </div>
                  <p
                    className={`flex-1 text-sm transition-all ${
                      isActive
                        ? "text-gray-900 font-medium"
                        : isComplete
                          ? "text-gray-600"
                          : "text-gray-400"
                    }`}
                  >
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          This will only take a moment
        </p>
      </div>
    </div>
  );
}
