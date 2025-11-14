import { Link } from 'react-router-dom'
import { tracks } from '../data/tracks'
import { CheckCircle2, Clock, Users, Zap } from 'lucide-react'
import ExitIntentPopup from '../components/ExitIntentPopup'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <ExitIntentPopup />
      
      <section className="bg-white py-16 md:py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Find Your Path to Independent BCBA Practice
              </h1>
              
              <div className="space-y-3 mb-8 text-lg text-gray-700">
                <p className="flex items-start gap-2">
                  <span className="font-semibold text-gray-900 min-w-fit">Not sure if private practice is right for you</span>
                  <span className="text-gray-500">→</span>
                  <span>This helps you <strong>decide it.</strong></span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="font-semibold text-gray-900 min-w-fit">Ready to launch your practice</span>
                  <span className="text-gray-500">→</span>
                  <span>This helps you <strong>plan it.</strong></span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="font-semibold text-gray-900 min-w-fit">Already running a practice</span>
                  <span className="text-gray-500">→</span>
                  <span>This helps you <strong>scale it.</strong></span>
                </p>
              </div>

              <div className="mb-6">
                <Link 
                  to="/quiz/start" 
                  className="inline-block bg-[#f8d481] text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#f5c961] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200"
                >
                  Get My Personalized Practice Roadmap
                </Link>
              </div>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="font-medium">Free</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Zap className="w-4 h-4 text-yellow-600" />
                  <span className="font-medium">Instant Results</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">630+ BCBA Success Stories</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-purple-600" />
                  <span className="font-medium">Takes 3 Minutes</span>
                </div>
              </div>

              <p className="text-sm text-gray-500">
                Not interested in starting a practice?{' '}
                <Link 
                  to="/community" 
                  className="text-gray-700 underline hover:text-gray-900 font-medium"
                >
                  Join our free BCBA community instead →
                </Link>
              </p>
            </div>

            <div className="hidden md:block">
              <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg aspect-square flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-gray-400 text-lg font-medium mb-2">Placeholder for Hero Image</p>
                  <p className="text-gray-400 text-sm">Replace with Canva visual showing Practice Roadmap</p>
                </div>
              </div>
            </div>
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
