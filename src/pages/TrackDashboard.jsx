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
          <Link to="/tracks" className="text-primary hover:underline">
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
      <div className={`py-16 ${track.isClinical ? 'bg-gradient-to-br from-clinical-light to-yellow-100' : 'bg-gradient-to-br from-primary-50 to-secondary-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/tracks" className="text-gray-600 hover:text-gray-900">
              ← Back to all tracks
            </Link>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl font-bold text-gray-900">{track.code}</span>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  track.isClinical 
                    ? 'bg-clinical text-white' 
                    : 'bg-nonclinical text-white'
                }`}>
                  {track.isClinical ? '⚠️ Clinical Track' : '✅ Non-Clinical Track'}
                </span>
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-4">{track.name}</h1>
              <p className="text-xl text-gray-700 max-w-3xl">{track.description}</p>
            </div>
          </div>

          {track.isClinical && (
            <div className="mt-6 bg-clinical-dark text-white p-4 rounded-lg">
              <h3 className="font-bold mb-2">⚠️ Compliance Warning</h3>
              <p className="text-sm">
                This track involves clinical services and requires strict adherence to BACB Ethics Code, 
                HIPAA regulations, and state licensing requirements. Review all compliance requirements before proceeding.
              </p>
            </div>
          )}

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Market Demand</div>
              <div className="text-3xl font-bold text-primary">{track.marketDemandScore}/10</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Revenue Range</div>
              <div className="text-2xl font-bold text-gray-900">
                ${(track.revenueMin/1000).toFixed(0)}K-${(track.revenueMax/1000).toFixed(0)}K
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Launch Timeline</div>
              <div className="text-3xl font-bold text-nonclinical">90 days</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Complexity</div>
              <div className="text-3xl font-bold text-gray-900">{track.setupComplexity}/10</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Core Intelligence Scores</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScoreWidget
              title="Market Demand"
              score={track.marketDemandScore}
              description="Industry size, growth rate, and search volume"
            />
            <ScoreWidget
              title="Pain Point Intensity"
              score={track.painIntensityScore}
              description="Urgency and willingness to pay"
            />
            <ScoreWidget
              title="Launch Readiness"
              score={track.launchReadinessScore}
              description="Setup time and technical complexity"
            />
            <ScoreWidget
              title="Market Timing"
              score={track.marketTimingScore}
              description="Industry trends and market shifts"
            />
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Deep-Dive Analysis</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {deepDivePages.map(page => (
                  <div
                    key={page.slug}
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{page.icon}</span>
                      <h3 className="text-xl font-bold text-gray-900">{page.name}</h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">
                      Click to explore detailed insights and strategies
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-semibold text-sm">View Analysis →</span>
                      <span className="text-xs bg-clinical-light text-clinical-dark px-2 py-1 rounded">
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
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Business Fit</h2>
              <div className="space-y-4">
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

              <div className="mt-8 bg-gradient-to-br from-primary to-secondary text-white rounded-lg p-6">
                <h3 className="text-xl font-bold mb-2">Ready to Launch?</h3>
                <p className="text-sm mb-4 opacity-90">
                  Get full access to all deep-dive analyses, templates, and 90-day roadmap
                </p>
                <Link
                  to="/pricing"
                  className="block w-full bg-white text-primary text-center font-bold py-3 rounded-lg hover:bg-gray-100 transition"
                >
                  View Pricing Plans
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
