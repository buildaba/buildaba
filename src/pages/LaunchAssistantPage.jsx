import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  Building2, 
  CreditCard, 
  Shield, 
  FileCheck, 
  Video,
  ChevronDown,
  ChevronUp,
  Lock
} from 'lucide-react'
import {
  getComplianceContent,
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

export default function LaunchAssistantPage() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [setupProfile, setSetupProfile] = useState(null)
  const [complianceData, setComplianceData] = useState({})
  const [expandedCategories, setExpandedCategories] = useState(['llc_formation'])
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'
  const userTier = profile?.membership?.tier || 'free'

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const categories = ['llc_formation', 'banking', 'insurance', 'licensing', 'telehealth']
        const dataPromises = categories.map(cat => getComplianceContent(userState, cat))
        const results = await Promise.allSettled(dataPromises)
        
        const dataMap = {}
        results.forEach((result, idx) => {
          if (result.status === 'fulfilled' && result.value) {
            dataMap[categories[idx]] = result.value
          } else if (result.status === 'rejected') {
            console.warn(`Could not load ${categories[idx]} content for ${userState}:`, result.reason)
          }
        })
        setComplianceData(dataMap)

        if (user) {
          const profileData = await getPracticeSetupProfile(user.id)
          setSetupProfile(profileData)
        }
      } catch (error) {
        console.error('Error loading launch assistant data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user, userState])

  const toggleCategory = (category) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const isStepCompleted = (stepId) => {
    return setupProfile?.completed_steps?.includes(stepId) || false
  }

  const handleStepToggle = async (stepId) => {
    if (!user) {
      navigate('/signup')
      return
    }

    try {
      const updatedProfile = await updateCompletedSteps(user.id, stepId)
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

    Object.values(complianceData).forEach(category => {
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
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Practice Launch Assistant
          </h1>
          <p className="text-gray-600">
            Complete setup checklist for your {userState} BCBA practice
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Your Progress</h2>
              <p className="text-sm text-gray-500">
                {completed} of {total} steps completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-yellow-600">{progressPercent}%</div>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-yellow-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {Object.keys(complianceData).length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Setup Checklist Coming Soon
            </h3>
            <p className="text-gray-600 mb-4">
              Your state-specific practice setup checklist will appear here. This feature includes:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left mb-4">
              <div className="flex items-start gap-2">
                <Building2 className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">LLC Formation Guide</span>
              </div>
              <div className="flex items-start gap-2">
                <CreditCard className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Business Banking Setup</span>
              </div>
              <div className="flex items-start gap-2">
                <Shield className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Insurance Coverage</span>
              </div>
              <div className="flex items-start gap-2">
                <FileCheck className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">BCBA Licensing</span>
              </div>
              <div className="flex items-start gap-2">
                <Video className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Telehealth Compliance</span>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              Please run the database migrations to enable this feature.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {Object.entries(complianceData).map(([category, data]) => {
            const Icon = CATEGORY_ICONS[category]
            const isExpanded = expandedCategories.includes(category)
            const steps = data?.content_json?.steps || []
            const categoryCompleted = steps.filter(s => isStepCompleted(s.id)).length
            const categoryTotal = steps.length

            return (
              <div
                key={category}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleCategory(category)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">
                        {CATEGORY_TITLES[category]}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {categoryCompleted} of {categoryTotal} completed
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-medium text-gray-600">
                      {categoryTotal > 0 ? Math.round((categoryCompleted / categoryTotal) * 100) : 0}%
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 border-t border-gray-100">
                    <div className="space-y-4 mt-4">
                      {steps.map((step, idx) => {
                        const completed = isStepCompleted(step.id)
                        const isPremium = step.affiliate_option && userTier === 'free'

                        return (
                          <div
                            key={step.id}
                            className={`p-4 rounded-lg border ${
                              completed
                                ? 'border-green-200 bg-green-50'
                                : 'border-gray-200 bg-gray-50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() => handleStepToggle(step.id)}
                                className="mt-1 flex-shrink-0"
                              >
                                {completed ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                                ) : (
                                  <Circle className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                                )}
                              </button>
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 mb-1">
                                  {step.title}
                                  {isPremium && (
                                    <Lock className="inline-block w-4 h-4 ml-2 text-gray-400" />
                                  )}
                                </h4>
                                <p className="text-sm text-gray-600 mb-2">
                                  {step.description}
                                </p>
                                <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                                  {step.estimated_time && (
                                    <span>⏱️ {step.estimated_time}</span>
                                  )}
                                  {step.cost && <span>💵 {step.cost}</span>}
                                  {step.coverage && (
                                    <span>📋 {step.coverage}</span>
                                  )}
                                </div>
                                {step.url && (
                                  <a
                                    href={step.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 mt-2 text-sm text-blue-600 hover:text-blue-700"
                                  >
                                    Official Resource
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                              </div>
                            </div>

                            {step.affiliate_option &&
                              data.affiliate_links &&
                              Object.keys(data.affiliate_links).length > 0 && (
                                <div className="mt-3 ml-8 p-3 bg-white rounded border border-yellow-200">
                                  <p className="text-xs font-medium text-gray-700 mb-2">
                                    Recommended Partners:
                                  </p>
                                  <div className="space-y-2">
                                    {Object.entries(data.affiliate_links).map(
                                      ([provider, link]) => (
                                        <button
                                          key={provider}
                                          onClick={() => {
                                            if (isPremium) {
                                              setShowUpgradeModal(true)
                                            } else {
                                              handleAffiliateClick(
                                                category,
                                                provider,
                                                link.url
                                              )
                                            }
                                          }}
                                          className="w-full text-left p-2 rounded hover:bg-gray-50 transition-colors group"
                                        >
                                          <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                              <div className="text-sm font-medium text-gray-900 capitalize flex items-center gap-2">
                                                {provider.replace('_', ' ')}
                                                {isPremium && (
                                                  <Lock className="w-3 h-3 text-gray-400" />
                                                )}
                                              </div>
                                              <div className="text-xs text-gray-500">
                                                {link.description}
                                              </div>
                                            </div>
                                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                                          </div>
                                        </button>
                                      )
                                    )}
                                  </div>
                                </div>
                              )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Unlock Premium Features
            </h3>
            <p className="text-gray-600 mb-6">
              Upgrade to access curated partner recommendations, exclusive discounts, and advanced practice setup tools.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Maybe Later
              </button>
              <button
                onClick={() => {
                  setShowUpgradeModal(false)
                  navigate('/pricing')
                }}
                className="flex-1 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium rounded-lg transition-colors"
              >
                View Plans
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
