import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import { getQuizSummary } from "../utils/archetypeMapping";
import { generateTrackJustifications } from "../utils/trackScoring";
import { calculatePracticeModelRecommendations } from "../utils/simpleScoring";
import { tracks } from "../data/tracks";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Zap,
  Shield,
  Clock,
  DollarSign,
  Rocket,
} from "lucide-react";
import SignupModal from "../components/SignupModal";
import ShareButtons from "../components/ShareButtons";
import StrategicFitBadge from "../components/StrategicFitBadge";
import SEO from "../components/SEO";

export default function QuizResultsSlides() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { resultId } = useParams();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quizData, setQuizData] = useState(null);
  const [summary, setSummary] = useState(null);
  const [practiceModels, setPracticeModels] = useState([]);
  const [warnings, setWarnings] = useState([]);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadQuizResults();
  }, [resultId, user]);

  const loadQuizResults = async () => {
    try {
      if (!resultId) {
        setError("No quiz result found");
        setLoading(false);
        return;
      }

      // Fetch quiz results from database by UUID
      const { data: result, error: fetchError } = await supabase
        .from("quiz_results")
        .select("*")
        .eq("id", resultId)
        .single();

      if (fetchError || !result) {
        console.error("Error fetching quiz results:", fetchError);
        setError("Quiz result not found");
        setLoading(false);
        return;
      }

      const answersObj = result.answers;
      const practiceModelScores = result.practice_model_scores || {};
      const quizSummary = getQuizSummary(answersObj);

      // Create track lookup map from imported tracks data (support both code and slug lookups)
      const trackLookup = {};
      tracks.forEach((track) => {
        if (track.code) {
          trackLookup[track.code] = track;
        }
        if (track.slug) {
          trackLookup[track.slug] = track;
          // Also normalize common slug variations
          trackLookup[track.slug.replace(/-/g, "_")] = track;
          trackLookup[track.slug.replace(/-/g, "").toLowerCase()] = track;
        }
      });

      // Generate practice models with justifications
      // First, hydrate all tracks with names and metadata from tracks.js
      const allTracksWithData = Object.entries(practiceModelScores)
        .filter(([code]) => typeof code === "string" && code.length > 0)
        .map(([code, scoreData]) => {
          // Try multiple lookup strategies
          const trackMetadata =
            trackLookup[code] ||
            trackLookup[code.toLowerCase()] ||
            trackLookup[code.toUpperCase()] ||
            trackLookup[code.replace(/_/g, "-")] ||
            {};
          return {
            code,
            name:
              trackMetadata.name ||
              code
                .replace(/-/g, " ")
                .replace(/_/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase()),
            slug: trackMetadata.slug || code.toLowerCase(),
            score: scoreData?.score || scoreData?.normalizedScore || 0,
            ...trackMetadata,
          };
        })
        .sort((a, b) => b.score - a.score);

      // Use simple scoring to calculate recommendations
      // Convert answersObj to array format
      let answersArray;
      if (Array.isArray(answersObj)) {
        answersArray = answersObj;
      } else if (answersObj && typeof answersObj === "object") {
        // answersObj has string keys like "0", "1", "2"... - convert to array
        const keys = Object.keys(answersObj);
        if (keys.length === 0) {
          answersArray = [];
        } else {
          const numericKeys = keys
            .map((k) => parseInt(k, 10))
            .filter((k) => !isNaN(k));
          if (numericKeys.length > 0) {
            const maxIndex = Math.max(...numericKeys, 15);
            answersArray = Array(maxIndex + 1).fill(null);
            Object.entries(answersObj).forEach(([key, value]) => {
              const index = parseInt(key, 10);
              if (!isNaN(index)) {
                answersArray[index] = value;
              }
            });
          } else {
            answersArray = [];
          }
        }
      } else {
        answersArray = [];
      }

      // Calculate recommendations with simple scorer
      console.log(
        "[Simple Scoring] Calculating practice model recommendations",
      );
      const scoringResults =
        calculatePracticeModelRecommendations(answersArray);

      // Hydrate recommendations with full track metadata
      const modelsWithJustifications = scoringResults.recommendations.map(
        (track) => {
          const trackMetadata =
            trackLookup[track.code] || trackLookup[track.slug] || {};

          return {
            ...track,
            ...trackMetadata,
            percentage: track.percentage,
          };
        },
      );

      setQuizData({ tracks: practiceModelScores, answers: answersObj });
      setSummary(quizSummary);
      setPracticeModels(modelsWithJustifications);
      setWarnings(scoringResults.warnings || []);
      setLoading(false);

      // Clear pending quiz result ID now that we've successfully loaded
      localStorage.removeItem("pendingQuizResultId");

      // If user is logged in and this result was anonymous (user_id is null), claim it
      if (user && !result.user_id) {
        // Update quiz_results to associate with this user
        await supabase
          .from("quiz_results")
          .update({ user_id: user.id })
          .eq("id", resultId);

        // Log quiz completion activity (quiz_responses and track_scores already saved by SignupModal)
        // Check if activity already exists to prevent duplicates
        const { data: existingActivity, error: activityError } = await supabase
          .from("user_activity")
          .select("id")
          .eq("user_id", user.id)
          .eq("activity_type", "quiz_completed")
          .limit(1)
          .maybeSingle();

        // Only log activity if it doesn't exist and no error occurred
        if (!existingActivity && !activityError) {
          try {
            await supabase.from("user_activity").insert({
              user_id: user.id,
              activity_type: "quiz_completed",
              metadata: {
                quiz_type: "track_finder",
                archetype: result.archetype_id,
              },
            });
          } catch (insertError) {
            // Gracefully handle any insert errors (e.g., 409 duplicates)
            console.warn(
              "User activity already logged or insert failed:",
              insertError,
            );
          }
        }

        // Clear quiz answers from localStorage
        localStorage.removeItem("quizAnswers");
      } else if (user && result.user_id === user.id) {
        // Result already belongs to this user (they were logged in when they took the quiz)
        // Save quiz_responses and track_scores using upsert (idempotent)
        await saveQuizDataToDatabase(
          answersObj,
          scoringResults,
          result.archetype_id,
        );

        // Clear quiz answers from localStorage
        localStorage.removeItem("quizAnswers");
      }
    } catch (err) {
      console.error("Error loading quiz results:", err);
      setError("Failed to load quiz results");
      setLoading(false);
    }
  };

  const saveQuizDataToDatabase = async (
    answers,
    scoringResults,
    archetypeId,
  ) => {
    try {
      // Save to quiz_responses and track_scores for dashboard
      // Convert answers object to array while preserving indices
      let answersArray;
      if (Array.isArray(answers)) {
        answersArray = answers;
      } else if (answers && typeof answers === "object") {
        // Answers have string keys like "0", "1", "2" - convert to array preserving indices
        const maxIndex = Math.max(
          ...Object.keys(answers).map((k) => parseInt(k, 10)),
        );
        answersArray = new Array(maxIndex + 1);
        Object.entries(answers).forEach(([key, value]) => {
          const index = parseInt(key, 10);
          if (!isNaN(index)) {
            answersArray[index] = value;
          }
        });
      } else {
        answersArray = [];
      }

      // Get values from answers array (adjust indices for quiz structure)
      const getValue = (idx) => {
        const answer = answersArray[idx];
        if (!answer && answer !== false && answer !== 0) return null;
        // Handle arrays directly (constraints, challenges are multi-select)
        if (Array.isArray(answer)) return answer;
        // Handle primitives (strings, numbers, booleans)
        if (
          typeof answer === "string" ||
          typeof answer === "number" ||
          typeof answer === "boolean"
        )
          return answer;
        // Handle objects with value or text properties
        return answer.value || answer.text || null;
      };

      // Use upsert to make this idempotent (prevents 409 conflicts)
      const { error: quizError } = await supabase.from("quiz_responses").upsert(
        {
          user_id: user.id,
          state: getValue(4),
          business_stage: getValue(2),
          hours_per_week: getValue(5),
          budget: getValue(6),
          income_goal: getValue(7),
          constraints: getValue(8) || [],
          challenges: getValue(9) || [],
          experience_level: getValue(10),
          buyer_preference: getValue(11),
          delivery_style: getValue(12),
          hipaa_comfort: getValue(13),
          speed_to_revenue: getValue(14),
          credentialing_willing: getValue(15),
        },
        { onConflict: "user_id" },
      );

      if (quizError) {
        console.error("Error saving quiz responses:", quizError);
      }

      // Use scoring results (allTracks has all 6 sorted by score)
      const allTracksArray = scoringResults.allTracks || [];

      // Only save if we have valid recommendations (prevent overwriting with nulls)
      if (allTracksArray.length >= 3) {
        const { error: scoresError } = await supabase
          .from("track_scores")
          .upsert(
            {
              user_id: user.id,
              top_track:
                scoringResults.topTrack || allTracksArray[0]?.name || null,
              second_track:
                scoringResults.secondTrack || allTracksArray[1]?.name || null,
              third_track:
                scoringResults.thirdTrack || allTracksArray[2]?.name || null,
              scores: {
                ...(scoringResults.scores ?? {}),
                allTracks: scoringResults.allTracks,
              },
            },
            { onConflict: "user_id" },
          );

        if (scoresError) {
          console.error("Error saving track scores:", scoresError);
        }
      } else {
        console.warn(
          "[Profile Save] Skipping track_scores save - insufficient recommendations",
        );
      }

      // Log user activity (with duplicate prevention)
      const { data: existingActivity, error: activityError } = await supabase
        .from("user_activity")
        .select("id")
        .eq("user_id", user.id)
        .eq("activity_type", "quiz_completed")
        .limit(1)
        .maybeSingle();

      if (!existingActivity && !activityError) {
        try {
          await supabase.from("user_activity").insert({
            user_id: user.id,
            activity_type: "quiz_completed",
            metadata: { quiz_type: "track_finder", archetype: archetypeId },
          });
        } catch (insertError) {
          console.warn(
            "User activity already logged or insert failed:",
            insertError,
          );
        }
      }

      localStorage.removeItem("quizAnswers");
    } catch (error) {
      console.error("Error saving quiz data to database:", error);
      // Don't throw - let the results page load even if save fails
    }
  };

  const TOTAL_SLIDES = 5;

  const nextSlide = () => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleDashboardClick = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      setShowSignupModal(true);
    }
  };

  const handleCommunityClick = () => {
    if (user) {
      window.open("https://www.skool.com/build-aba", "_blank");
    } else {
      setShowSignupModal(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <SEO />
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#f8d481] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-gray-600">Loading your results...</p>
        </div>
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <SEO />
        <div className="max-w-md w-full bg-white rounded-lg shadow-md border border-gray-200 p-6 text-center">
          <div className="text-5xl mb-3">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Quiz Results Not Found
          </h1>
          <p className="text-sm text-gray-600 mb-5">
            {error ||
              "We could not find this quiz result. It may have been deleted or the link is incorrect."}
          </p>
          <button
            onClick={() => navigate("/quiz/start")}
            className="bg-[#f8d481] hover:bg-[#f0c860] text-gray-900 text-sm font-semibold py-2.5 px-6 rounded-lg transition"
          >
            Take the Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      {/* Sticky Header with Logo and Progress */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between mb-3">
            <img
              src="/assets/build-aba-logo.png"
              alt="Build ABA"
              className="h-7 md:h-8"
            />
            <div className="hidden md:block">
              <ShareButtons
                shareUrl={window.location.href}
                title="Check out my personalized BCBA practice roadmap from Build ABA!"
              />
            </div>
          </div>
          {/* Horizontal Progress Indicator */}
          <div className="flex items-center gap-2">
            {Array.from({ length: TOTAL_SLIDES }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 md:h-1.5 rounded-full transition-all flex-1 ${
                  index === currentSlide
                    ? "bg-[#f8d481]"
                    : index < currentSlide
                      ? "bg-gray-900"
                      : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-6 md:py-8">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
          {/* Slide Content */}
          <div className="p-6 md:p-8 min-h-[350px] md:min-h-[400px]">
            {currentSlide === 0 && (
              <Slide1PracticeModels practiceModels={practiceModels} />
            )}
            {currentSlide === 1 && (
              <Slide2Objections practiceModels={practiceModels} />
            )}
            {currentSlide === 2 && <Slide3Timeline />}
            {currentSlide === 3 && <Slide4Community />}
            {currentSlide === 4 && (
              <Slide5NextSteps
                handleDashboardClick={handleDashboardClick}
                user={user}
              />
            )}
          </div>

          {/* Persistent Conversion CTA - appears on every slide */}
          {currentSlide < TOTAL_SLIDES - 1 && (
            <div className="border-t border-gray-200 p-6 md:p-8 bg-gradient-to-br from-yellow-50 to-white">
              <div className="text-center mb-4">
                <Rocket className="w-7 h-7 md:w-8 md:h-8 text-[#f8d481] mx-auto mb-3" />
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  Ready to Launch Your Practice Faster?
                </h3>
                <p className="text-sm text-gray-600 max-w-2xl mx-auto">
                  Skip months of trial-and-error. Build ABA Premium gives you
                  everything you need to launch ethically and profitably—without
                  the costly compliance mistakes that derail most BCBAs.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <button
                  onClick={() => navigate("/pricing")}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#f8d481] hover:bg-[#f5c961] active:bg-[#f5c961] text-gray-900 font-semibold rounded-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                >
                  Upgrade to Premium
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDashboardClick}
                  className="text-sm text-gray-600 hover:text-gray-900 font-medium transition py-2"
                >
                  Start with free tools →
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="flex items-center gap-1.5 px-5 py-3 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 active:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden xs:inline">Back</span>
              </button>

              <div className="text-sm text-gray-600 font-medium">
                {currentSlide + 1} / {TOTAL_SLIDES}
              </div>

              <button
                onClick={nextSlide}
                disabled={currentSlide === TOTAL_SLIDES - 1}
                className="flex items-center gap-1.5 px-5 py-3 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 active:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <span className="hidden xs:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>This report was generated on {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        featureName="access your complete roadmap"
      />
    </div>
  );
}

// Helper function for target date
function getTargetDate() {
  const date = new Date();
  date.setMonth(date.getMonth() + 3);
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

// Slide 1: Your Practice Model Match
function Slide1PracticeModels({ practiceModels }) {
  if (!practiceModels || practiceModels.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">📋</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Practice Model Recommendations Unavailable
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Retake the quiz to get personalized practice model recommendations.
        </p>
      </div>
    );
  }

  const topModel = practiceModels[0];

  // Define advantages and limitations by practice model
  const modelInsights = {
    "Parent Coaching": {
      advantage:
        "You can start taking clients immediately without credentialing delays. Parents pay out-of-pocket, so you get paid faster and avoid insurance headaches.",
      limitation:
        "Finding clients who can afford $100-150/hour out-of-pocket requires targeted marketing to higher-income families.",
    },
    "Direct Therapy": {
      advantage:
        "Highest market demand with steady client pipeline. Insurance reimbursement provides predictable revenue once credentialed.",
      limitation:
        "Credentialing takes 3-6 months and requires significant administrative setup for billing and compliance.",
    },
    "School Consultation": {
      advantage:
        "School contracts provide stable, predictable income with built-in client pipeline and professional credibility.",
      limitation:
        "Contract cycles are slow (6-12 months to secure), and you'll navigate school bureaucracy and IEP processes.",
    },
    Supervision: {
      advantage:
        "Leverage your BCBA credential for high hourly rates ($75-125/hr) with flexible scheduling and remote options.",
      limitation:
        "Limited client pool (RBTs seeking supervision) and income caps since you can only supervise 10-15 people simultaneously.",
    },
    "OBM Consulting": {
      advantage:
        "Premium pricing ($150-300/hr) with corporate clients who have larger budgets and value business outcomes.",
      limitation:
        "Requires proven business consulting skills beyond clinical ABA. Sales cycles are longer with corporate decision-making.",
    },
    "Assessment Services": {
      advantage:
        "High-value deliverables ($1,500-3,500 per assessment) with clear scope and timeline. No ongoing therapy commitment.",
      limitation:
        "Income is project-based rather than recurring. You'll need a steady referral pipeline to maintain consistent revenue.",
    },
  };

  const insights = modelInsights[topModel.name] || {
    advantage:
      "This model aligns well with your goals, resources, and constraints based on your quiz responses.",
    limitation:
      "Every practice model has trade-offs. Review your dashboard for detailed guidance on navigating challenges.",
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Your Practice Model Match
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Based on your quiz responses, here's your best-fit practice model:
      </p>

      {/* Top Model Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[#f8d481] rounded-full flex items-center justify-center text-xl font-bold text-gray-900">
            #{1}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">{topModel.name}</h3>
            <StrategicFitBadge percentage={topModel.percentage} />
          </div>
        </div>

        {/* Advantage */}
        <div className="mb-4">
          <div className="flex items-start gap-2 mb-2">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <h4 className="text-sm font-bold text-gray-900">
              Your biggest advantage:
            </h4>
          </div>
          <p className="text-sm text-gray-700 pl-7">{insights.advantage}</p>
        </div>

        {/* Limitation */}
        <div>
          <div className="flex items-start gap-2 mb-2">
            <XCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <h4 className="text-sm font-bold text-gray-900">
              Your primary limitation:
            </h4>
          </div>
          <p className="text-sm text-gray-700 pl-7">{insights.limitation}</p>
        </div>
      </div>

      {/* Other Top Models */}
      <div className="space-y-3">
        {practiceModels.slice(1, 3).map((model, index) => (
          <div
            key={model.code}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold text-gray-700">
                #{index + 2}
              </div>
              <div className="flex-1">
                <h4 className="text-base font-semibold text-gray-900">
                  {model.name}
                </h4>
                <p className="text-xs text-gray-600">
                  {model.percentage}% match •{" "}
                  {model.justification?.substring(0, 60)}...
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Slide 2: What You Need to Launch
function Slide2Objections({ practiceModels }) {
  const topModel = practiceModels?.[0];

  // Define next move and benefits by practice model
  const launchGuidance = {
    "Parent Coaching": {
      nextMove:
        "Create your signature parent training offer and set up a simple booking system",
      benefits: [
        "No insurance credentialing means you can start taking clients this month",
        "Parents value convenience and expertise - your BCBA credential is your biggest selling point",
        "Small group coaching (3-5 families) lets you earn $300-500/hour while helping more people",
        "Remote delivery means no overhead costs for office space",
      ],
    },
    "Direct Therapy": {
      nextMove:
        "Begin insurance credentialing while building your HIPAA-compliant documentation system",
      benefits: [
        "Insurance panels provide steady client referrals once you're credentialed",
        "Predictable reimbursement rates (typically $60-85/hour) create reliable cash flow",
        "High market demand means you can build a full caseload within 6 months",
        "Established workflows make it easier to hire and scale with RBTs",
      ],
    },
    "School Consultation": {
      nextMove:
        "Reach out to 10 local school districts with your IEP consultation package",
      benefits: [
        "Schools have budget allocated for these services - you're not creating demand",
        "Contract terms provide income stability (typically $5K-15K per school per year)",
        "Work schedule aligns with school calendar, giving you predictable time off",
        "One contract can lead to district-wide expansion opportunities",
      ],
    },
    Supervision: {
      nextMove:
        "Set up your supervision tracking system and create your onboarding packet for supervisees",
      benefits: [
        "Flexible scheduling lets you supervise around your existing clinical work",
        "Remote supervision options mean you can work with supervisees anywhere in your state",
        "Predictable income since supervisees need consistent monthly hours",
        "Low overhead - all you need is video conferencing and documentation tools",
      ],
    },
    "OBM Consulting": {
      nextMove:
        "Develop your signature OBM assessment package and identify 5 target organizations",
      benefits: [
        "Premium pricing reflects business value, not just hourly clinical work",
        "Corporate clients have larger budgets and value measurable ROI",
        "Project-based work often leads to ongoing retainer relationships",
        "Your ABA background gives you unique insights other business consultants lack",
      ],
    },
    "Assessment Services": {
      nextMove:
        "Create your standardized assessment package and build relationships with 3-5 referral sources",
      benefits: [
        "High-value deliverables ($1,500-3,500 per assessment) mean fewer clients needed",
        "Clear scope and timeline make it easy to manage around other commitments",
        "Referral sources (pediatricians, schools, therapists) actively seek qualified assessors",
        "Assessment reports demonstrate your expertise and often lead to ongoing therapy contracts",
      ],
    },
  };

  const guidance = topModel
    ? launchGuidance[topModel.name] || {
        nextMove:
          "Set up your compliance framework and create your first service offering",
        benefits: [
          "Focus on your strengths and existing clinical expertise",
          "Start small with 1-2 clients to test your systems",
          "Build sustainable processes before scaling",
          "Your BCBA credential opens doors - leverage it strategically",
        ],
      }
    : {
        nextMove:
          "Set up your compliance framework and create your first service offering",
        benefits: [
          "Focus on your strengths and existing clinical expertise",
          "Start small with 1-2 clients to test your systems",
          "Build sustainable processes before scaling",
          "Your BCBA credential opens doors - leverage it strategically",
        ],
      };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        What You Need to Launch
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Based on your {topModel?.name || "practice model"}, here's your most
        effective next step:
      </p>

      {/* Your Next Move */}
      <div className="bg-[#fffbf0] border border-[#f8d481] rounded-lg p-5 mb-6">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-8 h-8 bg-[#f8d481] rounded-full flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-gray-900" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-1">
              Your next move:
            </h3>
            <p className="text-sm text-gray-800">{guidance.nextMove}</p>
          </div>
        </div>
      </div>

      {/* Why This Works */}
      <div className="bg-white border border-gray-200 rounded-lg p-5">
        <h3 className="text-sm font-bold text-gray-900 mb-4">
          Why this works for you:
        </h3>
        <div className="space-y-3">
          {guidance.benefits.map((benefit, idx) => (
            <div key={idx} className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Slide 3: How Premium Accelerates Your Success
function Slide3Timeline() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Want to Skip the Line?
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Premium gives you the shortcuts, systems, and support that take BCBAs
        from stuck to launched in weeks, not months.
      </p>

      {/* What You'll Get */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 mb-5">
        <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-green-600" />
          What you'll get:
        </h3>
        <div className="space-y-3">
          <div className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                State-specific compliance guides
              </p>
              <p className="text-xs text-gray-600">
                Step-by-step checklists for your exact state requirements
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Ready-to-use templates
              </p>
              <p className="text-xs text-gray-600">
                Client agreements, consent forms, and documentation systems
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                AI Practice Assistant
              </p>
              <p className="text-xs text-gray-600">
                Get instant answers to your compliance and business questions
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Audit Defense Toolkit
              </p>
              <p className="text-xs text-gray-600">
                Documentation frameworks that protect you from compliance issues
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What You'll Avoid */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 mb-5">
        <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          <XCircle className="w-5 h-5 text-red-600" />
          What you'll avoid:
        </h3>
        <div className="space-y-3">
          <div className="flex gap-3">
            <div className="text-red-600 flex-shrink-0 mt-0.5">✗</div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                $5K-15K in compliance errors
              </p>
              <p className="text-xs text-gray-600">
                Fines from missing HIPAA requirements or improper documentation
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-red-600 flex-shrink-0 mt-0.5">✗</div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Months of trial-and-error
              </p>
              <p className="text-xs text-gray-600">
                Figuring out systems from scratch while juggling your clinical
                work
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-red-600 flex-shrink-0 mt-0.5">✗</div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Wasted setup time
              </p>
              <p className="text-xs text-gray-600">
                Researching requirements instead of seeing clients and earning
                revenue
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Transformation Promise */}
      <div className="bg-[#fffbf0] border-2 border-[#f8d481] rounded-lg p-5">
        <div className="flex items-start gap-3">
          <Zap className="w-6 h-6 text-[#f8d481] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-gray-900 mb-2">
              The transformation:
            </p>
            <p className="text-sm text-gray-700">
              Instead of spending 6+ months piecing together systems and
              second-guessing every decision, you get battle-tested frameworks
              that let you focus on serving clients and building your practice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Slide 4: Your 3-Month Timeline
function Slide4Community() {
  const months = [
    {
      month: "Month 1",
      title: "Foundation & Setup",
      milestones: [
        "Complete state registration and liability insurance",
        "Set up HIPAA-compliant documentation system",
        "Create initial service agreements and consent forms",
        "Identify 3-5 target client referral sources",
      ],
    },
    {
      month: "Month 2",
      title: "Client Acquisition",
      milestones: [
        "Secure first 2-3 private clients",
        "Establish baseline data collection protocols",
        "Set up billing and invoicing systems",
        "Build referral network with pediatricians and schools",
      ],
    },
    {
      month: "Month 3",
      title: "Launch & Scale",
      milestones: [
        "Reach $3K-$5K monthly revenue",
        "Implement quality assurance processes",
        "Create standardized onboarding workflow",
        "Make transition decision (part-time or full-time independent)",
      ],
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Your 3-Month Timeline
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        Here's what a realistic path to a cash-flowing practice looks like:
      </p>

      <div className="space-y-4 mb-5">
        {months.map((month, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-[#f8d481] rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                {idx + 1}
              </div>
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase">
                  {month.month}
                </h3>
                <h4 className="text-base font-bold text-gray-900">
                  {month.title}
                </h4>
              </div>
            </div>
            <div className="space-y-1.5">
              {month.milestones.map((milestone, mIdx) => (
                <div key={mIdx} className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{milestone}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#fffbf0] border border-[#f8d481] rounded-lg p-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Clock className="w-5 h-5 text-[#f8d481]" />
          <p className="text-sm font-bold text-gray-900">
            Start today, launch by {getTargetDate()}
          </p>
        </div>
        <p className="text-xs text-gray-600">
          If you start today, you could have a cash-flowing practice by{" "}
          {getTargetDate()}
        </p>
      </div>
    </div>
  );
}

// Slide 5: What To Do Next
function Slide5NextSteps({ handleDashboardClick, user }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">What To Do Next</h2>
      <p className="text-sm text-gray-600 mb-6">
        Your roadmap is ready. Here's how to take action:
      </p>

      {/* Primary CTA */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-5 hover:shadow-md transition-shadow">
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-[#f8d481] rounded-full mb-3">
            <TrendingUp className="w-6 h-6 text-gray-900" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {user ? "Access Your Premium Tools" : "Join Build ABA Premium"}
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            {user
              ? "Get instant access to compliance guides, templates, and the AI assistant built specifically for BCBA practice owners."
              : "Get instant access to everything you need to launch ethically and efficiently - compliance guides, templates, and AI-powered support."}
          </p>
        </div>
        <button
          onClick={() => navigate("/pricing")}
          className="w-full bg-[#f8d481] hover:bg-[#f0c860] text-gray-900 text-base font-bold py-3.5 px-6 rounded-lg transition-all hover:shadow-lg flex items-center justify-center gap-2"
        >
          {user ? "Upgrade to Premium" : "Join Build ABA Premium"}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Secondary CTA */}
      <div className="text-center mb-6">
        <button
          onClick={handleDashboardClick}
          className="text-sm text-gray-600 hover:text-gray-900 underline"
        >
          {user ? "Go to free dashboard" : "Start with free tools"}
        </button>
      </div>

      {/* Report Date */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
        <p className="text-xs text-gray-500">
          This report was generated on{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>
    </div>
  );
}
