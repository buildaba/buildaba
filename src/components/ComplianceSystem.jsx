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

          return (
            <div key={section} className="px-4 py-3 flex items-center justify-between">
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
                  <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                    <span>{SECTION_TITLES[section]}</span>
                    {isLocked && (
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">Premium</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </button>
  )
}
