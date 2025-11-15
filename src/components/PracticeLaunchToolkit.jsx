import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Building2,
  CreditCard,
  Shield,
  FileCheck,
  Video
} from 'lucide-react'
import { AccordionSection } from './dashboard/WorkspaceFeatureCard'
import PreviewRow from './dashboard/PreviewRow'

const SECTION_ICONS = {
  llc_formation: Building2,
  business_banking: CreditCard,
  insurance_coverage: Shield,
  bcba_licensing: FileCheck,
  telehealth_setup: Video
}

const SECTION_TITLES = {
  llc_formation: 'LLC Formation',
  business_banking: 'Business Banking',
  insurance_coverage: 'Insurance Coverage',
  bcba_licensing: 'BCBA Licensing',
  telehealth_setup: 'Telehealth Setup'
}

const SECTION_COMPLETION = {
  llc_formation: { completed: 0, total: 5 },
  business_banking: { completed: 0, total: 4 },
  insurance_coverage: { completed: 0, total: 4 },
  bcba_licensing: { completed: 0, total: 5 },
  telehealth_setup: { completed: 0, total: 4 }
}

const SECTION_PREVIEWS = {
  llc_formation: [
    'State-by-state LLC formation requirements for all 50 states',
    'EIN application walkthrough with IRS form templates'
  ],
  business_banking: [
    'Business bank account setup checklist',
    'Merchant services comparison for payment processing'
  ],
  insurance_coverage: [
    'Professional liability insurance carrier comparisons',
    'General liability coverage requirements by state'
  ],
  bcba_licensing: [
    'BACB certification maintenance requirements',
    'State-level BCBA licensing application guides'
  ],
  telehealth_setup: [
    'HIPAA-compliant telehealth platform selection',
    'Telehealth consent forms and policies'
  ]
}

const SECTION_ORDER = [
  'llc_formation',
  'business_banking',
  'insurance_coverage',
  'bcba_licensing',
  'telehealth_setup'
]

export default function PracticeLaunchToolkit() {
  const navigate = useNavigate()
  const [expandedSection, setExpandedSection] = useState(null)

  const toggleSection = (e, section) => {
    e.stopPropagation()
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm w-full h-full hover:border-gray-300 transition-all flex flex-col">
      <button
        onClick={() => navigate('/compliance-system')}
        className="w-full p-6 border-b border-gray-200 hover:bg-gray-50 transition text-left flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-900">Practice Launch Toolkit</h3>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
            FREE
          </span>
        </div>
        <p className="text-sm text-gray-600">5 essential setup categories for launching your practice — start here</p>
      </button>

      <div className="divide-y divide-gray-100 flex-1">
        {SECTION_ORDER.map((section) => {
          const Icon = SECTION_ICONS[section]
          const completion = SECTION_COMPLETION[section]
          const previewBullets = SECTION_PREVIEWS[section] || []
          const isExpanded = expandedSection === section
          const completionBadge = {
            text: `${completion.completed} of ${completion.total} completed`,
            className: 'bg-gray-100 text-gray-600'
          }

          return (
            <AccordionSection
              key={section}
              icon={Icon}
              title={SECTION_TITLES[section]}
              badge={completionBadge}
              isExpanded={isExpanded}
              onToggle={(e) => toggleSection(e, section)}
              isLocked={false}
            >
              {previewBullets.map((bullet, idx) => (
                <PreviewRow key={idx}>
                  {bullet}
                </PreviewRow>
              ))}
            </AccordionSection>
          )
        })}
      </div>
      
      <button
        onClick={() => navigate('/compliance-system')}
        className="w-full bg-gray-900 border-t border-gray-200 px-6 py-4 text-center hover:bg-gray-800 transition"
      >
        <p className="text-sm font-semibold text-white">
          Get Started Free →
        </p>
      </button>
    </div>
  )
}
