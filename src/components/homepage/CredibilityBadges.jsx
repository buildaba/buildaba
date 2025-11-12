import { Shield, Lock, FileText, Users } from 'lucide-react'

export default function CredibilityBadges() {
  const badges = [
    { icon: Shield, text: 'BACB Ethics-Aligned' },
    { icon: Lock, text: 'HIPAA-Ready Workflows' },
    { icon: FileText, text: 'Medicaid Templates' },
    { icon: Users, text: '2,400+ BCBA Members' }
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {badges.map((badge, index) => {
        const Icon = badge.icon
        return (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <Icon className="w-3 h-3 text-green-600" />
            </div>
            <span className="text-gray-700 font-medium">{badge.text}</span>
          </div>
        )
      })}
    </div>
  )
}
