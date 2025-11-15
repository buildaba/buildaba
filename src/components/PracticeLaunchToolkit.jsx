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
import {
  getSectionContent,
  getPracticeSetupProfile,
  updateCompletedSteps,
  trackAffiliateClick
} from '../lib/db/launchAssistant'

const CATEGORY_ICONS = {
  llc_formation: Building2,
  banking: CreditCard,
  insurance: Shield,
  licensing: FileCheck,
  telehealth: Video
}

const CATEGORY_TITLES = {
  llc_formation: 'LLC Formation',
  banking: 'Business Banking',
  insurance: 'Insurance Coverage',
  licensing: 'BCBA Licensing',
  telehealth: 'Telehealth Setup'
}

export default function PracticeLaunchToolkit() {
  const { user, profile, userTier } = useAuth()
  const [loading, setLoading] = useState(true)
  const [setupProfile, setSetupProfile] = useState(null)
  const [categories, setCategories] = useState([])
  const [expandedCategories, setExpandedCategories] = useState({})

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'
  const isPaid = userTier === 'paid'

  useEffect(() => {
    loadToolkitData()
  }, [user?.id, userState])

  async function loadToolkitData() {
    setLoading(true)
    try {
      if (user) {
        const profileData = await getPracticeSetupProfile(user.id)
        setSetupProfile(profileData)
      }

      const sectionData = await getSectionContent('practice_launch', userState)
      setCategories(sectionData || [])
    } catch (error) {
      console.error('Error loading toolkit data:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleCategory = (categoryKey) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey]
    }))
  }

  const isStepCompleted = (stepId) => {
    const namespacedId = `compliance_os:${stepId}`
    return setupProfile?.completed_steps?.includes(namespacedId) || false
  }

  const handleStepToggle = async (stepId) => {
    if (!user) return

    try {
      const namespacedId = `compliance_os:${stepId}`
      const updatedProfile = await updateCompletedSteps(user.id, namespacedId)
      setSetupProfile(updatedProfile)
    } catch (error) {
      console.error('Error updating step:', error)
    }
  }

  const handleAffiliateClick = async (affiliateType, provider, url) => {
    if (user) {
      try {
        await trackAffiliateClick(user.id, affiliateType, provider)
      } catch (error) {
        console.error('Error tracking affiliate click:', error)
      }
    }
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const getTotalProgress = () => {
    let totalSteps = 0
    let completedSteps = 0

    categories.forEach(category => {
      const steps = category?.content_json?.steps || []
      totalSteps += steps.length
      steps.forEach(step => {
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
      <div className="bg-white border border-gray-200 rounded-lg p-6 h-full flex items-center justify-center">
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
            FREE
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          5 essential setup categories for launching your practice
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
          {categories.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.category] || Building2
            const steps = category?.content_json?.steps || []
            const affiliateLinks = category?.affiliate_links || {}
            const categoryKey = category.category
            const isCategoryExpanded = expandedCategories[categoryKey]
            const categoryCompleted = steps.filter(s => isStepCompleted(s.id)).length
            const categoryPercent = steps.length > 0 ? Math.round((categoryCompleted / steps.length) * 100) : 0

            return (
              <div key={category.id}>
                <button
                  onClick={() => toggleCategory(categoryKey)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center">
                      <CategoryIcon className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">
                        {CATEGORY_TITLES[category.category] || category.category}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {categoryCompleted} of {steps.length} completed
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
                    {steps.map((step) => {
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
                              {(step.estimated_time || step.cost || step.coverage) && (
                                <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-1">
                                  {step.estimated_time && <span>⏱️ {step.estimated_time}</span>}
                                  {step.cost && <span>💵 {step.cost}</span>}
                                  {step.coverage && <span>📋 {step.coverage}</span>}
                                </div>
                              )}
                              {step.url && (
                                <a
                                  href={step.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 mt-1.5 text-xs text-blue-600 hover:text-blue-700"
                                >
                                  Official Resource
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          </div>

                          {step.affiliate_option && Object.keys(affiliateLinks).length > 0 && (
                            <div className="mt-2 ml-6 p-2 bg-blue-50 rounded border border-blue-200">
                              <p className="text-xs font-medium text-gray-700 mb-1">
                                Recommended Partners:
                              </p>
                              <div className="space-y-1">
                                {Object.entries(affiliateLinks).map(([provider, link]) => (
                                  <button
                                    key={provider}
                                    onClick={() => handleAffiliateClick(category.category, provider, link.url)}
                                    className="w-full text-left p-1.5 rounded hover:bg-blue-100 transition-colors group flex items-center justify-between"
                                  >
                                    <div>
                                      <div className="text-xs font-medium text-gray-900 capitalize">
                                        {provider.replace('_', ' ')}
                                      </div>
                                      <div className="text-xs text-gray-500">{link.description}</div>
                                    </div>
                                    <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-gray-600" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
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
