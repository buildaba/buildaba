import { useParams, Link } from 'react-router-dom'
import { useState, useMemo, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { tracks } from '../data/tracks'
import { getWidgetsByTrackCode, getCoreWidgets, getBusinessFitWidgets, getDeepDiveWidgets } from '../data/widgetsData'
import ScoreWidget from '../components/ScoreWidget'
import BusinessFitCard from '../components/BusinessFitCard'
import SignupModal from '../components/SignupModal'
import UpgradeModal from '../components/UpgradeModal'

export default function TrackDashboard() {
  const { trackSlug } = useParams()
  const { user, userTier, authLoading } = useAuth()
  const track = tracks.find(t => t.slug === trackSlug)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [selectedWidget, setSelectedWidget] = useState(null)

  useEffect(() => {
    if (!authLoading && !user) {
      setShowSignupModal(true)
    }
  }, [authLoading, user])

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

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="max-w-md mx-auto px-4 text-center">
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Sign in Required
              </h2>
              <p className="text-gray-600 mb-6">
                Please sign in to access track intelligence and detailed analysis
              </p>
              <button
                onClick={() => setShowSignupModal(true)}
                className="w-full bg-accent text-gray-900 font-semibold py-3 rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md mb-3"
              >
                Sign In / Sign Up
              </button>
              <Link
                to="/quiz"
                className="text-sm text-gray-600 hover:text-gray-900 hover:underline"
              >
                Or start with the Track Finder Quiz →
              </Link>
            </div>
          </div>
        </div>

        <SignupModal 
          isOpen={showSignupModal}
          onClose={() => setShowSignupModal(false)}
        />
      </>
    )
  }

  const coreWidgets = useMemo(() => getCoreWidgets(track.code), [track.code])
  const businessFitWidgets = useMemo(() => getBusinessFitWidgets(track.code), [track.code])
  const deepDiveWidgets = useMemo(() => getDeepDiveWidgets(track.code), [track.code])

  const handleWidgetClick = (widget) => {
    if (widget.accessLevel === 'free') {
      return
    }

    if (!user) {
      setSelectedWidget(widget)
      setShowSignupModal(true)
      return
    }

    if ((widget.accessLevel === 'premium' || widget.accessLevel === 'preview') && userTier === 'free') {
      setSelectedWidget(widget)
      setShowUpgradeModal(true)
      return
    }
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 75) return 'text-blue-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-gray-600'
  }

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
                <span className="text-4xl">{track.iconEmoji}</span>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{track.name}</h1>
                  <span className={`inline-block mt-1 px-3 py-1 rounded text-sm font-medium ${
                    track.isClinical 
                      ? 'bg-amber-100 text-amber-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {track.isClinical ? 'Clinical Track' : 'Non-Clinical Track'}
                  </span>
                </div>
              </div>
              <p className="text-lg text-gray-700 mt-3">{track.heroDescription}</p>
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
            <div className="text-sm text-gray-500 mb-1">Revenue Range</div>
            <div className="text-xl font-bold text-gray-900">{track.revenueRangeDisplay}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Time to Revenue</div>
            <div className="text-lg font-bold text-gray-900">{track.timeToRevenue}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Setup Complexity</div>
            <div className="text-lg font-bold text-gray-900">{track.setupComplexityLabel}</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500 mb-1">Overall Fit Score</div>
            <div className="text-2xl font-bold text-gray-900">{track.overallFitScore}/100</div>
          </div>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Core Intelligence Scores</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreWidgets.map(widget => (
              <div key={widget.widgetID} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{widget.iconEmoji}</span>
                  <span className={`text-3xl font-bold ${getScoreColor(widget.score)}`}>
                    {widget.score}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{widget.widgetName}</h3>
                <p className="text-sm text-gray-500 mb-2">{widget.scoreLabel}</p>
                <p className="text-sm text-gray-700 mb-3">{widget.shortSummary}</p>
                {widget.accessLevel === 'preview' && (
                  <button 
                    onClick={() => handleWidgetClick(widget)}
                    className="text-accent text-sm font-medium hover:underline"
                  >
                    View detailed analysis →
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Deep-Dive Analysis</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {deepDiveWidgets.map(widget => (
                  <div
                    key={widget.widgetID}
                    onClick={() => handleWidgetClick(widget)}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:border-accent hover:shadow-sm transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{widget.iconEmoji}</span>
                      <h3 className="text-base font-semibold text-gray-900">{widget.widgetName}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {widget.shortSummary}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-accent text-sm font-medium">
                        {widget.ctaText} →
                      </span>
                      {widget.accessLevel === 'premium' && (
                        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                          Premium
                        </span>
                      )}
                      {widget.accessLevel === 'preview' && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                          Preview
                        </span>
                      )}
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
                {businessFitWidgets.map(widget => (
                  <div key={widget.widgetID} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xl">{widget.iconEmoji}</span>
                      <h3 className="font-semibold text-gray-900">{widget.widgetName}</h3>
                    </div>
                    {widget.score !== null && (
                      <div className="text-2xl font-bold text-gray-900 mb-2">
                        {widget.score} <span className="text-sm text-gray-500">/ 100</span>
                      </div>
                    )}
                    {widget.scoreLabel && (
                      <div className="text-sm font-medium text-gray-700 mb-2">{widget.scoreLabel}</div>
                    )}
                    <p className="text-sm text-gray-600">{widget.shortSummary}</p>
                  </div>
                ))}
              </div>

              <div className="bg-accent text-white rounded-lg p-5">
                <h3 className="text-lg font-bold mb-2">Ready to Launch?</h3>
                <p className="text-sm mb-4 opacity-90">
                  Get full access to all analyses, templates, and 90-day roadmap with our Skool community
                </p>
                <a
                  href="https://skool.com/buildaba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-white text-accent text-center font-semibold py-2 rounded-md hover:bg-gray-100 transition"
                >
                  Join Build ABA Skool
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>

      <SignupModal 
        isOpen={showSignupModal}
        onClose={() => {
          setShowSignupModal(false)
          setSelectedWidget(null)
        }}
      />
      
      <UpgradeModal 
        isOpen={showUpgradeModal}
        onClose={() => {
          setShowUpgradeModal(false)
          setSelectedWidget(null)
        }}
      />
    </div>
  )
}
