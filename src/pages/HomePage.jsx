import { Link } from 'react-router-dom'
import { tracks } from '../data/tracks'

export default function HomePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-white py-20 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Build Your Independent BCBA Practice
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join 500+ BCBAs who've successfully transitioned to independent practice with BACB ethics-aligned guidance
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link 
                to="/quiz" 
                className="bg-accent text-white px-8 py-3 rounded-md text-base font-medium hover:bg-accent-dark transition"
              >
                Take Track Finder Quiz
              </Link>
              <Link 
                to="/tracks" 
                className="bg-white text-gray-700 border border-gray-300 px-8 py-3 rounded-md text-base font-medium hover:bg-gray-50 transition"
              >
                Explore Revenue Tracks
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Six Proven Revenue Tracks
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tracks.map(track => (
              <Link 
                key={track.id}
                to={`/tracks/${track.slug}`}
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

          <div className="text-center mt-8">
            <Link 
              to="/tracks" 
              className="inline-block text-accent hover:text-accent-dark font-medium"
            >
              View all tracks →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Not sure where to start?
          </h2>
          <p className="text-gray-600 mb-6">
            Take our 5-minute quiz to discover which revenue track matches your goals and experience
          </p>
          <Link 
            to="/quiz" 
            className="inline-block bg-accent text-white px-8 py-3 rounded-md text-base font-medium hover:bg-accent-dark transition"
          >
            Take the Quiz
          </Link>
        </div>
      </section>
    </div>
  )
}
