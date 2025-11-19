import { useNavigate } from "react-router-dom";
import { Clock, Zap, CheckCircle, Target, TrendingUp } from "lucide-react";
import SEO from "../components/SEO";

export default function QuizLandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-8 md:py-12">
      <SEO />
      <div className="max-w-3xl w-full">
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
            Find Your Ideal{" "}
            <span className="text-[#f8d481]">Practice Model</span>
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Stop guessing. Get a data-driven recommendation based on your
            experience, goals, and situation.
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-10 shadow-sm">
          <div className="mb-8">
            <svg
              className="w-full h-32"
              viewBox="0 0 800 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="journeyGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#d1d5db" />
                  <stop offset="100%" stopColor="#f8d481" />
                </linearGradient>
              </defs>

              <path
                d="M 60 60 L 200 60 L 340 60 L 480 60 L 620 60 L 740 60"
                stroke="url(#journeyGradient)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <g>
                <circle
                  cx="60"
                  cy="60"
                  r="12"
                  fill="#e5e7eb"
                  stroke="#d1d5db"
                  strokeWidth="2"
                />
                <text
                  x="60"
                  y="90"
                  textAnchor="middle"
                  className="fill-gray-600 text-xs"
                  fontSize="13"
                  fontWeight="500"
                >
                  Start
                </text>
              </g>

              <g>
                <circle
                  cx="200"
                  cy="60"
                  r="12"
                  fill="#f3f4f6"
                  stroke="#d1d5db"
                  strokeWidth="2"
                />
                <text
                  x="200"
                  y="90"
                  textAnchor="middle"
                  className="fill-gray-600 text-xs"
                  fontSize="13"
                  fontWeight="500"
                >
                  Assess
                </text>
              </g>

              <g>
                <circle
                  cx="340"
                  cy="60"
                  r="12"
                  fill="#fef3c7"
                  stroke="#f8d481"
                  strokeWidth="2"
                />
                <text
                  x="340"
                  y="90"
                  textAnchor="middle"
                  className="fill-gray-700 text-xs"
                  fontSize="13"
                  fontWeight="500"
                >
                  Match
                </text>
              </g>

              <g>
                <circle
                  cx="480"
                  cy="60"
                  r="12"
                  fill="#fde68a"
                  stroke="#f8d481"
                  strokeWidth="2"
                />
                <text
                  x="480"
                  y="90"
                  textAnchor="middle"
                  className="fill-gray-800 text-xs"
                  fontSize="13"
                  fontWeight="500"
                >
                  Plan
                </text>
              </g>

              <g>
                <circle
                  cx="620"
                  cy="60"
                  r="12"
                  fill="#fbbf24"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
                <text
                  x="620"
                  y="90"
                  textAnchor="middle"
                  className="fill-gray-900 text-xs"
                  fontSize="13"
                  fontWeight="500"
                >
                  Build
                </text>
              </g>

              <g>
                <circle
                  cx="740"
                  cy="60"
                  r="16"
                  fill="#f8d481"
                  stroke="#f59e0b"
                  strokeWidth="3"
                />
                <text
                  x="740"
                  y="66"
                  textAnchor="middle"
                  className="fill-gray-900 text-sm"
                  fontSize="16"
                  fontWeight="700"
                >
                  ✓
                </text>
                <text
                  x="740"
                  y="90"
                  textAnchor="middle"
                  className="fill-gray-900 text-xs"
                  fontSize="13"
                  fontWeight="600"
                >
                  Launch
                </text>
              </g>
            </svg>
          </div>

          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
              Which Practice Model Fits You Best?
            </h2>
            <p className="text-sm md:text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
              Our 8-question assessment analyzes your experience level, revenue
              goals, and lifestyle preferences to recommend the practice model
              with the highest probability of success for your situation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 md:mb-8">
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Personalized Match
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Get your top 3 practice models ranked by compatibility score
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Custom Roadmap
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Receive a step-by-step launch plan tailored to your model
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-6 md:mb-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span>3-5 minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="font-medium text-green-700">100% Free</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#f8d481]" />
              <span>Instant results</span>
            </div>
          </div>

          <button
            onClick={() => navigate("/quiz")}
            className="w-full bg-[#f8d481] hover:bg-[#f5c961] active:bg-[#f5c961] text-gray-900 text-base font-semibold py-4 px-6 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
          >
            Start Your Free Assessment
            <svg
              className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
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

          <p className="text-sm text-gray-500 text-center mt-6">
            Join 630+ BCBAs who've launched profitable, autonomous practices
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <span className="text-gray-400">🔒</span>
            Your information is 100% secure and never shared with third parties
          </p>
        </div>
      </div>
    </div>
  );
}
