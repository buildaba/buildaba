import { Link } from 'react-router-dom'
import { X } from 'lucide-react'

const tierRequirements = {
  free: 'Included in your free plan',
  premium: 'Starter plan required for this feature',
  annual: 'Annual plan required for this feature',
  mixed: 'Starter plan required for this feature',
  comingSoon: 'Coming soon'
}

export default function FeatureModal({ feature, onClose }) {
  if (!feature) return null

  const tierMessage = tierRequirements[feature.tier] || 'Premium plan required'

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition z-10"
        >
          <X size={24} />
        </button>

        {/* Content */}
        <div className="p-8">
          {/* Icon */}
          <div className="text-6xl mb-4">
            {feature.icon}
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            {feature.name}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {feature.description}
          </p>

          {/* CTA Section */}
          <div className="text-center border-t border-gray-200 pt-6">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-gray-900 font-semibold px-6 py-3 rounded-lg transition"
            >
              Compare Plans →
            </Link>
            <p className="text-sm text-gray-600 mt-3">
              {tierMessage}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
