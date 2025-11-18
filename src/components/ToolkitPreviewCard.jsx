import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { ChevronRight } from 'lucide-react'
import { getPracticeSetupProfile, savePracticeSetupProfile } from '../lib/db/launchAssistant'
import { TOOLKIT_CATEGORIES } from '../data/practiceToolkitData'

export default function ToolkitPreviewCard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [setupProfile, setSetupProfile] = useState(null)

  useEffect(() => {
    loadUserProgress()
  }, [user?.id])

  async function loadUserProgress() {
    if (!user) {
      setLoading(false)
      setSetupProfile(null)
      return
    }

    setLoading(true)
    try {
      let profileData = await getPracticeSetupProfile(user.id)
      
      // Auto-create profile if it doesn't exist
      if (!profileData) {
        profileData = await savePracticeSetupProfile(user.id, {
          completed_steps: []
        })
      }
      
      setSetupProfile(profileData)
    } catch (error) {
      console.error('Error loading user progress:', error)
      // Set empty profile on error to prevent perpetual loading
      setSetupProfile({ completed_steps: [] })
    } finally {
      setLoading(false)
    }
  }

  const isStepCompleted = (stepId) => {
    const namespacedId = `practice_toolkit:${stepId}`
    return setupProfile?.completed_steps?.includes(namespacedId) || false
  }

  const getProgressData = () => {
    let totalSteps = 0
    let completedSteps = 0
    const nextSteps = []

    TOOLKIT_CATEGORIES.forEach(category => {
      category.steps.forEach(step => {
        totalSteps++
        const completed = isStepCompleted(step.id)
        if (completed) {
          completedSteps++
        } else if (nextSteps.length < 3) {
          nextSteps.push({
            title: step.title,
            category: category.title
          })
        }
      })
    })

    const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0

    return { total: totalSteps, completed: completedSteps, progressPercent, nextSteps }
  }

  const { total, completed, progressPercent, nextSteps } = getProgressData()

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 min-h-[300px] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition-all">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-900">Practice Launch Toolkit</h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded border border-green-200">
            STANDARD
          </span>
        </div>
        <p className="text-sm text-gray-600">
          5 essential setup categories for launching your independent practice
        </p>
      </div>

      {/* Progress */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-gray-600">{completed} of {total} steps completed</span>
          <span className="font-semibold text-gray-900">{progressPercent}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div
            className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Next Steps Preview */}
      <div className="p-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">
          {nextSteps.length > 0 ? 'Next Steps:' : 'All Steps Complete! 🎉'}
        </h4>
        {nextSteps.length > 0 ? (
          <div className="space-y-2 mb-4">
            {nextSteps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{step.title}</p>
                  <p className="text-xs text-gray-500">{step.category}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-600 mb-4">
            You've completed all setup steps. Great work!
          </p>
        )}

        <button
          onClick={() => navigate('/toolkit')}
          className="w-full bg-gray-900 text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition flex items-center justify-center gap-2 text-sm font-semibold"
        >
          Open Launch Toolkit
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
