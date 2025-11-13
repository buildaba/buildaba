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
  const [practiceLaunchData, setPracticeLaunchData] = useState({})
  const [expandedSections, setExpandedSections] = useState(['practice_launch'])
  const [expandedCategories, setExpandedCategories] = useState(['llc_formation'])
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'
  const isPaid = userTier === 'paid'

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const system = 'compliance_os'
        
        // Load Practice Launch data (old LaunchAssistant format)
        const categories = ['llc_formation', 'banking', 'insurance', 'licensing', 'telehealth']
        const practiceLaunchPromises = categories.map(cat => getComplianceContent(userState, cat))
        const practiceLaunchResults = await Promise.allSettled(practiceLaunchPromises)
        
        const practiceLaunchMap = {}
        practiceLaunchResults.forEach((result, idx) => {
          if (result.status === 'fulfilled' && result.value) {
            practiceLaunchMap[categories[idx]] = result.value
          }
        })
        setPracticeLaunchData(practiceLaunchMap)
        
        // Determine which sections user has access to (excluding practice_launch which is handled separately)
        const nonPracticeLaunchSections = SECTION_ORDER.filter(section => 
          section !== 'practice_launch' && (SECTION_CONFIG[section].tier === 'free' || isPaid)
        )

        // Load hierarchical content for Sections 2-5
        const contentPromises = nonPracticeLaunchSections.map(async (section) => {
          try {
            const content = await getSectionContent(userState, system, section, userTier)
            return { section, content }
          } catch (error) {
            console.warn(`Could not load ${section} content:`, error)
            return { section, content: [] }
          }
        })

        const results = await Promise.allSettled(contentPromises)
        const dataMap = {}
        results.forEach((result) => {
          if (result.status === 'fulfilled') {
            dataMap[result.value.section] = result.value.content
          }
        })
        setSectionData(dataMap)

        // Load progress
        if (user) {
          const profileData = await getPracticeSetupProfile(user.id)
          setSetupProfile(profileData)

          const progressPromises = nonPracticeLaunchSections.map(async (section) => {
            try {
              const progress = await getSectionProgress(user.id, userState, system, section, userTier)
              return { section, progress }
            } catch (error) {
              return { section, progress: { total: 0, completed: 0, percent: 0 } }
            }
          })

          const progressResults = await Promise.allSettled(progressPromises)
          const progressMap = {}
          progressResults.forEach((result) => {
            if (result.status === 'fulfilled') {
              progressMap[result.value.section] = result.value.progress
            }
          })
          setSectionProgress(progressMap)
        }
      } catch (error) {
        console.error('Error loading compliance system data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user, userState, userTier, isPaid])

  const toggleSection = (section) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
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
