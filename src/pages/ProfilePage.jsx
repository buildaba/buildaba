import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useQuizResponses, useSaveQuizData } from "../hooks/useUserData";
import {
  calculateStrategicTrackScores,
  mapProfileToStrategicAnswers,
} from "../utils/strategicScoring";
import { ChevronLeft, Save, Check } from "lucide-react";
import { SkeletonDashboard } from "../components/SkeletonLoader";
import SEO from "../components/SEO";

const hoursPerWeekOptions = [
  { text: "Less than 5 hours/week (side project)", value: "<5" },
  { text: "5-10 hours/week (serious side hustle)", value: "5-10" },
  { text: "10-20 hours/week (part-time focus)", value: "10-20" },
  { text: "20-30 hours/week (nearly full-time)", value: "20-30" },
  { text: "30+ hours/week (full-time commitment)", value: "30+" },
];

const budgetOptions = [
  { text: "Minimal ($0-$500) - bootstrap with what I have", value: "minimal" },
  { text: "Low ($500-$2,000) - willing to invest a bit", value: "low" },
  { text: "Moderate ($2,000-$5,000) - serious investment", value: "moderate" },
  {
    text: "Significant ($5,000-$15,000) - ready to invest properly",
    value: "significant",
  },
  { text: "High ($15,000+) - all-in commitment", value: "high" },
];

const incomeGoalOptions = [
  { text: "$1,000-$3,000/month extra income", value: "extra" },
  {
    text: "$3,000-$6,000/month supplement current income",
    value: "supplement",
  },
  { text: "$6,000-$10,000/month replace current salary", value: "replace" },
  { text: "$10,000-$20,000/month significant growth", value: "growth" },
  { text: "$20,000+/month build substantial business", value: "substantial" },
];

const experienceLevelOptions = [
  { text: "New BCBA (0-2 years certified)", value: "new" },
  { text: "Experienced BCBA (3-5 years)", value: "experienced" },
  { text: "Senior BCBA (6-10 years)", value: "senior" },
  { text: "Veteran BCBA (10+ years)", value: "veteran" },
];

const constraintOptions = [
  { text: "Insurance billing and reimbursement", value: "insurance" },
  { text: "Heavy regulatory and compliance requirements", value: "compliance" },
  { text: "Managing employees or contractors", value: "employees" },
  { text: "Direct client work (prefer consulting)", value: "direct_clients" },
  { text: "Sales and marketing to find clients", value: "marketing" },
  { text: "Significant upfront investment", value: "investment" },
  { text: "Ongoing continuing education requirements", value: "education" },
];

const challengeOptions = [
  {
    text: "Don't know which business model to choose",
    value: "business_model",
  },
  { text: "Limited time due to full-time job", value: "limited_time" },
  {
    text: "Lack of business/entrepreneurial experience",
    value: "no_experience",
  },
  { text: "Uncertainty about market demand", value: "market_demand" },
  { text: "Fear of leaving stable employment", value: "fear_stability" },
  { text: "Don't know how to find first clients", value: "find_clients" },
  { text: "Worried about financial viability", value: "financial" },
];

const buyerPreferenceOptions = [
  {
    text: "Families (B2C) - work directly with parents of children needing services",
    value: "b2c",
  },
  {
    text: "Organizations (B2B) - schools, clinics, or companies hiring your expertise",
    value: "b2b",
  },
  {
    text: "Mixed - comfortable serving both families and organizations",
    value: "mixed",
  },
];

const deliveryStyleOptions = [
  {
    text: "Direct service delivery - hands-on therapy with clients",
    value: "direct",
  },
  {
    text: "Consulting and advising - guidance without direct clinical work",
    value: "consulting",
  },
  {
    text: "Flexible - comfortable with both delivery modes",
    value: "flexible",
  },
];

const hipaaComfortOptions = [
  {
    text: "Very comfortable - I understand HIPAA requirements",
    value: "very_comfortable",
  },
  {
    text: "Somewhat comfortable - willing to learn",
    value: "somewhat_comfortable",
  },
  { text: "Not comfortable - prefer to avoid", value: "not_comfortable" },
];

const speedToRevenueOptions = [
  { text: "ASAP (within 30 days) - need income immediately", value: "asap" },
  {
    text: "3 months - can wait a quarter to start earning",
    value: "ninety_days",
  },
  {
    text: "6+ months - building for long-term, not urgent",
    value: "six_months_plus",
  },
];

const credentialingWillingOptions = [
  {
    text: "Yes - willing to complete the 3-6 month credentialing process",
    value: "yes",
  },
  { text: "No - need to avoid insurance credentialing", value: "no" },
  {
    text: "Already credentialed - I have active insurance panels",
    value: "already_credentialed",
  },
  {
    text: "Unsure - need to learn more about what this involves",
    value: "unsure",
  },
];

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: responses, isLoading: loading } = useQuizResponses();
  const saveQuizMutation = useSaveQuizData();
  const [saved, setSaved] = useState(false);

  // Initialize state from query data
  const [state, setState] = useState(responses?.state || "");
  const [hoursPerWeek, setHoursPerWeek] = useState(
    responses?.hours_per_week || "",
  );
  const [budget, setBudget] = useState(responses?.budget || "");
  const [incomeGoal, setIncomeGoal] = useState(responses?.income_goal || "");
  const [experienceLevel, setExperienceLevel] = useState(
    responses?.experience_level || "",
  );
  const [constraints, setConstraints] = useState(responses?.constraints || []);
  const [challenges, setChallenges] = useState(responses?.challenges || []);
  const [buyerPreference, setBuyerPreference] = useState(
    responses?.buyer_preference || "",
  );
  const [deliveryStyle, setDeliveryStyle] = useState(
    responses?.delivery_style || "",
  );
  const [hipaaComfort, setHipaaComfort] = useState(
    responses?.hipaa_comfort || "",
  );
  const [speedToRevenue, setSpeedToRevenue] = useState(
    responses?.speed_to_revenue || "",
  );
  const [credentialingWilling, setCredentialingWilling] = useState(
    responses?.credentialing_willing || "",
  );

  // Update state when responses load
  useEffect(() => {
    if (responses) {
      setState(responses.state || "");
      setHoursPerWeek(responses.hours_per_week || "");
      setBudget(responses.budget || "");
      setIncomeGoal(responses.income_goal || "");
      setExperienceLevel(responses.experience_level || "");
      setConstraints(responses.constraints || []);
      setChallenges(responses.challenges || []);
      setBuyerPreference(responses.buyer_preference || "");
      setDeliveryStyle(responses.delivery_style || "");
      setHipaaComfort(responses.hipaa_comfort || "");
      setSpeedToRevenue(responses.speed_to_revenue || "");
      setCredentialingWilling(responses.credentialing_willing || "");
    }
  }, [responses]);

  // Redirect if not logged in
  if (!user) {
    navigate("/login");
    return null;
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaved(false);

    // Convert camelCase to snake_case for database
    const responsesForDb = {
      hoursPerWeek: hoursPerWeek,
      budget: budget,
      incomeGoal: incomeGoal,
      experienceLevel: experienceLevel,
      constraints: constraints,
      challenges: challenges,
      buyerPreference: buyerPreference,
      deliveryStyle: deliveryStyle,
      hipaaComfort: hipaaComfort,
      speedToRevenue: speedToRevenue,
      credentialingWilling: credentialingWilling,
    };

    // mapProfileToStrategicAnswers expects snake_case, so convert
    const profileForScoring = {
      state: state,
      hours_per_week: hoursPerWeek,
      budget: budget,
      income_goal: incomeGoal,
      experience_level: experienceLevel,
      constraints: constraints,
      challenges: challenges,
      buyer_preference: buyerPreference,
      delivery_style: deliveryStyle,
      hipaa_comfort: hipaaComfort,
      speed_to_revenue: speedToRevenue,
      credentialing_willing: credentialingWilling,
    };

    const quizAnswers = mapProfileToStrategicAnswers(profileForScoring);
    const trackScores = calculateStrategicTrackScores(quizAnswers);

    saveQuizMutation.mutate(
      {
        responses: responsesForDb,
        scores: {
          topTrack: trackScores.topTrack,
          secondTrack: trackScores.secondTrack,
          thirdTrack: trackScores.thirdTrack,
          allTracks: trackScores.allTracks,
        },
      },
      {
        onSuccess: () => {
          setSaved(true);
          setTimeout(() => setSaved(false), 3000);
        },
        onError: (error) => {
          console.error("Error saving profile:", error);
          alert("Error saving your preferences. Please try again.");
        },
      },
    );
  }

  const toggleArrayValue = (array, setter, value, max = 3) => {
    if (array.includes(value)) {
      setter(array.filter((v) => v !== value));
    } else {
      if (array.length < max) {
        setter([...array, value]);
      }
    }
  };

  if (loading) {
    return (
      <>
        <SEO />
        <SkeletonDashboard />
      </>
    );
  }

  return (
    <div>
      <SEO />
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Business Profile
        </h1>
        <p className="text-sm text-gray-600">
          Set your business profile to get personalized idea recommendations.
        </p>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
          <Check className="w-5 h-5" />
          <span className="font-medium">Your preferences have been saved!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Time & Resources */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">
            Business Preferences
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Your budget, time commitment, and constraints that match your
            situation.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hours per week you can commit
              </label>
              <select
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                required
              >
                <option value="">Select hours per week</option>
                {hoursPerWeekOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Starting budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                required
              >
                <option value="">Select your budget</option>
                {budgetOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Goals */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">
            Business Goals
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            What do you want to achieve with your business? (e.g., financial
            freedom, solve a problem, build a legacy).
          </p>
          <select
            value={incomeGoal}
            onChange={(e) => setIncomeGoal(e.target.value)}
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
            required
          >
            <option value="">Select your income goal</option>
            {incomeGoalOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.text}
              </option>
            ))}
          </select>
        </div>

        {/* Experience */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">
            Industry Interests
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Select the industries and markets you're most interested in
            watching.
          </p>
          <select
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
            required
          >
            <option value="">Select your experience level</option>
            {experienceLevelOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.text}
              </option>
            ))}
          </select>
        </div>

        {/* Constraints */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">
            Business Constraints
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            What business elements do NOT work for you? (Select up to 3)
          </p>
          <div className="space-y-2">
            {constraintOptions.map((option) => (
              <label
                key={option.value}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                  constraints.includes(option.value)
                    ? "bg-accent/10 border-accent"
                    : "bg-white border-gray-200 hover:border-gray-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={constraints.includes(option.value)}
                  onChange={() =>
                    toggleArrayValue(
                      constraints,
                      setConstraints,
                      option.value,
                      3,
                    )
                  }
                  className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                />
                <span className="text-gray-700">{option.text}</span>
              </label>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Selected: {constraints.length}/3
          </p>
        </div>

        {/* Challenges */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">
            Top Challenges
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            What are your top challenges? (Select up to 3)
          </p>
          <div className="space-y-2">
            {challengeOptions.map((option) => (
              <label
                key={option.value}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                  challenges.includes(option.value)
                    ? "bg-accent/10 border-accent"
                    : "bg-white border-gray-200 hover:border-gray-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={challenges.includes(option.value)}
                  onChange={() =>
                    toggleArrayValue(challenges, setChallenges, option.value, 3)
                  }
                  className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                />
                <span className="text-gray-700">{option.text}</span>
              </label>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Selected: {challenges.length}/3
          </p>
        </div>

        {/* Strategic Preferences */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">
            Strategic Preferences
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            These preferences help us recommend the best practice model for your
            situation.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Who do you prefer to work with?
              </label>
              <select
                value={buyerPreference}
                onChange={(e) => setBuyerPreference(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select your buyer preference</option>
                {buyerPreferenceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What type of work do you prefer?
              </label>
              <select
                value={deliveryStyle}
                onChange={(e) => setDeliveryStyle(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select your delivery style</option>
                {deliveryStyleOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comfort with HIPAA compliance?
              </label>
              <select
                value={hipaaComfort}
                onChange={(e) => setHipaaComfort(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select your HIPAA comfort level</option>
                {hipaaComfortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                How soon do you need revenue?
              </label>
              <select
                value={speedToRevenue}
                onChange={(e) => setSpeedToRevenue(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select your revenue timeline</option>
                {speedToRevenueOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Are you willing to complete insurance credentialing (3-6 month
                process)?
              </label>
              <select
                value={credentialingWilling}
                onChange={(e) => setCredentialingWilling(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select your credentialing willingness</option>
                {credentialingWillingOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-between pt-4">
          <Link
            to="/dashboard"
            className="px-6 py-3 text-sm text-gray-700 hover:text-gray-900 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saveQuizMutation.isPending}
            className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saveQuizMutation.isPending ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
