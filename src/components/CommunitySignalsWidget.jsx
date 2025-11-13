import { ArrowRight } from 'lucide-react'

export default function CommunitySignalsWidget() {
  const platforms = [
    {
      name: 'Reddit',
      icon: '🔴',
      details: '5 subreddits • 2.6M+ members',
      score: '8/10'
    },
    {
      name: 'Facebook',
      icon: '📘',
      details: '7 groups • 1M+ members',
      score: '8/10'
    },
    {
      name: 'Youtube',
      icon: '📹',
      details: '8 channels • High engagement',
      score: '8/10'
    },
    {
      name: 'Other',
      icon: '🌐',
      details: '3 segments • Professional orgs',
      score: '8/10'
    }
  ]

  return (
    <div
      className="bg-white rounded-xl p-6 transition-all duration-200"
      style={{
        boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-lg">📡</span>
        <h2 className="text-lg font-semibold text-gray-900">Community Signals</h2>
      </div>

      {/* Platform Cards */}
      <div className="space-y-3 mb-4">
        {platforms.map((platform, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 bg-white rounded-lg transition-all duration-200"
            style={{
              boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
            }}
          >
            <span className="text-2xl">{platform.icon}</span>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm">{platform.name}</h3>
              <p className="text-xs text-gray-600">{platform.details}</p>
            </div>
            <span className="text-sm font-semibold text-gray-400">{platform.score}</span>
          </div>
        ))}
      </div>

      {/* Link */}
      <button className="flex items-center justify-center gap-2 w-full py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors group">
        <span>View detailed breakdown</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  )
}
