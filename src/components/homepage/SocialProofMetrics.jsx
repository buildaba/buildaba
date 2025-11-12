import { Users, DollarSign, Star } from 'lucide-react'

export default function SocialProofMetrics() {
  const metrics = [
    { icon: Users, value: '2,400+', label: 'BCBAs Served' },
    { icon: DollarSign, value: '$1.2M+', label: 'Revenue Generated' },
    { icon: Star, value: '4.8/5', label: 'Avg Blueprint Rating' }
  ]

  return (
    <div className="bg-white border-y border-gray-200 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-full mb-3">
                  <Icon className="w-6 h-6 text-gray-900" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</p>
                <p className="text-sm text-gray-600">{metric.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
