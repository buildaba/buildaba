import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronDown,
  ChevronRight,
  Lock,
  Building2,
  Shield,
  FileText,
  Database,
  FolderOpen,
  Rocket
} from 'lucide-react'
import {
  getSystemContent,
  getPracticeSetupProfile,
  getSectionProgress
} from '../lib/db/launchAssistant'
import { useAuth } from '../contexts/AuthContext'

const SECTION_ICONS = {
  practice_launch: Rocket,
  scope_ethics: Shield,
  client_agreements: FileText,
  hipaa_operations: Database,
  records_retention: FolderOpen
}

const SECTION_TITLES = {
  practice_launch: 'Practice Launch Assistant',
  scope_ethics: 'Scope & Ethics Guardrails',
  client_agreements: 'Client Agreements & Money Systems',
  hipaa_operations: 'HIPAA-Ready Operations Kit',
  records_retention: 'Records & Retention Basics'
}

const SECTION_ORDER = ['practice_launch', 'scope_ethics', 'client_agreements', 'hipaa_operations', 'records_retention']

export default function ComplianceSystem() {
  const { user, profile } = useAuth()
  const [setupProfile, setSetupProfile] = useState(null)
  const [sectionData, setSectionData] = useState({})
  const [sectionProgress, setSectionProgress] = useState({})
  const [expandedSection, setExpandedSection] = useState(null)
  const [loading, setLoading] = useState(true)

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'
  const userTier = profile?.membership?.tier || 'free'
  const system = 'compliance_operating_system'

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        if (user) {
          const data = await getPracticeSetupProfile(user.id)
          setSetupProfile(data)
        }

        // Only load content for sections user can access
        const accessibleSections = SECTION_ORDER.filter((section, index) => {
          // Section 1 (practice_launch) is free, others require paid tier
          return index === 0 || userTier === 'paid'
        })

        const contentPromises = accessibleSections.map(async (section) => {
          try {
            const { getSectionContent } = await import('../lib/db/launchAssistant')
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

        // Load progress only for accessible sections
        if (user) {
          const progressPromises = accessibleSections.map(async (section) => {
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
  }, [user, userState])

  const getTotalProgress = () => {
    let totalSteps = 0
    let completedSteps = 0

    Object.values(sectionProgress).forEach(progress => {
      totalSteps += progress.total || 0
      completedSteps += progress.completed || 0
    })

    return {
      completed: completedSteps,
      total: totalSteps,
      percent: totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0
    }
  }

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  const isSectionLocked = (section) => {
    // Section 1 (practice_launch) is free, others are paid
    if (section === 'practice_launch') return false
    return userTier !== 'paid'
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
          <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
        </div>
      </div>
    )
  }

  const totalProgress = getTotalProgress()

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-1">Compliance Operating System</h3>
        <p className="text-xs text-gray-500 mb-3">Your Complete Practice Compliance Toolkit</p>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">Overall Progress</span>
            <span className="font-semibold text-yellow-600">{totalProgress.percent}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-yellow-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${totalProgress.percent}%` }}
            />
          </div>
          <p className="text-xs text-gray-500">
            {totalProgress.completed} of {totalProgress.total} steps completed
          </p>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {SECTION_ORDER.map((section, index) => {
          const Icon = SECTION_ICONS[section]
          const progress = sectionProgress[section] || { total: 0, completed: 0, percent: 0 }
          const isExpanded = expandedSection === section
          const isLocked = isSectionLocked(section)
          const sectionNum = index + 1

          return (
            <div key={section}>
              <button
                onClick={() => !isLocked && toggleSection(section)}
                className={`w-full px-4 py-3 flex items-center justify-between transition-colors ${
                  isLocked ? 'opacity-60' : 'hover:bg-gray-50'
                }`}
                disabled={isLocked}
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isLocked ? 'bg-gray-100' : 'bg-yellow-50'
                  }`}>
                    {isLocked ? (
                      <Lock className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Icon className="w-4 h-4 text-yellow-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="text-sm font-medium text-gray-900 mb-0.5 flex items-center gap-2">
                      <span>Section {sectionNum}: {SECTION_TITLES[section]}</span>
                      {isLocked && (
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">Paid</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">
                      {progress.completed} of {progress.total} completed
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!isLocked && (
                      <>
                        <span className="text-xs font-medium text-gray-600">{progress.percent}%</span>
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        )}
                      </>
                    )}
                  </div>
                </div>
              </button>

              {isExpanded && !isLocked && (
                <div className="px-4 pb-3 bg-gray-50">
                  <div className="text-xs text-gray-600 mb-2">
                    {sectionData[section]?.length || 0} checklists available
                  </div>
                  <Link
                    to="/compliance-system"
                    state={{ activeSection: section }}
                    className="block w-full px-3 py-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 text-xs font-medium rounded-lg transition-colors text-center"
                  >
                    View Full System
                  </Link>
                </div>
              )}

              {isLocked && isExpanded && (
                <div className="px-4 pb-3 bg-gray-50">
                  <div className="flex items-start gap-2 p-2.5 bg-white border border-gray-200 rounded-lg">
                    <Lock className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-600 leading-relaxed mb-2">
                        Unlock {sectionData[section]?.length || 0}+ compliance resources, templates, and checklists
                      </p>
                      <Link
                        to="/pricing"
                        className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                      >
                        Upgrade to access →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
