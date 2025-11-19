import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { intentManager } from "../utils/intentManager";
import { supabase } from "../lib/supabase";
import { calculateQuizResults, mapQuizToProfile } from "../utils/quizMapping";
import { CheckCircle2 } from "lucide-react";
import SignupModal from "../components/SignupModal";
import CommunitySignals from "../components/CommunitySignals";
import SEO from "../components/SEO";

export default function QuizResults() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [topTracks, setTopTracks] = useState([]);
  const [saving, setSaving] = useState(true);
  const [showSignupModal, setShowSignupModal] = useState(false);

  useEffect(() => {
    const loadAndSaveResults = async () => {
      // CRITICAL: Check authentication before showing results
      if (!user) {
        // Check if user has quiz data in localStorage (new quiz taker)
        const quizAnswersJson = localStorage.getItem("quizAnswers");
        if (quizAnswersJson) {
          // User has quiz data but not authenticated - gate the content
          intentManager.setIntent("quiz_results");
          setShowSignupModal(true);
          setSaving(false);
        } else {
          // No quiz data and not authenticated - redirect to quiz
          navigate("/quiz", { replace: true });
        }
        return;
      }

      // User is authenticated - try to load results from database first
      const { data: savedResults, error: dbError } = await supabase
        .from("user_activity")
        .select("metadata")
        .eq("user_id", user.id)
        .eq("activity_type", "quiz_completed")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (dbError) {
        // No saved results found (PGRST116 error is expected for new users)
        if (dbError.code !== "PGRST116") {
          console.error("Error loading saved results:", dbError);
        }
      } else if (savedResults && savedResults.metadata?.results) {
        // Found saved results in database - display them
        setTopTracks(savedResults.metadata.results);
        setSaving(false);
        return;
      }

      // No database results found - check localStorage for new quiz
      const quizAnswersJson = localStorage.getItem("quizAnswers");

      if (!quizAnswersJson) {
        // No quiz data anywhere - redirect to quiz
        navigate("/quiz", { replace: true });
        return;
      }

      // User has new quiz data in localStorage - validate it belongs to current user
      const quizData = JSON.parse(quizAnswersJson);
      const quizAnswers = quizData.answers || quizData;
      const cachedUserId = quizData.userId;

      if (!cachedUserId || cachedUserId !== user.id) {
        console.warn(
          "Quiz data in localStorage is missing userId or belongs to different user, clearing...",
        );
        localStorage.removeItem("quizAnswers");
        navigate("/quiz", { replace: true });
        return;
      }

      const results = calculateQuizResults(quizAnswers);
      setTopTracks(results);

      // Save results and profile data for authenticated users
      try {
        // Map quiz answers to profile preferences/constraints
        const profileData = mapQuizToProfile(quizAnswers);

        if (profileData) {
          // Update profile with preferences and constraints
          await supabase
            .from("profiles")
            .update({
              preferences: profileData.preferences,
              constraints: profileData.constraints,
            })
            .eq("id", user.id);
        }

        // Save quiz results to user_activity
        await supabase.from("user_activity").insert({
          user_id: user.id,
          activity_type: "quiz_completed",
          metadata: {
            quiz_type: "track_finder",
            answers: quizAnswers,
            results: results,
            timestamp: new Date().toISOString(),
          },
        });

        // Clear quiz data from localStorage after successful save
        localStorage.removeItem("quizAnswers");
      } catch (error) {
        console.error("Error saving quiz results:", error);
      }

      setSaving(false);
    };

    loadAndSaveResults();
  }, [user, navigate]);

  // Show signup modal for unauthenticated users
  if (showSignupModal) {
    return (
      <>
        <SEO />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Sign up to see your results
            </h2>
            <p className="text-gray-600">
              Create a free account to view your personalized track
              recommendations
            </p>
          </div>
        </div>
        <SignupModal
          isOpen={showSignupModal}
          onClose={() => {
            // Redirect to quiz instead of allowing bypass
            navigate("/quiz", { replace: true });
          }}
          featureName="your personalized track recommendations"
        />
      </>
    );
  }

  if (saving && user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <SEO />
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Saving your results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <SEO />
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Your Recommended Tracks
            </h1>
            <p className="text-gray-600">
              Based on your responses, here are your top 3 matches
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {topTracks.map((track, index) => (
              <div
                key={track.code}
                className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl font-bold text-accent">
                    #{index + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {track.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-accent h-2 rounded-full"
                          style={{ width: `${track.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-accent">
                        {track.percentage}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {user && (
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700">
                ✓ Your results have been saved to your profile for personalized
                recommendations
              </p>
            </div>
          )}

          {/* 90-Day Program Section */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <h3 className="font-bold text-gray-900">
                Ready to Launch? Join the 90-Day Program
              </h3>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              Get your first client in 90 days with daily accountability, live support calls, and a cohort of fellow BCBAs—or get your money back.
            </p>
            <CommunitySignals variant="compact" className="mb-3" />
            <p className="text-xs text-gray-600 italic">
              Your quiz results are already saved—upgrade anytime to access the full 90-day roadmap for your recommended track.
            </p>
          </div>

          <div className="space-y-3">
            <Link
              to="/pricing"
              className="block w-full bg-accent text-gray-900 text-center font-semibold py-3 rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md"
            >
              Join Current Cohort
            </Link>
            <Link
              to="/tracks"
              className="block w-full bg-white border border-gray-200 text-gray-900 text-center font-semibold py-3 rounded-lg hover:bg-gray-50 transition"
            >
              Explore All Tracks First
            </Link>
            {user && (
              <Link
                to="/dashboard"
                className="block w-full bg-white border border-gray-200 text-gray-900 text-center font-semibold py-3 rounded-lg hover:bg-gray-50 transition"
              >
                Go to Dashboard
              </Link>
            )}
            <button
              onClick={() => navigate("/quiz")}
              className="block w-full text-gray-600 text-center font-medium py-3 hover:text-gray-900 transition"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
