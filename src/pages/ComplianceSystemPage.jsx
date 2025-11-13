import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Lock,
  Building2,
  Scale,
  FileText,
  Shield,
  FolderOpen,
  CreditCard,
  Video,
  FileCheck,
  ExternalLink
} from 'lucide-react'
import {
  getSectionContent,
  getSectionProgress,
  getPracticeSetupProfile,
  updateCompletedSteps,
  getComplianceContent,
  trackAffiliateClick
} from '../lib/db/launchAssistant'
import UpgradeModal from '../components/UpgradeModal'

const PRACTICE_LAUNCH_CATEGORY_ICONS = {
  llc_formation: Building2,
  banking: CreditCard,
  insurance: Shield,
  licensing: FileCheck,
  telehealth: Video
}

const PRACTICE_LAUNCH_CATEGORY_TITLES = {
  llc_formation: 'LLC Formation',
  banking: 'Business Banking',
  insurance: 'Insurance Coverage',
  licensing: 'BCBA Licensing',
  telehealth: 'Telehealth Setup'
}

const SECTION_CONFIG = {
  practice_launch: {
    icon: Building2,
    title: 'Practice Launch',
    description: 'LLC, banking, insurance, licensing, telehealth',
    tier: 'free'
  },
  scope_ethics: {
    icon: Scale,
    title: 'Scope & Ethics',
    description: 'BACB guidelines, dual relationships, marketing compliance',
    tier: 'paid'
  },
  client_agreements: {
    icon: FileText,
    title: 'Client Agreements',
    description: 'Contracts, consent forms, financial agreements',
    tier: 'paid'
  },
  hipaa_kit: {
    icon: Shield,
    title: 'HIPAA Kit',
    description: 'Privacy policies, BAAs, security protocols',
    tier: 'paid'
  },
  records_retention: {
    icon: FolderOpen,
    title: 'Records & Retention',
    description: 'Documentation standards, storage requirements',
    tier: 'paid'
  }
}

const SECTION_ORDER = ['practice_launch', 'scope_ethics', 'client_agreements', 'hipaa_kit', 'records_retention']

export default function ComplianceSystemPage() {
  const { user, profile, userTier } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [setupProfile, setSetupProfile] = useState(null)
  const [sectionData, setSectionData] = useState({})
  const [sectionProgress, setSectionProgress] = useState({})
  const [loadingSections, setLoadingSections] = useState({})
  const [loadedSections, setLoadedSections] = useState(new Set())
  const [expandedSections, setExpandedSections] = useState(['practice_launch'])
  const [expandedCategories, setExpandedCategories] = useState({})
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'
  const isPaid = userTier === 'paid'

  useEffect(() => {
    setSectionData({})
    setSectionProgress({})
    setLoadingSections({})
    setLoadedSections(new Set())
    setSetupProfile(null)

    async function loadInitialData() {
      setLoading(true)
      try {
        if (user) {
          const profileData = await getPracticeSetupProfile(user.id)
          setSetupProfile(profileData)
        }

        if (expandedSections.includes('practice_launch')) {
          await loadSectionData('practice_launch', true)
        }
      } catch (error) {
        console.error('Error loading initial data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadInitialData()
  }, [user?.id, userTier, userState])

  const loadSectionData = async (sectionKey, forceReload = false) => {
    if (!forceReload && (loadedSections.has(sectionKey) || loadingSections[sectionKey])) {
      return
    }

    setLoadingSections(prev => ({ ...prev, [sectionKey]: true }))

    try {
      const system = 'compliance_os'

      const content = await getSectionContent(userState, system, sectionKey, userTier)
      setSectionData(prev => ({ ...prev, [sectionKey]: content }))

      if (user) {
        const progress = await getSectionProgress(user.id, userState, system, sectionKey, userTier)
        setSectionProgress(prev => ({ ...prev, [sectionKey]: progress }))
      }

      setLoadedSections(prev => new Set([...prev, sectionKey]))
    } catch (error) {
      console.warn(`Could not load ${sectionKey} content:`, error)
      setSectionData(prev => ({ ...prev, [sectionKey]: [] }))
      setSectionProgress(prev => ({ ...prev, [sectionKey]: { total: 0, completed: 0, percent: 0 } }))
    } finally {
      setLoadingSections(prev => ({ ...prev, [sectionKey]: false }))
    }
  }

  const toggleSection = async (section) => {
    const isExpanding = !expandedSections.includes(section)

    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )

    if (isExpanding && !loadedSections.has(section)) {
      await loadSectionData(section)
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
    if (!user) {
      navigate('/signup')
      return
    }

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

    Object.entries(sectionData).forEach(([section, categories]) => {
      categories.forEach(category => {
        const steps = category?.content_json?.steps || []
        totalSteps += steps.length
        steps.forEach(step => {
          if (isStepCompleted(step.id)) {
            completedSteps++
          }
        })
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
            Compliance Operating System
          </h1>
          <p className="text-gray-600">
            Comprehensive {userState} practice compliance framework - 5 essential systems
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

        {Object.keys(sectionData).length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Compliance System Coming Soon
            </h3>
            <p className="text-gray-600 mb-4">
              Your compliance operating system will appear here after database migrations.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {SECTION_ORDER.map((sectionKey) => {
            const section = SECTION_CONFIG[sectionKey]
            const Icon = section.icon
            const isExpanded = expandedSections.includes(sectionKey)
            const isLocked = section.tier === 'paid' && !isPaid
            const categories = sectionData[sectionKey] || []
            const progress = sectionProgress[sectionKey] || { total: 0, completed: 0, percent: 0 }

            return (
              <div
                key={sectionKey}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => {
                    if (isLocked) {
                      setShowUpgradeModal(true)
                    } else {
                      toggleSection(sectionKey)
                    }
                  }}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg ${isLocked ? 'bg-gray-100' : 'bg-yellow-100'} flex items-center justify-center`}>
                      {isLocked ? (
                        <Lock className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Icon className="w-5 h-5 text-yellow-600" />
                      )}
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                        {section.title}
                        {isLocked && <Lock className="w-4 h-4 text-gray-400" />}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {isLocked ? 'Premium tier required' : `${progress.completed} of ${progress.total} completed`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {!isLocked && (
                      <div className="text-sm font-medium text-gray-600">
                        {progress.percent}%
                      </div>
                    )}
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>

                {isExpanded && !isLocked && (
                  <div className="px-6 pb-6 border-t border-gray-100">
                    {loadingSections[sectionKey] ? (
                      <div className="py-8 text-center">
                        <div className="w-8 h-8 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-sm text-gray-500">Loading section content...</p>
                      </div>
                    ) : sectionKey === 'practice_launch' ? (
                      <div className="space-y-4 mt-4">
                        {categories.map((category) => {
                          const CategoryIcon = PRACTICE_LAUNCH_CATEGORY_ICONS[category.category] || Building2
                          const steps = category?.content_json?.steps || []
                          const affiliateLinks = category?.affiliate_links || {}
                          const categoryKey = `${sectionKey}_${category.category}`
                          const isCategoryExpanded = expandedCategories[categoryKey]
                          const categoryCompleted = steps.filter(s => isStepCompleted(s.id)).length

                          return (
                            <div key={category.id} className="bg-gray-50 rounded-lg border border-gray-200">
                              <button
                                onClick={() => toggleCategory(categoryKey)}
                                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-100 transition-colors"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
                                    <CategoryIcon className="w-4 h-4 text-yellow-600" />
                                  </div>
                                  <div className="text-left">
                                    <h4 className="font-medium text-gray-900">
                                      {PRACTICE_LAUNCH_CATEGORY_TITLES[category.category] || category.category}
                                    </h4>
                                    <p className="text-xs text-gray-500">
                                      {categoryCompleted} of {steps.length} completed
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-medium text-gray-600">
                                    {steps.length > 0 ? Math.round((categoryCompleted / steps.length) * 100) : 0}%
                                  </span>
                                  {isCategoryExpanded ? (
                                    <ChevronUp className="w-4 h-4 text-gray-400" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                  )}
                                </div>
                              </button>

                              {isCategoryExpanded && (
                                <div className="px-4 pb-4 space-y-3">
                                  {steps.map((step) => {
                                    const completed = isStepCompleted(step.id)
                                    const isPremium = step.affiliate_option && !isPaid

                                    return (
                                      <div
                                        key={step.id}
                                        className={`p-3 rounded border ${
                                          completed
                                            ? 'border-green-200 bg-green-50'
                                            : 'border-gray-200 bg-white'
                                        }`}
                                      >
                                        <div className="flex items-start gap-2">
                                          <button
                                            onClick={() => handleStepToggle(step.id)}
                                            className="mt-0.5 flex-shrink-0"
                                          >
                                            {completed ? (
                                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                                            ) : (
                                              <Circle className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                                            )}
                                          </button>
                                          <div className="flex-1 min-w-0">
                                            <h5 className="text-sm font-medium text-gray-900 flex items-center gap-1">
                                              {step.title}
                                              {isPremium && <Lock className="w-3 h-3 text-gray-400" />}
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

                                        {step.affiliate_option &&
                                          Object.keys(affiliateLinks).length > 0 && (
                                            <div className="mt-2 ml-6 p-2 bg-yellow-50 rounded border border-yellow-200">
                                              <p className="text-xs font-medium text-gray-700 mb-1">
                                                Recommended Partners:
                                              </p>
                                              <div className="space-y-1">
                                                {Object.entries(affiliateLinks).map(([provider, link]) => (
                                                  <button
                                                    key={provider}
                                                    onClick={() => {
                                                      if (isPremium) {
                                                        setShowUpgradeModal(true)
                                                      } else {
                                                        handleAffiliateClick(category.category, provider, link.url)
                                                      }
                                                    }}
                                                    className="w-full text-left p-1.5 rounded hover:bg-yellow-100 transition-colors group flex items-center justify-between"
                                                  >
                                                    <div>
                                                      <div className="text-xs font-medium text-gray-900 capitalize flex items-center gap-1">
                                                        {provider.replace('_', ' ')}
                                                        {isPremium && <Lock className="w-3 h-3 text-gray-400" />}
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
                    ) : (
                      <div className="space-y-6 mt-4">
                        {categories.map((category) => {
                          const steps = category?.content_json?.steps || []
                          const categoryCompleted = steps.filter(s => isStepCompleted(s.id)).length

                          return (
                            <div key={category.id} className="space-y-3">
                              <h4 className="font-medium text-gray-900 text-sm uppercase tracking-wide">
                                {category.category.replace(/_/g, ' ')}
                                <span className="ml-2 text-xs text-gray-500 normal-case">
                                  ({categoryCompleted}/{steps.length})
                                </span>
                              </h4>
                              <div className="space-y-3">
                                {steps.map((step) => {
                                  const completed = isStepCompleted(step.id)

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
                                          <h5 className="font-medium text-gray-900 mb-1">
                                            {step.title}
                                          </h5>
                                          <p className="text-sm text-gray-600">
                                            {step.description}
                                          </p>
                                          {(step.estimated_time || step.cost) && (
                                            <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-2">
                                              {step.estimated_time && (
                                                <span>⏱️ {step.estimated_time}</span>
                                              )}
                                              {step.cost && <span>💵 {step.cost}</span>}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {showUpgradeModal && <UpgradeModal onClose={() => setShowUpgradeModal(false)} />}
    </div>
  )
}
