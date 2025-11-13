import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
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

const SECTION_ORDER = ['practice_launch', 'scope_ethics', 'client_agreements', 'hipaa_kit', 'records_retention']

export default function ComplianceSystem() {
  const navigate = useNavigate()
  const { userTier } = useAuth()

  const isSectionLocked = (section) => {
    if (section === 'practice_launch') return false
    return userTier !== 'paid'
  }

  return (
    <button
      onClick={() => navigate('/compliance-system')}
      className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all w-full text-left"
    >
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-1">Compliance Operating System</h3>
        <p className="text-xs text-gray-500">5 essential compliance frameworks for your practice</p>
      </div>

      <div className="divide-y divide-gray-100">
        {SECTION_ORDER.map((section) => {
          const Icon = SECTION_ICONS[section]
          const isLocked = isSectionLocked(section)
          const previewBullets = SECTION_PREVIEWS[section] || []

          return (
            <div key={section} className="px-4 py-3">
              <div className="flex items-center gap-2.5 mb-2">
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
                    <span>{SECTION_TITLES[section]}</span>
                    {isLocked && (
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">Premium</span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Preview Bullets for Locked Sections */}
              {isLocked && previewBullets.length > 0 && (
                <div className="ml-10 space-y-1.5">
                  {previewBullets.map((bullet, idx) => (
                    <div key={idx} className="text-sm text-gray-700 font-medium flex items-start gap-2">
                      <span className="text-green-600">✓</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {/* CTA Banner - Only show if any section is locked */}
      {SECTION_ORDER.some(section => isSectionLocked(section)) && (
        <div className="bg-accent-light border-t border-accent-dark px-4 py-3 text-center">
          <p className="text-sm font-medium text-gray-900">
            Join 200+ BCBAs securing their practices inside
          </p>
        </div>
      )}
    </button>
  )
}
