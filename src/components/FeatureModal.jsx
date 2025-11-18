import { Link } from 'react-router-dom'
import { X, Play } from 'lucide-react'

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
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition z-10"
        >
          <X size={28} />
        </button>

        {/* Content */}
        <div className="p-12">
          {/* Title */}
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {feature.name}
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            {feature.description}
          </p>

          {/* Video Preview Area */}
          <div className="relative mb-8 rounded-xl overflow-hidden bg-gradient-to-br from-blue-500 via-purple-500 to-orange-500 p-1">
            <div className="bg-white rounded-lg">
              <div className={`aspect-video ${feature.color} flex items-center justify-center relative rounded-lg`}>
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Play size={32} className="text-gray-900 ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl opacity-30">
                    {feature.icon}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-700 transition text-lg mb-4"
            >
              Compare Plans →
            </Link>
            <p className="text-sm text-gray-600">
              {tierMessage}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
