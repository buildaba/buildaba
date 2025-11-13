import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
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
  const navigate = useNavigate()
  const { userTier } = useAuth()

  const isPaid = userTier === 'paid'

  if (!isPaid) {
    return (
      <button
        onClick={() => navigate('/audit-defense')}
        className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all w-full text-left"
      >
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-1">Audit Defense Toolkit</h3>
          <p className="text-xs text-gray-500 mb-3">Audit-Ready Documentation & Risk Management</p>
          
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-600">Premium Content</span>
            <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">Premium</span>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {SECTION_ORDER.map((section) => {
            const Icon = SECTION_ICONS[section]

            return (
              <div key={section} className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="text-sm font-medium text-gray-900 mb-0.5 flex items-center gap-2">
                      <span>{SECTION_TITLES[section]}</span>
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">Premium</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Unlock to access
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

  return (
    <button
      onClick={() => navigate('/audit-defense')}
      className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all w-full text-left"
    >
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-1">Audit Defense Toolkit</h3>
        <p className="text-xs text-gray-500">6 specialized audit & compliance frameworks</p>
      </div>

      <div className="divide-y divide-gray-100">
        {SECTION_ORDER.map((section) => {
          const Icon = SECTION_ICONS[section]

          return (
            <div key={section} className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                  {isPaid ? (
                    <Icon className="w-4 h-4 text-indigo-600" />
                  ) : (
                    <Lock className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-sm font-medium text-gray-900">
                    {SECTION_TITLES[section]}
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
