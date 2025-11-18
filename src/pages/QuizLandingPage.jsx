import { useNavigate } from "react-router-dom";
import { Clock, Zap, CheckCircle } from "lucide-react";

export default function QuizLandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Logo/Brand */}
        <div className="text-center mb-6">
          <div className="inline-block">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Get Your Personalized{" "}
              <span className="text-[#FF6B58]">Practice Roadmap</span>
            </h1>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 md:p-8">
          {/* Journey Visual */}
          <div className="mb-6">
            <svg className="w-full h-24" viewBox="0 0 600 100" fill="none">
              <defs>
                <linearGradient
                  id="pathGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#FF6B58" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#FF6B58" stopOpacity="1" />
                </linearGradient>
              </defs>

              {/* Path line */}
              <path
                d="M 50 80 Q 200 20, 300 50 T 550 30"
                stroke="url(#pathGradient)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />

              {/* Milestones */}
              <circle cx="50" cy="80" r="8" fill="#FF6B58" />
              <text
                x="50"
                y="95"
                textAnchor="middle"
                className="text-xs fill-gray-600"
                fontSize="11"
              >
                Idea
              </text>

              <circle cx="200" cy="35" r="8" fill="#FF6B58" />
              <text
                x="200"
                y="25"
                textAnchor="middle"
                className="text-xs fill-gray-600"
                fontSize="11"
              >
                Validate
              </text>

              <circle cx="350" cy="55" r="8" fill="#FF6B58" />
              <text
                x="350"
                y="70"
                textAnchor="middle"
                className="text-xs fill-gray-600"
                fontSize="11"
              >
                Build
              </text>

              <circle cx="500" cy="40" r="8" fill="#FF6B58" />
              <text
                x="500"
                y="30"
                textAnchor="middle"
                className="text-xs fill-gray-600"
                fontSize="11"
              >
                Grow
              </text>

              <circle
                cx="550"
                cy="30"
                r="10"
                fill="#FFD93D"
                stroke="#FF6B58"
                strokeWidth="2"
              />
              <text
                x="550"
                y="20"
                textAnchor="middle"
                className="text-xs fill-gray-900 font-semibold"
                fontSize="11"
              >
                Revenue
              </text>
            </svg>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-gray-900 text-center mb-3">
            Discover Your Ideal BCBA Practice Model
          </h2>

          <p className="text-sm text-gray-600 text-center mb-6">
            Take our 8-question assessment to get a step-by-step plan tailored
            to your goals, skills, and situation.
          </p>

          {/* Value Props */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-8 h-8 rounded-full bg-[#FF6B58]/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-[#FF6B58]" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">
                  Takes 3-5 minutes
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">Free</div>
              </div>
            </div>

            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">
                  Instant Results
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => navigate("/quiz")}
            className="w-full bg-[#FF6B58] hover:bg-[#FF5544] text-white text-sm font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2 group"
          >
            Start Your Assessment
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

          {/* Subtext */}
          <p className="text-sm text-gray-500 text-center mt-4">
            Join 630+ BCBAs building profitable, autonomous practices
          </p>
        </div>

        {/* Trust indicators */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            🔒 Your information is 100% secure. We'll only use it to send you
            your personalized roadmap.
          </p>
        </div>
      </div>
    </div>
  );
}
