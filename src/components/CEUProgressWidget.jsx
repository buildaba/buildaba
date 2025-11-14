import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getCurrentCycle, getCEUEntries, calculateCEUProgress, getDaysUntilRenewal } from '../lib/db/ceu'
import { AlertCircle, CheckCircle, Clock } from 'lucide-react'

export default function CEUProgressWidget() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [cycle, setCycle] = useState(null)
  const [progress, setProgress] = useState(null)
  const [daysUntilRenewal, setDaysUntilRenewal] = useState(null)

  useEffect(() => {
    if (user) {
      loadCEUData()
    }
  }, [user])

  async function loadCEUData() {
    try {
      setLoading(true)
      const currentCycle = await getCurrentCycle(user.id)
      
      if (!currentCycle) {
        setLoading(false)
        return
      }

      setCycle(currentCycle)
      
      const entries = await getCEUEntries(currentCycle.id)
      const calculatedProgress = calculateCEUProgress(entries, currentCycle)
      setProgress(calculatedProgress)
      
      const days = getDaysUntilRenewal(currentCycle.end_date)
      setDaysUntilRenewal(days)
      
    } catch (error) {
      console.error('Error loading CEU data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-5 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    )
  }

  // If no cycle exists, show setup prompt
  if (!cycle) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#f8d481] flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-gray-900" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              CEU Tracker
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Track your continuing education hours and stay BACB compliant.
            </p>
            <Link
              to="/ceu-tracker"
              className="inline-block px-4 py-2 bg-[#f8d481] text-gray-900 font-medium text-sm rounded-lg hover:bg-[#f5c961] transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Calculate urgency status
  const isUrgent = daysUntilRenewal !== null && daysUntilRenewal < 90
  const isComplete = progress?.is_complete
  const hasGaps = progress?.missing_categories?.length > 0

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">CEU Progress</h3>
        <Link
          to="/ceu-tracker"
          className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
        >
          View All →
        </Link>
      </div>

      {/* Overall Progress Bar */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm font-semibold text-gray-900">
            {progress?.total_hours?.toFixed(1) || 0}/{progress?.required?.total || 32} hours
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-[#f8d481] transition-all duration-300 rounded-full"
            style={{ width: `${Math.min(progress?.total_progress || 0, 100)}%` }}
          />
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-3 mb-5">
        {/* Ethics */}
        <CategoryProgress
          label="Ethics"
          current={progress?.ethics_hours || 0}
          required={progress?.required?.ethics || 4}
          percentage={progress?.ethics_progress || 0}
          color="purple"
        />

        {/* Supervision */}
        <CategoryProgress
          label="Supervision"
          current={progress?.supervision_hours || 0}
          required={progress?.required?.supervision || 3}
          percentage={progress?.supervision_progress || 0}
          color="blue"
        />

        {/* Cultural Responsiveness */}
        <CategoryProgress
          label="Cultural Resp."
          current={progress?.cultural_responsiveness_hours || 0}
          required={progress?.required?.cultural_responsiveness || 2}
          percentage={progress?.cultural_responsiveness_progress || 0}
          color="green"
        />
      </div>

      {/* Renewal Countdown */}
      <div className={`flex items-center gap-2 p-3 rounded-lg ${
        isUrgent ? 'bg-red-50' : 'bg-gray-50'
      }`}>
        {isComplete ? (
          <>
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                Requirements met!
              </p>
              <p className="text-xs text-gray-600">
                {daysUntilRenewal !== null && daysUntilRenewal > 0 
                  ? `${daysUntilRenewal} days until renewal`
                  : 'Renewal window open'}
              </p>
            </div>
          </>
        ) : (
          <>
            <AlertCircle className={`w-5 h-5 flex-shrink-0 ${
              isUrgent ? 'text-red-600' : 'text-gray-600'
            }`} />
            <div className="flex-1">
              <p className={`text-sm font-medium ${
                isUrgent ? 'text-red-900' : 'text-gray-900'
              }`}>
                {daysUntilRenewal !== null && daysUntilRenewal > 0
                  ? `${daysUntilRenewal} days until renewal`
                  : 'Renewal deadline passed'}
              </p>
              {hasGaps && (
                <p className="text-xs text-gray-600">
                  {progress.missing_categories.length} {progress.missing_categories.length === 1 ? 'category' : 'categories'} incomplete
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function CategoryProgress({ label, current, required, percentage, color }) {
  const colorClasses = {
    purple: 'bg-purple-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500'
  }

  const isComplete = current >= required

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-600">{label}</span>
          <span className={`text-xs font-medium ${
            isComplete ? 'text-green-600' : 'text-gray-700'
          }`}>
            {current.toFixed(1)}/{required}
            {isComplete && ' ✓'}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
          <div
            className={`h-full ${colorClasses[color]} transition-all duration-300 rounded-full`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>
    </div>
  )
}
