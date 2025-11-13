import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronDown,
  ChevronRight,
  Lock,
  CreditCard,
  FileCheck,
  ClipboardList,
  Users,
  UserCheck,
  AlertTriangle
} from 'lucide-react'
import {
  getSystemContent,
  getPracticeSetupProfile,
  getSectionProgress
} from '../lib/db/launchAssistant'
import { useAuth } from '../contexts/AuthContext'

const SECTION_ICONS = {
  payer_credentialing: CreditCard,
  medicaid_audit_prep: FileCheck,
  clinical_documentation: ClipboardList,
  supervision_risk: Users,
  staff_rbt_compliance: UserCheck,
  incident_complaint: AlertTriangle
}

const SECTION_TITLES = {
  payer_credentialing: 'Payer & Credentialing Kit',
  medicaid_audit_prep: 'Medicaid & Insurance Audit Prep',
  clinical_documentation: 'Clinical Documentation Standards',
  supervision_risk: 'Supervision Risk Management',
  staff_rbt_compliance: 'Staff & RBT Compliance',
  incident_complaint: 'Incident & Complaint Response'
}

const SECTION_ORDER = [
  'payer_credentialing',
  'medicaid_audit_prep',
  'clinical_documentation',
  'supervision_risk',
  'staff_rbt_compliance',
  'incident_complaint'
]

export default function AuditDefenseToolkit() {
  const { user, profile } = useAuth()
  const [setupProfile, setSetupProfile] = useState(null)
  const [sectionData, setSectionData] = useState({})
  const [sectionProgress, setSectionProgress] = useState({})
  const [expandedSection, setExpandedSection] = useState(null)
  const [loading, setLoading] = useState(true)

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'
  const userTier = profile?.membership?.tier || 'free'
  const system = 'audit_defense_toolkit'

  const isPaid = userTier === 'paid'

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        if (user) {
          const data = await getPracticeSetupProfile(user.id)
          setSetupProfile(data)
        }

        // Only load content if user is paid tier - entire toolkit is paid only
        if (isPaid && user) {
          const contentPromises = SECTION_ORDER.map(async (section) => {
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

          // Load progress for each section (only for paid users)
          const progressPromises = SECTION_ORDER.map(async (section) => {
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
        console.error('Error loading audit defense toolkit data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user, userState, isPaid])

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
    if (isPaid) {
      setExpandedSection(expandedSection === section ? null : section)
    }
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

  if (!isPaid) {
    return (
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg p-6 text-white">
        <Lock className="w-8 h-8 mb-3" />
        <h3 className="font-bold text-lg mb-2">Audit Defense Toolkit</h3>
        <p className="text-sm text-indigo-100 mb-4">
          Everything you need to prove you did it right when payers, boards, BACB, or lawyers come knocking
        </p>
        <ul className="text-sm text-indigo-100 space-y-2 mb-4">
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Payer credentialing & contract management</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Medicaid audit prep & documentation standards</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Supervision, staff compliance, & incident response</span>
          </li>
        </ul>
        <Link
          to="/pricing"
          className="block w-full px-4 py-2 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition text-center"
        >
          Upgrade to Unlock
        </Link>
      </div>
    )
  }

  const totalProgress = getTotalProgress()

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-1">Audit Defense Toolkit</h3>
        <p className="text-xs text-gray-500 mb-3">Audit-Ready Documentation & Risk Management</p>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">Overall Progress</span>
            <span className="font-semibold text-indigo-600">{totalProgress.percent}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-indigo-500 h-1.5 rounded-full transition-all duration-300"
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
          const sectionNum = index + 1

          return (
            <div key={section}>
              <button
                onClick={() => toggleSection(section)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="text-sm font-medium text-gray-900 mb-0.5">
                      Section {sectionNum}: {SECTION_TITLES[section]}
                    </div>
                    <div className="text-xs text-gray-500">
                      {progress.completed} of {progress.total} completed
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-600">{progress.percent}%</span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-3 bg-gray-50">
                  <div className="text-xs text-gray-600 mb-2">
                    {sectionData[section]?.length || 0} resources available
                  </div>
                  <Link
                    to="/audit-defense"
                    state={{ activeSection: section }}
                    className="block w-full px-3 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-medium rounded-lg transition-colors text-center"
                  >
                    View Full Toolkit
                  </Link>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
