import { Link } from 'react-router-dom'

const tierConfig = {
  free: {
    label: '✓ Free',
    bgColor: 'bg-green-100',
    textColor: 'text-green-800',
    ctaText: 'Included in free plan',
    ctaLink: '/quiz'
  },
  premium: {
    label: 'Premium',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-800',
    ctaText: 'Upgrade to Premium',
    ctaLink: 'https://skool.com/buildaba'
  },
  annual: {
    label: 'Annual',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-800',
    ctaText: 'Upgrade to Annual',
    ctaLink: 'https://skool.com/buildaba'
  },
  mixed: {
    label: 'Freemium',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-800',
    ctaText: 'Join Build ABA',
    ctaLink: 'https://skool.com/buildaba'
  },
  comingSoon: {
    label: 'Coming Soon',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-600',
    ctaText: 'Coming soon',
    ctaLink: null
  }
}

export default function FeatureCard({ feature, variant = 'default' }) {
  const config = tierConfig[feature.tier]
  const isComingSoon = feature.tier === 'comingSoon'
  
  if (!config) {
    console.warn(`Unknown tier "${feature.tier}" for feature "${feature.name}". Please add tier config.`)
    return null
  }

  if (variant === 'compact') {
    return (
      <div
        className={`bg-white rounded-lg p-4 transition-all duration-200 ${
          isComingSoon ? 'opacity-60' : 'hover:shadow-md cursor-pointer'
        }`}
        style={{
          boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
        }}
      >
        <div className="flex items-start gap-3">
          <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center text-2xl flex-shrink-0`}>
            {feature.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 mb-1 text-sm">{feature.name}</h3>
            <p className="text-xs text-gray-600 mb-2 line-clamp-2">{feature.description}</p>
            <span className={`text-xs font-medium px-2 py-1 rounded ${config.bgColor} ${config.textColor}`}>
              {config.label}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`bg-white rounded-xl overflow-hidden transition-all duration-200 ${
        isComingSoon ? 'opacity-60' : 'hover:shadow-lg'
      }`}
      style={{
        boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
      }}
    >
      {/* Screenshot/Icon Area */}
      <div className={`h-48 ${feature.color} flex items-center justify-center text-6xl`}>
        {feature.icon}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-bold text-gray-900 mb-2 text-lg">{feature.name}</h3>
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          {feature.description}
        </p>

        {/* Tier Badge & CTA */}
        <div className="flex items-center justify-between">
          <span className={`text-xs font-medium px-3 py-1.5 rounded ${config.bgColor} ${config.textColor}`}>
            {config.label}
          </span>
          {config.ctaLink && !isComingSoon && (
            config.ctaLink.startsWith('http') ? (
              <a
                href={config.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:text-accent-dark font-medium transition-colors"
              >
                {config.ctaText} →
              </a>
            ) : (
              <Link
                to={config.ctaLink}
                className="text-sm text-accent hover:text-accent-dark font-medium transition-colors"
              >
                {config.ctaText} →
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  )
}
