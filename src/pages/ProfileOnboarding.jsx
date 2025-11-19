import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import SEO from "../components/SEO";

export default function ProfileOnboarding() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    bcbaCertNumber: "",
    employmentStatus: "",
    yearsInAba: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("You must be logged in to complete your profile");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          bcba_cert_number: formData.bcbaCertNumber,
          employment_status: formData.employmentStatus,
          years_in_aba: parseInt(formData.yearsInAba),
        })
        .eq("id", user.id);

      if (profileError) throw profileError;

      // Check for stored intent (where user wanted to go before signup)
      const { intentManager } = await import("../contexts/AuthContext");
      const intent = intentManager.getIntent();
      intentManager.clearIntent();

      if (intent === "quiz_results") {
        // User came from quiz - redirect to results
        navigate("/quiz/results", { replace: true });
      } else {
        // Regular signup - go to dashboard
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      setError(err.message || "Failed to save profile");
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <SEO />
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <SEO />
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Authentication Required
            </h2>
            <p className="text-gray-600 mb-6">
              Please sign in to complete your profile
            </p>
            <button
              onClick={() => navigate("/quiz")}
              className="w-full bg-accent text-gray-900 font-semibold py-3 rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md"
            >
              Go to Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <SEO />
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-lg border border-gray-200 shadow-md p-8">
          <div className="mb-6 text-center">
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Complete Your Profile
            </h1>
            <p className="text-gray-600 text-sm">
              Just a few quick details to personalize your experience
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="bcbaCertNumber"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                BCBA Certification Number
              </label>
              <input
                type="text"
                id="bcbaCertNumber"
                value={formData.bcbaCertNumber}
                onChange={(e) =>
                  setFormData({ ...formData, bcbaCertNumber: e.target.value })
                }
                required
                placeholder="e.g., 1-23-12345"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>

            <div>
              <label
                htmlFor="employmentStatus"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Current Employment Status
              </label>
              <select
                id="employmentStatus"
                value={formData.employmentStatus}
                onChange={(e) =>
                  setFormData({ ...formData, employmentStatus: e.target.value })
                }
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select status</option>
                <option value="employed">
                  Employed (Full-Time or Part-Time)
                </option>
                <option value="independent">Independent Practice</option>
                <option value="transitioning">
                  Transitioning to Independent Practice
                </option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="yearsInAba"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Years of Experience in ABA
              </label>
              <select
                id="yearsInAba"
                value={formData.yearsInAba}
                onChange={(e) =>
                  setFormData({ ...formData, yearsInAba: e.target.value })
                }
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                <option value="">Select years</option>
                <option value="1">Less than 1 year</option>
                <option value="2">1-2 years</option>
                <option value="3">3-5 years</option>
                <option value="6">6-10 years</option>
                <option value="11">More than 10 years</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-gray-900 font-semibold py-3 rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? "Saving..." : "Complete Setup"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          This helps us provide better track recommendations
        </p>
      </div>
    </div>
  );
}
