import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import { calculatePracticeModelRecommendations } from "../utils/simpleScoring";
import SEO from "../components/SEO";

export default function SignupPage() {
  const { signUpWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Calculate practice model scores using the same simple scorer as results page
  const calculateScores = (quizData) => {
    if (!quizData || !quizData.answers) {
      return {
        topTrack: null,
        secondTrack: null,
        thirdTrack: null,
        allTracks: [],
      };
    }

    const answers = quizData.answers;
    const maxIndex = Math.max(...Object.keys(answers).map((k) => parseInt(k)));
    const answersArray = new Array(maxIndex + 1);

    Object.entries(answers).forEach(([key, value]) => {
      answersArray[parseInt(key)] = value;
    });

    const scoringResults = calculatePracticeModelRecommendations(answersArray);

    return {
      topTrack: scoringResults.topTrack,
      secondTrack: scoringResults.secondTrack,
      thirdTrack: scoringResults.thirdTrack,
      allTracks: scoringResults.allTracks,
    };
  };

  // Save quiz data to database after successful signup
  const saveQuizData = async (userId) => {
    try {
      const quizDataRaw = localStorage.getItem("quizAnswers");
      if (!quizDataRaw) return;

      const quizData = JSON.parse(quizDataRaw);

      if (quizData.answers && typeof quizData.answers === "object") {
        const answers = quizData.answers;

        const normalizeMultiSelect = (answer) => {
          if (!answer) return [];
          if (Array.isArray(answer)) return answer;
          if (typeof answer === "object") return Object.values(answer);
          return [];
        };

        const quizResponses = {
          user_id: userId,
          state: answers["4"]?.value || null,
          business_stage: answers["2"]?.value || null,
          hours_per_week: answers["5"]?.value || null,
          budget: answers["6"]?.value || null,
          income_goal: answers["7"]?.value || null,
          constraints: normalizeMultiSelect(answers["8"]),
          challenges: normalizeMultiSelect(answers["9"]),
          experience_level: answers["10"]?.value || null,
          buyer_preference: answers["11"]?.value || null,
          delivery_style: answers["12"]?.value || null,
          hipaa_comfort: answers["13"]?.value || null,
          speed_to_revenue: answers["14"]?.value || null,
          credentialing_willing: answers["15"]?.value || null,
          updated_at: new Date().toISOString(),
        };

        await supabase
          .from("quiz_responses")
          .upsert(quizResponses, { onConflict: "user_id" });
      }

      const scoreData = calculateScores(quizData);

      const trackScores = {
        user_id: userId,
        top_track: scoreData.topTrack,
        second_track: scoreData.secondTrack,
        third_track: scoreData.thirdTrack,
        scores: { allTracks: scoreData.allTracks },
        updated_at: new Date().toISOString(),
      };

      await supabase
        .from("track_scores")
        .upsert(trackScores, { onConflict: "user_id" });

      await supabase.from("progress_states").upsert(
        {
          user_id: userId,
          progress_percentage: 30,
          completed_milestones: ["assessment_completed"],
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" },
      );

      localStorage.removeItem("quizAnswers");
    } catch (err) {
      console.error("Error in saveQuizData:", err);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const { data, error: signupError } = await signUpWithEmail(
        email,
        password,
      );

      if (signupError) {
        setError(signupError.message);
        setLoading(false);
        return;
      }

      if (!data?.user) {
        setError("Signup failed. Please try again.");
        setLoading(false);
        return;
      }

      const userId = data.user.id;

      await supabase.from("profiles").upsert(
        {
          id: userId,
          email: email,
        },
        { onConflict: "id" },
      );

      await supabase.from("memberships").upsert(
        {
          user_id: userId,
          tier: "free",
          status: "active",
        },
        { onConflict: "user_id" },
      );

      // IMPORTANT: Get quiz data BEFORE saveQuizData() clears localStorage
      const quizDataRaw = localStorage.getItem("quizAnswers");
      const quizData = quizDataRaw ? JSON.parse(quizDataRaw) : null;
      const scoreData = calculateScores(quizData);

      await saveQuizData(userId);

      // Send welcome email with personalized data
      try {
        const emailData = {
          practiceModel: scoreData?.topTrack || null,
          state: quizData?.answers?.["4"]?.value || null,
          dashboardUrl: `${window.location.origin}/dashboard`,
        };

        const { data: { session } } = await supabase.auth.getSession();
        
        await supabase.functions.invoke("send-welcome-email", {
          body: emailData,
          headers: {
            Authorization: `Bearer ${session?.access_token}`,
          },
        });
      } catch (emailError) {
        console.error("Failed to send welcome email:", emailError);
        // Don't block signup if email fails
      }

      const pendingResultId = localStorage.getItem("pendingQuizResultId");
      const signupIntent = localStorage.getItem("signup_intent");

      setLoading(false);

      if (pendingResultId) {
        navigate(`/quiz/results/${pendingResultId}`);
      } else if (signupIntent === "toolkit") {
        localStorage.removeItem("signup_intent");
        navigate("/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message || "An error occurred during signup");
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      setError(null);
      setLoading(true);
      await signInWithGoogle();
    } catch (err) {
      console.error("Google signup error:", err);
      setError(err.message || "An error occurred with Google signup");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SEO />
      {/* Header */}
      <header className="border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/assets/build-aba-logo.png"
                alt="Build ABA"
                className="h-8 w-auto"
              />
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <img
              src="/assets/build-aba-logo.png"
              alt="Build ABA"
              className="h-12 w-auto mx-auto mb-8"
            />

            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Create your free account
            </h1>
            <p className="text-gray-600">
              Start building your independent BCBA practice today
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Google Sign Up */}
          <button
            onClick={handleGoogleSignup}
            disabled={loading}
            className="w-full bg-white border border-gray-300 text-gray-700 font-medium py-3.5 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-500">Or</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />

            <input
              type="password"
              placeholder="Password (min. 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-gray-900 font-semibold py-3.5 rounded-lg hover:bg-yellow-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating account..." : "Sign up"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-600 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-gray-900 font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>

          {/* Logo Footer */}
          <div className="text-center mt-12">
            <img
              src="/assets/build-aba-logo.png"
              alt="Build ABA"
              className="h-8 w-auto mx-auto opacity-40"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
