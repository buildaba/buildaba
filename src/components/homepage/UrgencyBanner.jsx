import { Flame } from 'lucide-react'

export default function UrgencyBanner() {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 text-sm md:text-base">
          <Flame className="w-5 h-5 flex-shrink-0" />
          <p className="font-semibold">
            Accepting 35 Blueprint reviews this quarter
          </p>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-bold">
            23 spots remaining
          </span>
        </div>
      </div>
    </div>
  )
}
