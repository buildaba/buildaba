import { useParams, Link } from 'react-router-dom'
import { tracks } from '../data/tracks'
import ScoreWidget from '../components/ScoreWidget'
import BusinessFitCard from '../components/BusinessFitCard'

export default function TrackDashboard() {
  const { trackSlug } = useParams()
  const track = tracks.find(t => t.slug === trackSlug)

  if (!track) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Track not found</h1>
          <Link to="/tracks" className="text-accent hover:underline">
            Back to all tracks
          </Link>
        </div>
      </div>
    )
  }

  const deepDivePages = [
    { name: 'Value Ladder', slug: 'value-ladder', icon: '📊' },
    { name: 'Launch Roadmap', slug: 'launch-roadmap', icon: '🗺️' },
    { name: 'Market Gaps', slug: 'market-gaps', icon: '🎯' },
    { name: 'Community Signals', slug: 'community-signals', icon: '💬' },
    { name: 'Money Models', slug: 'money-models', icon: '💰' },
    { name: 'Dream 100', slug: 'dream-100', icon: '🤝' },
    { name: 'BCBA Fit Check', slug: 'fit-check', icon: '✓' },
    { name: 'Execution Plan', slug: 'execution-plan', icon: '📋' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/tracks" className="text-accent hover:text-accent-dark mb-4 inline-block">
            ← Back to all tracks
          </Link>

          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl font-bold text-gray-900">{track.name}</h1>
                <span className={`px-3 py-1 rounded text-sm font-medium ${
                  track.isClinical 
                    ? 'bg-amber-100 text-amber-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {track.isClinical ? 'Clinical Track' : 'Non-Clinical Track'}
                </span>
              </div>
              <p className="text-lg text-gray-600">{track.description}</p>
            </div>
          </div>

          {track.isClinical && (
            <div className="mt-6 bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-lg">
              <h3 className="font-semibold mb-1">⚠️ Compliance Warning</h3>
              <p className="text-sm">
                This track involves clinical services and requires strict adherence to BACB Ethics Code, 
                HIPAA regulations, and state licensing requirements.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Market Demand</div>
            <div className="text-2xl font-bold text-gray-900">{track.marketDemandScore}/10</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Revenue Range</div>
            <div className="text-xl font-bold text-gray-900">
              ${(track.revenueMin/1000).toFixed(0)}K-${(track.revenueMax/1000).toFixed(0)}K
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Launch Timeline</div>
            <div className="text-2xl font-bold text-gray-900">90 days</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Complexity</div>
            <div className="text-2xl font-bold text-gray-900">{track.setupComplexity}/10</div>
          </div>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Core Intelligence Scores</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <ScoreWidget
              title="Market Demand"
              score={track.marketDemandScore}
              description="Industry size and growth rate"
            />
            <ScoreWidget
              title="Pain Point Intensity"
              score={track.painIntensityScore}
              description="Urgency and willingness to pay"
            />
            <ScoreWidget
              title="Launch Readiness"
              score={track.launchReadinessScore}
              description="Setup time and complexity"
            />
            <ScoreWidget
              title="Market Timing"
              score={track.marketTimingScore}
              description="Industry trends and shifts"
            />
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Deep-Dive Analysis</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {deepDivePages.map(page => (
                  <div
                    key={page.slug}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:border-accent hover:shadow-sm transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{page.icon}</span>
                      <h3 className="text-base font-semibold text-gray-900">{page.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Detailed insights and strategies
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-accent text-sm font-medium">View Analysis →</span>
                      <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                        Premium
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <section className="sticky top-20">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Business Fit</h2>
              <div className="space-y-3 mb-6">
                <BusinessFitCard
                  title="Revenue Potential"
                  value={`$${(track.revenueMin/1000).toFixed(0)}K-$${(track.revenueMax/1000).toFixed(0)}K`}
                  icon="💵"
                />
                <BusinessFitCard
                  title="Setup Complexity"
                  value={`${track.setupComplexity}/10`}
                  icon="⚙️"
                />
                <BusinessFitCard
                  title="Client Acquisition"
                  value={`${track.clientAcquisition}/10`}
                  icon="👥"
                />
                <BusinessFitCard
                  title="Compliance Risk"
                  value={`${track.complianceRisk}/10`}
                  icon="⚖️"
                />
              </div>

              <div className="bg-accent text-white rounded-lg p-5">
                <h3 className="text-lg font-bold mb-2">Ready to Launch?</h3>
                <p className="text-sm mb-4 opacity-90">
                  Get full access to all analyses and 90-day roadmap
                </p>
                <Link
                  to="/pricing"
                  className="block w-full bg-white text-accent text-center font-semibold py-2 rounded-md hover:bg-gray-100 transition"
                >
                  View Pricing
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
