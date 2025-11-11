import { Link } from 'react-router-dom'
import { useState } from 'react'
import { tracks } from '../data/tracks'

export default function TracksPage() {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('demand')

  const filteredTracks = tracks.filter(track => {
    if (filter === 'clinical') return track.isClinical
    if (filter === 'nonclinical') return !track.isClinical
    return true
  })

  const sortedTracks = [...filteredTracks].sort((a, b) => {
    if (sortBy === 'demand') return b.marketDemandScore - a.marketDemandScore
    if (sortBy === 'revenue') return b.revenueMax - a.revenueMax
    if (sortBy === 'speed') return b.launchReadinessScore - a.launchReadinessScore
    return 0
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Revenue Track Database</h1>
          <p className="text-xl text-gray-600">Explore all 6 BCBA business models</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'all' 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Tracks
              </button>
              <button
                onClick={() => setFilter('nonclinical')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'nonclinical' 
                    ? 'bg-nonclinical text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Non-Clinical Only
              </button>
              <button
                onClick={() => setFilter('clinical')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'clinical' 
                    ? 'bg-clinical text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Clinical Only
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="demand">Market Demand</option>
                <option value="revenue">Revenue Potential</option>
                <option value="speed">Launch Speed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedTracks.map(track => (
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
                  <span className="text-gray-600">Pain Intensity</span>
                  <span className="font-semibold text-primary">{track.painIntensityScore}/10</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Revenue Range</span>
                  <span className="font-semibold text-gray-900">
                    ${(track.revenueMin/1000).toFixed(0)}K-${(track.revenueMax/1000).toFixed(0)}K
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Launch Readiness</span>
                  <span className="font-semibold text-nonclinical">{track.launchReadinessScore}/10</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="text-primary font-semibold text-sm">View Full Dashboard →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
