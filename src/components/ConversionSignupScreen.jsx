import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import CompletionModal from "./CompletionModal";

export default function ConversionSignupScreen() {
  const { signUpWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [quizResultId, setQuizResultId] = useState(null);
  const [sessionExpired, setSessionExpired] = useState(false);

  const intent = searchParams.get("intent");
  const sessionToken = searchParams.get("session");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword || !fullName) {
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
        fullName,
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

      // Note: Profile and membership are created automatically by Supabase database triggers
      // (see: supabase/migrations/003_fix_profile_creation.sql - handle_new_user function)

      // Verify profile was created by the trigger
      const { data: profileData, error: profileCheckError } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", userId)
        .single();

      if (profileCheckError || !profileData) {
        console.error("Profile creation trigger failed:", profileCheckError);
        setError(
          "Account setup incomplete. Please try signing in or contact support.",
        );
        setLoading(false);
        return;
      }

      console.log("✓ Profile created successfully by trigger");

      // Check if this is a quiz signup with session token
      if (sessionToken) {
        console.log("Claiming quiz session after signup...");

        try {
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
                userId,
              }),
            },
          );

          const result = await response.json();

          if (response.ok && result.success) {
            console.log("Quiz session claimed successfully:", result);
            setQuizResultId(result.quizResultId);
            setLoading(false);
            setShowCompletionModal(true);
            return;
          } else if (
            result.code === "SESSION_EXPIRED" ||
            result.code === "SESSION_NOT_FOUND"
          ) {
            // Show friendly error recovery UI
            setSessionExpired(true);
            setLoading(false);
            return;
          } else {
            console.error("Failed to claim quiz session:", result);
            setError(
              "Unable to retrieve your quiz results. Please try again or retake the quiz.",
            );
            setLoading(false);
            return;
          }
        } catch (claimError) {
          console.error("Error claiming quiz session:", claimError);
          setError(
            "A network error occurred. Please check your connection and try again.",
          );
          setLoading(false);
          return;
        }
      }

      // Fallback: Check old localStorage approach
      const pendingQuizResultId = localStorage.getItem("pendingQuizResultId");
      if (pendingQuizResultId) {
        setQuizResultId(pendingQuizResultId);
        localStorage.removeItem("pendingQuizResultId");
        setLoading(false);
        setShowCompletionModal(true);
        return;
      }

      setLoading(false);

      // No quiz session - navigate based on intent
      if (intent === "toolkit") {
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

      // Store session token in sessionStorage for OAuth callback
      if (sessionToken) {
        const authAttemptId = crypto.randomUUID();
        sessionStorage.setItem("oauth_auth_attempt_id", authAttemptId);
        sessionStorage.setItem(
          `oauth_quiz_session_${authAttemptId}`,
          sessionToken,
        );
      }

      // Redirect to Google OAuth (will come back to /quiz/oauth-callback)
      await signInWithGoogle("/quiz/oauth-callback");
    } catch (err) {
      console.error("Google signup error:", err);
      setError(err.message || "An error occurred with Google signup");
      setLoading(false);
    }
  };

  // Show session expired error UI
  if (sessionExpired) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-full mb-3">
                <svg
                  className="w-6 h-6 text-yellow-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Session Expired
              </h1>
              <p className="text-sm text-gray-600 mb-6">
                Your quiz session has expired. No worries—just retake the quick
                assessment to see your personalized results.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => navigate("/quiz")}
                  className="w-full bg-gray-900 text-white font-semibold py-3.5 rounded-lg hover:bg-gray-800 transition shadow-sm hover:shadow-md text-sm"
                >
                  Retake Quiz (2 minutes)
                </button>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="w-full bg-white border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition text-sm"
                >
                  Go to Dashboard
                </button>
              </div>

              <p className="mt-4 text-xs text-gray-500">
                Quiz sessions expire after 24 hours for security
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              You Have a Match! 🎯
            </h1>
            <p className="text-sm text-gray-600 mb-4">
              Your personalized BCBA Blueprint is ready
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600">
                  Preparing your results
                </span>
                <span className="text-xs font-semibold text-gray-900">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-1000"
                  style={{ width: "92%" }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Almost there! Just one more step...
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">
              Create Free Account & Get Instant Access
            </h3>
            <p className="text-xs text-gray-600">
              Join 1,000+ BCBAs building their dream business
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-3">
            <input
              type="text"
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
            />

            <input
              type="password"
              placeholder="Password (min. 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-900 text-white font-semibold py-3.5 rounded-lg hover:bg-gray-800 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {loading ? "Creating account..." : "Get My Blueprint Now →"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Google OAuth Button */}
          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={loading}
            className="w-full bg-white border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center justify-center gap-2"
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

          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <svg
                className="w-4 h-4 text-green-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Free forever • No credit card required</span>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      <CompletionModal
        isOpen={showCompletionModal}
        onViewResults={() => {
          if (quizResultId) {
            navigate(`/quiz/results/${quizResultId}`, { replace: true });
          }
        }}
        onShare={() => {
          if (quizResultId) {
            const shareUrl = `${window.location.origin}/quiz/results/${quizResultId}`;
            navigator.clipboard.writeText(shareUrl);
            navigate(`/quiz/results/${quizResultId}`, { replace: true });
          }
        }}
      />
    </div>
  );
}
