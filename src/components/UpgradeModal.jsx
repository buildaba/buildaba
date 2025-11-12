import { X, Check } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function UpgradeModal({ isOpen, onClose, featureName }) {
  const { handleUpgrade } = useAuth()
  
  if (!isOpen) return null

  const handleUpgradeClick = () => {
    handleUpgrade()
    onClose()
  }

  const tiers = [
    {
      name: 'Starter',
      price: '$87',
      period: '/month',
      features: [
        'All Free features',
        'Revenue Calculators',
        'Template Library (100+ resources)',
        'Track-specific guides',
        'Community access'
      ]
    },
    {
      name: 'Pro',
      price: '$297',
      period: '/month',
      featured: true,
      features: [
        'Everything in Starter',
        '90-Day Launch Programs',
        'ABA Niche Database',
        '1-on-1 coaching calls',
        'Done-for-you templates',
        'Priority support'
      ]
    }
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-white/95 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-white border border-gray-100 rounded-2xl shadow-lg max-w-3xl w-full p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Upgrade to access
          </h2>
          <p className="text-gray-600">
            {featureName}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`
                p-6 rounded-xl border-2 transition
                ${tier.featured 
                  ? 'border-accent bg-accent-light' 
                  : 'border-gray-200 hover:border-gray-300'}
              `}
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {tier.name}
                </h3>
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold text-gray-900">
                    {tier.price}
                  </span>
                  <span className="text-gray-600 ml-1">
                    {tier.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent-dark flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleUpgradeClick}
                className={`
                  w-full py-3 rounded-lg font-semibold transition
                  ${tier.featured
                    ? 'bg-accent text-gray-900 hover:bg-accent-dark shadow-sm hover:shadow-md'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}
                `}
              >
                Upgrade Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
