import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Lock,
  CreditCard,
  FileCheck,
  ClipboardList,
  Users,
  UserCheck,
  AlertTriangle,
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

const SECTION_PREVIEWS = {
  payer_credentialing: [
    '47 Medicaid payer policies analyzed across top 12 states',
    'Cut credentialing delays from 90 to 30 days with step-by-step guides'
  ],
  medicaid_audit_prep: [
    'Avoid 18 common audit triggers that flag 80% of denials',
    'Prebuilt corrective action plans cut appeal prep time by 60%'
  ],
  clinical_documentation: [
    '25+ session note templates reduce charting time by 40%',
    'Meet supervision note standards while protecting client outcomes'
  ],
  supervision_risk: [
    'Track BACB supervision hours across 15+ RBTs without spreadsheet chaos',
    'Reduce supervision compliance gaps with automated monthly logs'
  ],
  staff_rbt_compliance: [
    '12-point RBT onboarding checklist prevents 90% of compliance violations',
    'Avoid state-level fines with background check verification forms'
  ],
  incident_complaint: [
    'De-escalate parent complaints in 48 hours with proven response scripts',
    'Critical incident templates meet state reporting requirements in all 50 states'
  ]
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
  const navigate = useNavigate()
  const { userTier } = useAuth()
  const [expandedSection, setExpandedSection] = useState(null)

  const isPaid = userTier === 'paid'

  const toggleSection = (e, section) => {
    e.stopPropagation()
    setExpandedSection(expandedSection === section ? null : section)
  }

  if (!isPaid) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm w-full">
        <button
          onClick={() => navigate('/audit-defense')}
          className="w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition text-left"
        >
          <h3 className="font-semibold text-gray-900 mb-1 truncate">Audit Defense Toolkit</h3>
          <p className="text-xs text-gray-500">Audit-Ready Documentation & Risk Management</p>
        </button>

        <div className="divide-y divide-gray-100">
          {SECTION_ORDER.map((section) => {
            const Icon = SECTION_ICONS[section]
            const previewBullets = SECTION_PREVIEWS[section] || []
            const isExpanded = expandedSection === section

            return (
              <div key={section}>
                <button
                  onClick={(e) => toggleSection(e, section)}
                  className="w-full px-4 py-3 hover:bg-gray-50 transition text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <Lock className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                        <span className="truncate">{SECTION_TITLES[section]}</span>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full flex-shrink-0">Premium</span>
                      </div>
                    </div>
                    {previewBullets.length > 0 && (
                      isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      )
                    )}
                  </div>
                </button>
                
                {/* Preview Bullets - Collapsible */}
                {isExpanded && previewBullets.length > 0 && (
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
        <button
          onClick={() => navigate('/audit-defense')}
          className="w-full bg-[#f8d481] border-t border-gray-200 px-4 py-3 text-center hover:bg-[#f5c961] transition"
        >
          <p className="text-sm font-medium text-gray-900">
            Join 200+ BCBAs staying audit-ready inside
          </p>
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm w-full">
      <button
        onClick={() => navigate('/audit-defense')}
        className="w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition text-left"
      >
        <h3 className="font-semibold text-gray-900 mb-1 truncate">Audit Defense Toolkit</h3>
        <p className="text-xs text-gray-500">6 specialized audit & compliance frameworks</p>
      </button>

      <div className="divide-y divide-gray-100">
        {SECTION_ORDER.map((section) => {
          const Icon = SECTION_ICONS[section]

          return (
            <button
              key={section}
              onClick={() => navigate('/audit-defense')}
              className="w-full px-4 py-3 hover:bg-gray-50 transition flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {SECTION_TITLES[section]}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
