import { Link } from 'react-router-dom'
import { tracks } from '../data/tracks'

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Build Your Independent <span className="text-primary">BCBA Practice</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              73% of BCBAs feel constrained by clinic policies. Discover your path to independence with BACB ethics-aligned guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/quiz" 
                className="bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-600 transition"
              >
                Take Track Finder Quiz
              </Link>
              <Link 
                to="/tracks" 
                className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-50 transition"
              >
                Explore Revenue Tracks
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Join 500+ BCBAs Who've Launched
            </h2>
            <p className="text-xl text-gray-600">
              BACB ethics-aligned guidance every step of the way
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Compliance-First</h3>
              <p className="text-gray-600">Every track aligned with BACB Ethics Code and best practices</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Data-Driven Insights</h3>
              <p className="text-gray-600">Market demand scores, revenue projections, and real community signals</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-nonclinical-light rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-nonclinical" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">90-Day Launch</h3>
              <p className="text-gray-600">Step-by-step roadmap from setup to first paying client</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Six Proven Revenue Tracks
            </h2>
            <p className="text-xl text-gray-600">
              Choose your path based on data, not guesswork
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tracks.map(track => (
              <Link 
                key={track.id}
                to={`/tracks/${track.slug}`}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-gray-900">{track.code}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    track.isClinical 
                      ? 'bg-clinical-light text-clinical-dark' 
                      : 'bg-nonclinical-light text-nonclinical-dark'
                  }`}>
                    {track.isClinical ? '⚠️ Clinical' : '✅ Non-Clinical'}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2 text-gray-900">{track.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{track.description}</p>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Market Demand</span>
                    <span className="font-semibold text-primary">{track.marketDemandScore}/10</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Revenue Range</span>
                    <span className="font-semibold text-gray-900">
                      ${(track.revenueMin/1000).toFixed(0)}K-${(track.revenueMax/1000).toFixed(0)}K
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Launch Speed</span>
                    <span className="font-semibold text-nonclinical">{track.launchReadinessScore}/10</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-primary font-semibold text-sm">View Full Dashboard →</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/quiz" 
              className="inline-block bg-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-600 transition"
            >
              Not Sure? Take the Track Finder Quiz
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
