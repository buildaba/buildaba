import { Clock } from 'lucide-react'

export default function OpportunityCostBadge() {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
      <Clock className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-red-900 mb-1">
          Every month you wait costs ~$3,200
        </p>
        <p className="text-xs text-red-700">
          in unbilled private hours
        </p>
      </div>
    </div>
  )
}
