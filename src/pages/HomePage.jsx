import { Link } from 'react-router-dom'
import { tracks } from '../data/tracks'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-white py-20 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Turn your ABA experience into a profitable practice and land your 1st client in 90 days
              <span className="block text-gray-600 text-3xl md:text-4xl mt-2">
                (even if you've never started a business before)
              </span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Take the free assessment to get your personalized <strong>BCBA Blueprint</strong> — a step-by-step roadmap to turn your ABA skills into recurring revenue, fast.
            </p>
            <Link 
              to="/quiz" 
              className="inline-block bg-[#f8d481] text-gray-900 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-[#f5c961] transition shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              Get My Blueprint
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Six Proven Practice Models
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tracks.map(track => (
              <Link 
                key={track.id}
                to={`/track/${track.slug}`}
                className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-3xl">{track.iconEmoji}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{track.name}</h3>
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      track.isClinical 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {track.isClinical ? 'Clinical' : 'Non-Clinical'}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{track.description}</p>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Overall Fit</span>
                    <span className="font-semibold text-gray-900">{track.overallFitScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Market Demand</span>
                    <span className="font-medium text-gray-900">{track.marketDemandScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Revenue Range</span>
                    <span className="font-medium text-gray-900">{track.revenueRangeDisplay}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time to Revenue</span>
                    <span className="font-medium text-gray-900">{track.timeToRevenue}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <span className="text-accent text-sm font-medium">
                    View Full Analysis →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
