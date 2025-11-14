import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Lock,
  Building2,
  Shield,
  FileText,
  Database,
  FolderOpen,
  Rocket,
  ChevronDown,
  ChevronRight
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
  hipaa_kit: Database,
  records_retention: FolderOpen
}

const SECTION_TITLES = {
  practice_launch: 'Practice Launch Assistant',
  scope_ethics: 'Scope & Ethics Guardrails',
  client_agreements: 'Client Agreements & Money Systems',
  hipaa_kit: 'HIPAA-Ready Operations Kit',
  records_retention: 'Records & Retention Basics'
}

const SECTION_PREVIEWS = {
  scope_ethics: [
    '12 dual relationship scenarios with BACB-compliant responses',
    'Avoid ethics complaints with boundary-setting scripts'
  ],
  client_agreements: [
    '15+ fee agreements tested across 6 revenue tracks',
    'Prevent no-shows with proven cancellation policies'
  ],
  hipaa_kit: [
    'Avoid $50K+ HIPAA fines with ready-to-sign BAA templates',
    'Breach response playbook cuts investigation time by 70%'
  ],
  records_retention: [
    'State-by-state retention rules for all 50 states compiled',
    'Reduce audit risk with secure disposal checklists'
  ]
}

const SECTION_ORDER = ['scope_ethics', 'client_agreements', 'hipaa_kit', 'records_retention']

export default function ComplianceSystem() {
  const navigate = useNavigate()
  const { userTier } = useAuth()
  const [expandedSection, setExpandedSection] = useState(null)

  const isSectionLocked = (section) => {
    return userTier !== 'paid'
  }

  const toggleSection = (e, section) => {
    e.stopPropagation()
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm w-full">
      <button
        onClick={() => navigate('/compliance-system')}
        className="w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition text-left"
      >
        <h3 className="font-semibold text-gray-900 mb-1 truncate">Compliance Operating System</h3>
        <p className="text-xs text-gray-500">4 essential compliance frameworks for your practice</p>
      </button>

      <div className="divide-y divide-gray-100">
        {SECTION_ORDER.map((section) => {
          const Icon = SECTION_ICONS[section]
          const isLocked = isSectionLocked(section)
          const previewBullets = SECTION_PREVIEWS[section] || []
          const isExpanded = expandedSection === section

          return (
            <div key={section}>
              <button
                onClick={(e) => toggleSection(e, section)}
                className="w-full px-4 py-3 hover:bg-gray-50 transition text-left"
              >
                <div className="flex items-center gap-2.5">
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
                    <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                      <span className="truncate">{SECTION_TITLES[section]}</span>
                      {isLocked && (
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full flex-shrink-0">Premium</span>
                      )}
                    </div>
                  </div>
                  {isLocked && previewBullets.length > 0 && (
                    isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )
                  )}
                </div>
              </button>
              
              {/* Preview Bullets for Locked Sections - Collapsible */}
              {isLocked && isExpanded && previewBullets.length > 0 && (
                <div className="px-4 pb-3 ml-10 space-y-1.5">
                  {previewBullets.map((bullet, idx) => (
                    <div key={idx} className="text-sm text-gray-700 font-medium flex items-start gap-2">
                      <span className="text-green-600 flex-shrink-0">✓</span>
                      <span className="line-clamp-2">{bullet}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {/* CTA Banner */}
      {SECTION_ORDER.some(section => isSectionLocked(section)) && (
        <button
          onClick={() => navigate('/compliance-system')}
          className="w-full bg-[#f8d481] border-t border-gray-200 px-4 py-3 text-center hover:bg-[#f5c961] transition"
        >
          <p className="text-sm font-medium text-gray-900">
            Join 200+ BCBAs securing their practices inside
          </p>
        </button>
      )}
    </div>
  )
}
