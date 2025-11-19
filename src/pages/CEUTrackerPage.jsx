import { useState, useMemo, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../components/Toast";
import {
  useCurrentCycle,
  useCEUEntries,
  useCreateCycle,
  useCreateCEUEntry,
  useUpdateCEUEntry,
  useDeleteCEUEntry,
} from "../hooks/useUserData";
import {
  calculateCEUProgress,
  getDaysUntilRenewal,
  exportCEUToCSV,
  downloadCSV,
  CEU_CATEGORIES,
} from "../lib/db/ceu";
import {
  Plus,
  Download,
  Edit2,
  Trash2,
  AlertCircle,
  CheckCircle,
  Calendar,
  Clock,
  Lock,
  Upload,
} from "lucide-react";
import UpgradeModal from "../components/UpgradeModal";
import { SkeletonDashboard } from "../components/SkeletonLoader";
import SEO from "../components/SEO";

export default function CEUTrackerPage() {
  const { user, userTier } = useAuth();
  const toast = useToast();
  const { data: cycle, isLoading: cycleLoading } = useCurrentCycle();
  const { data: entries = [], isLoading: entriesLoading } = useCEUEntries(
    cycle?.id,
  );
  const deleteCEUMutation = useDeleteCEUEntry();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);

  const loading = cycleLoading || (cycle && entriesLoading);

  const progress = useMemo(() => {
    if (!cycle || !entries) return null;
    return calculateCEUProgress(entries, cycle);
  }, [cycle, entries]);

  // Show setup modal if no cycle exists after loading
  useEffect(() => {
    if (!cycleLoading && !cycle && user) {
      setShowSetupModal(true);
    }
  }, [cycleLoading, cycle, user]);

  function handleExportCSV() {
    const csvContent = exportCEUToCSV(entries, cycle);
    downloadCSV(
      csvContent,
      `ceu_entries_${new Date().toISOString().split("T")[0]}.csv`,
    );
  }

  function handleEditEntry(entry) {
    setEditingEntry(entry);
    setShowEditModal(true);
  }

  async function handleDeleteEntry(entryId) {
    if (!confirm("Are you sure you want to delete this CEU entry?")) return;

    deleteCEUMutation.mutate(
      { entryId, cycleId: cycle.id },
      {
        onSuccess: () => {
          toast.success("CEU entry deleted successfully");
        },
        onError: (error) => {
          console.error("Error deleting entry:", error);
          toast.error("Failed to delete entry. Please try again.");
        },
      },
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SEO />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <SkeletonDashboard />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SEO />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white border border-gray-200 rounded-lg p-8 md:p-12 text-center">
            <div className="w-16 h-16 rounded-lg bg-purple-100 flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              CEU Tracker & Audit Defense
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Track your 32 CEU requirement across your 2-year BACB
              certification cycle. Free for all BCBAs: unlimited entry tracking,
              automatic category classification, progress dashboard, and CSV
              export.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8 text-left max-w-xl mx-auto">
              <h3 className="font-semibold text-gray-900 mb-3">
                Free Features:
              </h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  Unlimited CEU entry tracking across all 4 BACB categories
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  Automatic progress calculation (ethics, supervision, cultural
                  responsiveness, general)
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  Visual progress dashboard with renewal countdown
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  CSV export for your records
                </li>
              </ul>

              <h3 className="font-semibold text-gray-900 mb-3">
                Premium Features ($87/month):
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  Certificate vault with 7-year audit-ready archive
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  One-click audit packet generator
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  Multi-credential tracking (BCBA + state licenses)
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#f8d481]">✓</span>
                  Email deadline reminders
                </li>
              </ul>
            </div>

            <a
              href="/join"
              className="inline-block px-8 py-3 bg-[#f8d481] text-gray-900 font-semibold rounded-lg hover:bg-[#f5c961] transition"
            >
              Sign Up Free to Get Started
            </a>
            <p className="text-sm text-gray-600 mt-4">
              Already have an account?{" "}
              <a
                href="/join"
                className="text-gray-900 font-medium hover:underline"
              >
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const daysUntilRenewal = cycle ? getDaysUntilRenewal(cycle.end_date) : null;
  const isUrgent = daysUntilRenewal !== null && daysUntilRenewal < 90;
  const isComplete = progress?.is_complete;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                CEU Tracker
              </h1>
              {cycle && (
                <p className="text-sm md:text-base text-gray-600">
                  {cycle.credential_name} • Cycle ends{" "}
                  {new Date(cycle.end_date).toLocaleDateString()}
                </p>
              )}
            </div>
            {cycle && (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleExportCSV}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Export CSV</span>
                  <span className="sm:hidden">Export</span>
                </button>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center justify-center gap-2 px-5 py-3 bg-[#f8d481] text-gray-900 font-medium rounded-lg hover:bg-[#f5c961] active:bg-[#f5c961] transition text-sm"
                >
                  <Plus className="w-5 h-5" />
                  <span className="hidden sm:inline">Add CEU</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-6 md:py-8">
        {cycle ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* CEU Entries Table */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">
                    CEU Entries ({entries.length})
                  </h2>
                </div>

                {entries.length === 0 ? (
                  <div className="p-8 md:p-12 text-center">
                    <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      No CEUs tracked yet
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 mb-6">
                      Add your first CEU entry to start tracking your progress
                      toward recertification.
                    </p>
                    <button
                      onClick={() => setShowAddModal(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#f8d481] text-gray-900 font-medium rounded-lg hover:bg-[#f5c961] active:bg-[#f5c961] transition"
                    >
                      <Plus className="w-5 h-5" />
                      Add Your First CEU
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Mobile Card View */}
                    <div className="md:hidden divide-y divide-gray-200">
                      {entries.map((entry) => (
                        <div key={entry.id} className="p-4 hover:bg-gray-50">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-sm font-medium text-gray-900 mb-1">
                                {entry.course_name}
                              </h3>
                              {entry.instructor_name && (
                                <p className="text-xs text-gray-500 mb-1">
                                  {entry.instructor_name}
                                </p>
                              )}
                              <p className="text-xs text-gray-600">
                                {entry.provider_name}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 ml-3">
                              <button
                                onClick={() => handleEditEntry(entry)}
                                className="p-3 text-gray-600 hover:text-gray-900 active:bg-gray-100 rounded-lg"
                              >
                                <Edit2 className="w-5 h-5" />
                              </button>
                              <button
                                onClick={() => handleDeleteEntry(entry.id)}
                                className="p-3 text-red-600 hover:text-red-900 active:bg-red-50 rounded-lg"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 flex-wrap">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3.5 h-3.5 text-gray-400" />
                              <span className="text-xs text-gray-600">
                                {new Date(
                                  entry.date_completed,
                                ).toLocaleDateString()}
                              </span>
                            </div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                              {entry.hours}h
                            </span>
                            <CategoryBadge category={entry.category} />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Course
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Provider
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Hours
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Category
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {entries.map((entry) => (
                            <tr key={entry.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {entry.course_name}
                                </div>
                                {entry.instructor_name && (
                                  <div className="text-xs text-gray-500">
                                    {entry.instructor_name}
                                  </div>
                                )}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-600">
                                {entry.provider_name}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-600">
                                {new Date(
                                  entry.date_completed,
                                ).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                  {entry.hours}h
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <CategoryBadge category={entry.category} />
                              </td>
                              <td className="px-6 py-4 text-right text-sm font-medium">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => handleEditEntry(entry)}
                                    className="text-gray-600 hover:text-gray-900"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteEntry(entry.id)}
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Progress Summary */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Progress Summary
                </h3>

                {/* Overall */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      Overall
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {progress?.total_hours?.toFixed(1) || 0}/
                      {progress?.required?.total || 32}h
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="h-full bg-[#f8d481] rounded-full transition-all"
                      style={{
                        width: `${Math.min(progress?.total_progress || 0, 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Category Breakdown */}
                <div className="space-y-4">
                  {Object.values(CEU_CATEGORIES).map((cat) => {
                    const key = cat.id;
                    const current = progress?.[`${key}_hours`] || 0;
                    const required = progress?.required?.[key] || 0;
                    const percentage = progress?.[`${key}_progress`] || 0;
                    const isComplete = current >= required;

                    return (
                      <div key={key}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">
                            {cat.label}
                          </span>
                          <span
                            className={`text-sm font-medium ${
                              isComplete ? "text-green-600" : "text-gray-700"
                            }`}
                          >
                            {current.toFixed(1)}/{required}h{isComplete && " ✓"}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-full ${
                              cat.id === "ethics"
                                ? "bg-purple-500"
                                : cat.id === "supervision"
                                  ? "bg-blue-500"
                                  : cat.id === "cultural_responsiveness"
                                    ? "bg-green-500"
                                    : "bg-gray-500"
                            } rounded-full transition-all`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Renewal Status */}
              <div
                className={`border rounded-lg p-6 ${
                  isComplete
                    ? "bg-green-50 border-green-200"
                    : isUrgent
                      ? "bg-red-50 border-red-200"
                      : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  {isComplete ? (
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle
                      className={`w-6 h-6 flex-shrink-0 mt-0.5 ${
                        isUrgent ? "text-red-600" : "text-gray-600"
                      }`}
                    />
                  )}
                  <div>
                    <h3
                      className={`font-semibold mb-1 ${
                        isComplete
                          ? "text-green-900"
                          : isUrgent
                            ? "text-red-900"
                            : "text-gray-900"
                      }`}
                    >
                      {isComplete
                        ? "Requirements Met!"
                        : isUrgent
                          ? "Renewal Approaching"
                          : "In Progress"}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {daysUntilRenewal !== null && daysUntilRenewal > 0
                        ? `${daysUntilRenewal} days until renewal deadline`
                        : "Renewal window is open"}
                    </p>
                    {progress?.missing_categories?.length > 0 && (
                      <ul className="mt-3 space-y-1">
                        {progress.missing_categories.map((cat) => (
                          <li key={cat} className="text-xs text-gray-600">
                            • Missing {CEU_CATEGORIES[cat]?.label || cat} hours
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              {/* Premium Features Teaser (for free users) */}
              {userTier !== "paid" && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <Lock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Premium Features
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Upgrade to access audit-ready features
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-4">
                    <li className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-[#f8d481]">✓</span>
                      Certificate vault with 7-year archive
                    </li>
                    <li className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-[#f8d481]">✓</span>
                      One-click audit packet generator
                    </li>
                    <li className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-[#f8d481]">✓</span>
                      Email deadline reminders
                    </li>
                    <li className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-[#f8d481]">✓</span>
                      Multi-credential tracking
                    </li>
                  </ul>
                  <button
                    onClick={() => setShowUpgradeModal(true)}
                    className="w-full px-4 py-2 bg-[#f8d481] text-gray-900 font-medium rounded-lg hover:bg-[#f5c961] transition"
                  >
                    Upgrade to Premium
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Modals */}
      {showSetupModal && (
        <SetupCycleModal onClose={() => setShowSetupModal(false)} />
      )}

      {showAddModal && cycle && (
        <AddCEUModal
          cycleId={cycle.id}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {showEditModal && editingEntry && (
        <EditCEUModal
          entry={editingEntry}
          onClose={() => {
            setShowEditModal(false);
            setEditingEntry(null);
          }}
        />
      )}

      {showUpgradeModal && (
        <UpgradeModal onClose={() => setShowUpgradeModal(false)} />
      )}
    </div>
  );
}

// Category Badge Component
function CategoryBadge({ category }) {
  const colors = {
    ethics: "bg-purple-100 text-purple-800",
    supervision: "bg-blue-100 text-blue-800",
    cultural_responsiveness: "bg-green-100 text-green-800",
    general: "bg-gray-100 text-gray-800",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[category] || colors.general}`}
    >
      {CEU_CATEGORIES[category]?.label || category}
    </span>
  );
}

// Setup Cycle Modal Component
function SetupCycleModal({ onClose }) {
  const toast = useToast();
  const createCycleMutation = useCreateCycle();
  const [formData, setFormData] = useState({
    credential_type: "BACB_BCBA",
    credential_name: "BCBA Certification",
    start_date: "",
    end_date: "",
  });

  // Calculate end date automatically (2 years from start)
  useEffect(() => {
    if (formData.start_date) {
      const startDate = new Date(formData.start_date);
      const endDate = new Date(startDate);
      endDate.setFullYear(endDate.getFullYear() + 2);
      setFormData((prev) => ({
        ...prev,
        end_date: endDate.toISOString().split("T")[0],
      }));
    }
  }, [formData.start_date]);

  async function handleSubmit(e) {
    e.preventDefault();

    createCycleMutation.mutate(formData, {
      onSuccess: () => {
        toast.success("CEU cycle created successfully");
        onClose();
      },
      onError: (error) => {
        console.error("Error creating cycle:", error);
        toast.error("Failed to create cycle. Please try again.");
      },
    });
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Set Up CEU Tracking
        </h2>
        <p className="text-gray-600 mb-6">
          Let's start by setting up your current certification cycle.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Credential Type
            </label>
            <select
              value={formData.credential_type}
              onChange={(e) =>
                setFormData({ ...formData, credential_type: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
              required
            >
              <option value="BACB_BCBA">BACB BCBA</option>
              <option value="BACB_BCaBA">BACB BCaBA</option>
              <option value="state_license">State License</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cycle Start Date
            </label>
            <input
              type="date"
              value={formData.start_date}
              onChange={(e) =>
                setFormData({ ...formData, start_date: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cycle End Date
            </label>
            <input
              type="date"
              value={formData.end_date}
              onChange={(e) =>
                setFormData({ ...formData, end_date: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              BACB cycles are typically 2 years
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createCycleMutation.isPending}
              className="flex-1 px-4 py-2 bg-[#f8d481] text-gray-900 font-medium rounded-lg hover:bg-[#f5c961] transition disabled:opacity-50"
            >
              {createCycleMutation.isPending ? "Creating..." : "Start Tracking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Add CEU Modal Component
function AddCEUModal({ cycleId, onClose }) {
  const toast = useToast();
  const createCEUMutation = useCreateCEUEntry();
  const [formData, setFormData] = useState({
    course_name: "",
    provider_name: "",
    ace_provider_number: "",
    instructor_name: "",
    date_completed: new Date().toISOString().split("T")[0],
    hours: "",
    category: "general",
    learning_objectives: "",
    notes: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    createCEUMutation.mutate(
      { cycleId, entryData: formData },
      {
        onSuccess: () => {
          toast.success("CEU entry added successfully");
          onClose();
        },
        onError: (error) => {
          console.error("Error creating CEU entry:", error);
          toast.error("Failed to add CEU. Please try again.");
        },
      },
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6 my-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add CEU Entry</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Name *
              </label>
              <input
                type="text"
                value={formData.course_name}
                onChange={(e) =>
                  setFormData({ ...formData, course_name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                placeholder="e.g., Ethics in Applied Behavior Analysis"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Provider Name *
              </label>
              <input
                type="text"
                value={formData.provider_name}
                onChange={(e) =>
                  setFormData({ ...formData, provider_name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                placeholder="e.g., BACB"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ACE Provider # (Optional)
              </label>
              <input
                type="text"
                value={formData.ace_provider_number}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ace_provider_number: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                placeholder="e.g., OP-12-3456"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Instructor Name (Optional)
              </label>
              <input
                type="text"
                value={formData.instructor_name}
                onChange={(e) =>
                  setFormData({ ...formData, instructor_name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                placeholder="e.g., Dr. Smith"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date Completed *
              </label>
              <input
                type="date"
                value={formData.date_completed}
                onChange={(e) =>
                  setFormData({ ...formData, date_completed: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hours *
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={formData.hours}
                onChange={(e) =>
                  setFormData({ ...formData, hours: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                placeholder="e.g., 2.0"
                required
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                required
              >
                {Object.values(CEU_CATEGORIES).map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label} - {cat.description}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Learning Objectives (Optional)
              </label>
              <textarea
                value={formData.learning_objectives}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    learning_objectives: e.target.value,
                  })
                }
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                placeholder="What did you learn from this course?"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes (Optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                placeholder="Any additional notes or key takeaways"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createCEUMutation.isPending}
              className="flex-1 px-4 py-2 bg-[#f8d481] text-gray-900 font-medium rounded-lg hover:bg-[#f5c961] transition disabled:opacity-50"
            >
              {createCEUMutation.isPending ? "Adding..." : "Add CEU"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Edit CEU Modal Component
function EditCEUModal({ entry, onClose }) {
  const toast = useToast();
  const updateCEUMutation = useUpdateCEUEntry();
  const [formData, setFormData] = useState({
    course_name: entry.course_name,
    provider_name: entry.provider_name,
    ace_provider_number: entry.ace_provider_number || "",
    instructor_name: entry.instructor_name || "",
    date_completed: entry.date_completed,
    hours: entry.hours,
    category: entry.category,
    learning_objectives: entry.learning_objectives || "",
    notes: entry.notes || "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    updateCEUMutation.mutate(
      { entryId: entry.id, updates: formData },
      {
        onSuccess: () => {
          toast.success("CEU entry updated successfully");
          onClose();
        },
        onError: (error) => {
          console.error("Error updating CEU entry:", error);
          toast.error("Failed to update CEU. Please try again.");
        },
      },
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6 my-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Edit CEU Entry
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Name *
              </label>
              <input
                type="text"
                value={formData.course_name}
                onChange={(e) =>
                  setFormData({ ...formData, course_name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Provider Name *
              </label>
              <input
                type="text"
                value={formData.provider_name}
                onChange={(e) =>
                  setFormData({ ...formData, provider_name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ACE Provider #
              </label>
              <input
                type="text"
                value={formData.ace_provider_number}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ace_provider_number: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Instructor Name
              </label>
              <input
                type="text"
                value={formData.instructor_name}
                onChange={(e) =>
                  setFormData({ ...formData, instructor_name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date Completed *
              </label>
              <input
                type="date"
                value={formData.date_completed}
                onChange={(e) =>
                  setFormData({ ...formData, date_completed: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hours *
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={formData.hours}
                onChange={(e) =>
                  setFormData({ ...formData, hours: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                required
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
                required
              >
                {Object.values(CEU_CATEGORIES).map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label} - {cat.description}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Learning Objectives
              </label>
              <textarea
                value={formData.learning_objectives}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    learning_objectives: e.target.value,
                  })
                }
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#f8d481] focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updateCEUMutation.isPending}
              className="flex-1 px-4 py-2 bg-[#f8d481] text-gray-900 font-medium rounded-lg hover:bg-[#f5c961] transition disabled:opacity-50"
            >
              {updateCEUMutation.isPending ? "Updating..." : "Update CEU"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
