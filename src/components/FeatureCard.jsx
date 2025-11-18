import { Play } from 'lucide-react'

const tierConfig = {
  free: {
    label: '✅ Included in your free plan',
    bgColor: 'bg-green-100',
    textColor: 'text-green-800'
  },
  premium: {
    label: 'Upgrade to Starter',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-800'
  },
  annual: {
    label: 'Upgrade to Annual',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-800'
  },
  mixed: {
    label: 'Freemium',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-800'
  },
  comingSoon: {
    label: 'Coming Soon',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-600'
  }
}

export default function FeatureCard({ feature, onClick }) {
  const config = tierConfig[feature.tier]
  const isComingSoon = feature.tier === 'comingSoon'
  
  if (!config) {
    console.warn(`Unknown tier "${feature.tier}" for feature "${feature.name}". Please add tier config.`)
    return null
  }

  return (
    <div
      onClick={onClick}
      className={`group relative bg-white rounded-xl overflow-hidden transition-all duration-300 ${
        isComingSoon 
          ? 'opacity-60 cursor-not-allowed' 
          : 'cursor-pointer hover:shadow-2xl hover:-translate-y-1'
      }`}
    >
      {/* Gradient Border - only visible on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Inner Content */}
      <div className="relative bg-white m-[2px] rounded-[10px] overflow-hidden">
        {/* Video Preview Area */}
        <div className={`relative aspect-video ${feature.color} overflow-hidden`}>
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
              <Play size={24} className="text-gray-900 ml-1" fill="currentColor" />
            </div>
          </div>
          
          {/* Feature Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-7xl opacity-40">
              {feature.icon}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-bold text-gray-900 mb-2 text-lg group-hover:text-blue-600 transition-colors">
            {feature.name}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
            {feature.description}
          </p>

          {/* Tier Badge */}
          <div className="flex items-center gap-2">
            <span className={`text-xs font-medium px-3 py-1.5 rounded ${config.bgColor} ${config.textColor}`}>
              {config.label}
            </span>
            {feature.scope && (
              <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded">
                {feature.scope}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Coming Soon Badge */}
      {isComingSoon && (
        <div className="absolute top-4 right-4 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          Coming Soon
        </div>
      )}
    </div>
  )
}
