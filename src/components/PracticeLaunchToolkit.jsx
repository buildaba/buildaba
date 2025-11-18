import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Building2,
  CreditCard,
  Shield,
  FileCheck,
  Video,
  ExternalLink
} from 'lucide-react'
import { getPracticeSetupProfile, updateCompletedSteps, savePracticeSetupProfile } from '../lib/db/launchAssistant'
import { TOOLKIT_CATEGORIES } from '../data/practiceToolkitData'

const CATEGORY_ICONS = {
  'building': Building2,
  'credit-card': CreditCard,
  'shield': Shield,
  'file-check': FileCheck,
  'video': Video
}

export default function PracticeLaunchToolkit() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [setupProfile, setSetupProfile] = useState(null)
  const [expandedCategories, setExpandedCategories] = useState({})

  useEffect(() => {
    loadUserProgress()
  }, [user?.id])

  async function loadUserProgress() {
    setLoading(true)
    try {
      if (user) {
        let profileData = await getPracticeSetupProfile(user.id)
        
        // Auto-create profile if it doesn't exist
        if (!profileData) {
          profileData = await savePracticeSetupProfile(user.id, {
            completed_steps: []
          })
        }
        
        setSetupProfile(profileData)
      }
    } catch (error) {
      console.error('Error loading user progress:', error)
      // Set empty profile on error to prevent perpetual loading
      setSetupProfile({ completed_steps: [] })
    } finally {
      setLoading(false)
    }
  }

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }))
  }

  const isStepCompleted = (stepId) => {
    const namespacedId = `practice_toolkit:${stepId}`
    return setupProfile?.completed_steps?.includes(namespacedId) || false
  }

  const handleStepToggle = async (stepId) => {
    if (!user) return

    try {
      const namespacedId = `practice_toolkit:${stepId}`
      const updatedProfile = await updateCompletedSteps(user.id, namespacedId)
      setSetupProfile(updatedProfile)
    } catch (error) {
      console.error('Error updating step:', error)
    }
  }

  const getTotalProgress = () => {
    let totalSteps = 0
    let completedSteps = 0

    TOOLKIT_CATEGORIES.forEach(category => {
      totalSteps += category.steps.length
      category.steps.forEach(step => {
        if (isStepCompleted(step.id)) {
          completedSteps++
        }
      })
    })

    return { total: totalSteps, completed: completedSteps }
  }

  const { total, completed } = getTotalProgress()
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 min-h-[400px] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-900">Practice Launch Toolkit</h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded border border-green-200">
            STANDARD
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          5 essential setup categories for launching your independent practice
        </p>
        
        {/* Progress Bar */}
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

      {/* Categories List */}
      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-gray-100">
          {TOOLKIT_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.icon] || Building2
            const categoryCompleted = category.steps.filter(s => isStepCompleted(s.id)).length
            const categoryPercent = category.steps.length > 0 ? Math.round((categoryCompleted / category.steps.length) * 100) : 0
            const isCategoryExpanded = expandedCategories[category.id]

            return (
              <div key={category.id}>
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center">
                      <CategoryIcon className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">
                        {category.title}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {categoryCompleted} of {category.steps.length} completed
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-600">
                      {categoryPercent}%
                    </span>
                    {isCategoryExpanded ? (
                      <ChevronUp className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </button>

                {isCategoryExpanded && (
                  <div className="px-6 pb-4 space-y-2 bg-gray-50">
                    {category.steps.map((step) => {
                      const stepCompleted = isStepCompleted(step.id)

                      return (
                        <div
                          key={step.id}
                          className={`p-3 rounded border ${
                            stepCompleted
                              ? 'border-green-200 bg-green-50'
                              : 'border-gray-200 bg-white'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <button
                              onClick={() => handleStepToggle(step.id)}
                              className="mt-0.5 flex-shrink-0"
                            >
                              {stepCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <Circle className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0">
                              <h5 className="text-sm font-medium text-gray-900">
                                {step.title}
                              </h5>
                              <p className="text-xs text-gray-600 mt-0.5">
                                {step.description}
                              </p>
                              {(step.estimatedTime || step.cost || step.coverage) && (
                                <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-1">
                                  {step.estimatedTime && <span>⏱️ {step.estimatedTime}</span>}
                                  {step.cost && <span>💵 {step.cost}</span>}
                                  {step.coverage && <span>📋 {step.coverage}</span>}
                                </div>
                              )}
                              {step.resources && step.resources.length > 0 && (
                                <div className="mt-2 space-y-1">
                                  {step.resources.map((resource, idx) => (
                                    <a
                                      key={idx}
                                      href={resource.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
                                    >
                                      {resource.label}
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
