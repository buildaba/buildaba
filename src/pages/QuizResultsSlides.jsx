import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { assignArchetype, getQuizSummary, ARCHETYPES } from '../utils/archetypeMapping'
import { generateTrackJustifications } from '../utils/trackScoring'
import { calculateStrategicTrackScores } from '../utils/strategicScoring'
import { tracks } from '../data/tracks'
import { ChevronLeft, ChevronRight, Rocket, ArrowRight, TrendingUp, AlertTriangle, AlertCircle, Info } from 'lucide-react'
import SignupModal from '../components/SignupModal'
import ShareButtons from '../components/ShareButtons'

export default function QuizResultsSlides() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { resultId } = useParams()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [quizData, setQuizData] = useState(null)
  const [archetype, setArchetype] = useState(null)
  const [summary, setSummary] = useState(null)
  const [practiceModels, setPracticeModels] = useState([])
  const [warnings, setWarnings] = useState([])
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadQuizResults()
  }, [resultId, user])

  const loadQuizResults = async () => {
    try {
      if (!resultId) {
        setError('No quiz result found')
        setLoading(false)
        return
      }

      // Fetch quiz results from database by UUID
      const { data: result, error: fetchError } = await supabase
        .from('quiz_results')
        .select('*')
        .eq('id', resultId)
        .single()

      if (fetchError || !result) {
        console.error('Error fetching quiz results:', fetchError)
        setError('Quiz result not found')
        setLoading(false)
        return
      }

      const answersObj = result.answers
      const practiceModelScores = result.practice_model_scores || {}

      // Get archetype data - handle null/undefined archetype_id
      let archetypeData = null
      if (result.archetype_id) {
        archetypeData = ARCHETYPES[result.archetype_id.toUpperCase()]
      } else {
        // Recompute archetype if missing
        const archetypeResult = assignArchetype(answersObj)
        if (archetypeResult && archetypeResult.archetypeId) {
          archetypeData = ARCHETYPES[archetypeResult.archetypeId.toUpperCase()]
        }
      }
      
      const quizSummary = getQuizSummary(answersObj)

      // Create track lookup map from imported tracks data (support both code and slug lookups)
      const trackLookup = {}
      tracks.forEach(track => {
        if (track.code) {
          trackLookup[track.code] = track
        }
        if (track.slug) {
          trackLookup[track.slug] = track
          // Also normalize common slug variations
          trackLookup[track.slug.replace(/-/g, '_')] = track
          trackLookup[track.slug.replace(/-/g, '').toLowerCase()] = track
        }
      })

      // Generate practice models with justifications
      // First, hydrate all tracks with names and metadata from tracks.js
      const allTracksWithData = Object.entries(practiceModelScores)
        .filter(([code]) => typeof code === 'string' && code.length > 0)
        .map(([code, scoreData]) => {
          // Try multiple lookup strategies
          const trackMetadata = trackLookup[code] || 
                                 trackLookup[code.toLowerCase()] || 
                                 trackLookup[code.toUpperCase()] ||
                                 trackLookup[code.replace(/_/g, '-')] ||
                                 {}
          return {
            code,
            name: trackMetadata.name || code.replace(/-/g, ' ').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            slug: trackMetadata.slug || code.toLowerCase(),
            score: scoreData?.score || scoreData?.normalizedScore || 0,
            ...trackMetadata
          }
        })
        .sort((a, b) => b.score - a.score)

      // Generate justifications with FULL dataset before slicing
      const justifications = generateTrackJustifications(allTracksWithData, quizSummary)
      
      // Now slice to top 3 and attach justifications
      const modelsWithJustifications = allTracksWithData.slice(0, 3).map(track => ({
        ...track,
        justification: justifications[track.slug] || justifications[track.code] || 'Matches your overall profile and goals'
      }))

      // Calculate strategic scoring warnings
      let calculatedWarnings = []
      try {
        // Convert answersObj to properly ordered array format for strategic scoring
        let answersArray
        if (Array.isArray(answersObj)) {
          answersArray = answersObj
        } else if (answersObj && typeof answersObj === 'object') {
          // answersObj has string keys like "0", "1", "2"... - need to sort by numeric index
          const keys = Object.keys(answersObj)
          if (keys.length === 0) {
            answersArray = []
          } else {
            const numericKeys = keys.map(k => parseInt(k, 10)).filter(k => !isNaN(k))
            if (numericKeys.length === 0) {
              answersArray = []
            } else {
              const maxIndex = Math.max(...numericKeys)
              answersArray = Array(maxIndex + 1).fill(null)
              Object.entries(answersObj).forEach(([key, value]) => {
                const index = parseInt(key, 10)
                if (!isNaN(index)) {
                  answersArray[index] = value
                }
              })
            }
          }
        } else {
          answersArray = []
        }
        
        if (answersArray.length > 0) {
          const strategicResults = calculateStrategicTrackScores(answersArray)
          calculatedWarnings = strategicResults.warnings || []
        }
      } catch (err) {
        console.error('Error calculating warnings:', err)
      }

      setQuizData({ tracks: practiceModelScores, answers: answersObj })
      setArchetype(archetypeData)
      setSummary(quizSummary)
      setPracticeModels(modelsWithJustifications)
      setWarnings(calculatedWarnings)
      setLoading(false)
      
      // Clear pending quiz result ID now that we've successfully loaded
      localStorage.removeItem('pendingQuizResultId')

      // If user is logged in and this result was anonymous (user_id is null), claim it and save to profile
      if (user && !result.user_id) {
        // Update quiz_results to associate with this user
        await supabase
          .from('quiz_results')
          .update({ user_id: user.id })
          .eq('id', resultId)

        // Save to user profile
        await saveToUserProfile(answersObj, practiceModelScores, result.archetype_id)
      } else if (user && result.user_id === user.id) {
        // Result already belongs to this user, just save to profile
        await saveToUserProfile(answersObj, practiceModelScores, result.archetype_id)
      }
    } catch (err) {
      console.error('Error loading quiz results:', err)
      setError('Failed to load quiz results')
      setLoading(false)
    }
  }

  const saveToUserProfile = async (answers, practiceModelScores, archetypeId) => {
    try {
      // Save to quiz_responses and track_scores for dashboard
      const answersArray = Array.isArray(answers) ? answers : Object.values(answers)
      
      await supabase.from('quiz_responses').upsert({
        user_id: user.id,
        state: answersArray[1]?.text || null,
        business_stage: answersArray[2]?.text || null,
        hours_per_week: answersArray[3]?.text || null,
        budget: answersArray[4]?.text || null,
        income_goal: answersArray[5]?.text || null,
        constraints: answersArray[6] || [],
        challenges: answersArray[7] || [],
        experience_level: answersArray[8]?.text || null
      })

      // Create track lookup for names (support both code and slug lookups)
      const trackLookup = {}
      tracks.forEach(track => {
        if (track.code) {
          trackLookup[track.code] = track
        }
        if (track.slug) {
          trackLookup[track.slug] = track
          trackLookup[track.slug.replace(/-/g, '_')] = track
        }
      })

      // Sort tracks by score using normalized score and create allTracks array
      const allTracksArray = Object.entries(practiceModelScores || {})
        .filter(([code]) => typeof code === 'string' && code.length > 0)
        .map(([code, scoreData]) => {
          // Try multiple lookup strategies
          const track = trackLookup[code] || 
                       trackLookup[code.toLowerCase()] || 
                       trackLookup[code.toUpperCase()] ||
                       trackLookup[code.replace(/_/g, '-')]
          return {
            code,
            name: track?.name || code.replace(/-/g, ' ').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            slug: track?.slug || code.toLowerCase(),
            score: scoreData?.score || scoreData?.normalizedScore || 0,
            ...track
          }
        })
        .sort((a, b) => b.score - a.score)
      
      await supabase.from('track_scores').upsert({
        user_id: user.id,
        top_track: allTracksArray[0]?.name || null,
        second_track: allTracksArray[1]?.name || null,
        third_track: allTracksArray[2]?.name || null,
        scores: { allTracks: allTracksArray }
      })

      await supabase.from('user_activity').insert({
        user_id: user.id,
        activity_type: 'quiz_completed',
        metadata: { quiz_type: 'track_finder', archetype: archetypeId }
      })

      localStorage.removeItem('quizAnswers')
    } catch (error) {
      console.error('Error saving to user profile:', error)
    }
  }

  const TOTAL_SLIDES = 7

  const nextSlide = () => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const handleDashboardClick = () => {
    if (user) {
      navigate('/dashboard')
    } else {
      setShowSignupModal(true)
    }
  }

  const handleCommunityClick = () => {
    if (user) {
      window.open('https://www.skool.com/build-aba', '_blank')
    } else {
      setShowSignupModal(true)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#FF6B58] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-gray-600">Loading your results...</p>
        </div>
      </div>
    )
  }

  if (error || !archetype || !summary) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md border border-gray-200 p-6 text-center">
          <div className="text-5xl mb-3">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Quiz Results Not Found</h1>
          <p className="text-sm text-gray-600 mb-5">
            {error || 'We could not find this quiz result. It may have been deleted or the link is incorrect.'}
          </p>
          <button
            onClick={() => navigate('/quiz/start')}
            className="bg-[#FF6B58] hover:bg-[#FF5545] text-white text-sm font-semibold py-2.5 px-6 rounded-lg transition"
          >
            Take the Quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-gray-900">Your Personalized Business Roadmap</h1>
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <ShareButtons 
                shareUrl={window.location.href}
                title="Check out my personalized BCBA practice roadmap from Build ABA!"
              />
            </div>
            <button 
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              className="text-xs text-gray-600 hover:text-gray-900 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
          {/* Slide Content */}
          <div className="p-6 md:p-8 min-h-[400px]">
            {currentSlide === 0 && <Slide1Welcome summary={summary} />}
            {currentSlide === 1 && <Slide2PracticeModels practiceModels={practiceModels} warnings={warnings} />}
            {currentSlide === 2 && <Slide3Archetype archetype={archetype} />}
            {currentSlide === 3 && <Slide4ActionSteps archetype={archetype} />}
            {currentSlide === 4 && <Slide5Objections />}
            {currentSlide === 5 && <Slide6Timeline />}
            {currentSlide === 6 && <Slide7NextSteps handleDashboardClick={handleDashboardClick} handleCommunityClick={handleCommunityClick} user={user} />}
          </div>

          {/* Navigation & Progress */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="flex items-center gap-1.5 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>

              {/* Progress Dots */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: TOTAL_SLIDES }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      index === currentSlide
                        ? 'bg-[#FF6B58] w-7'
                        : index < currentSlide
                        ? 'bg-gray-900'
                        : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                disabled={currentSlide === TOTAL_SLIDES - 1}
                className="flex items-center gap-1.5 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Persistent CTA Box */}
        <div className="mt-6 bg-white border border-gray-200 rounded-lg shadow-md p-6">
          <div className="flex items-start gap-3 mb-4">
            <TrendingUp className="w-6 h-6 flex-shrink-0 text-[#FF6B58] mt-0.5" />
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900 mb-2">What's Next?</h3>
              <p className="text-sm text-gray-600">
                {user 
                  ? 'Your personalized practice recommendations are waiting in your dashboard, along with tools and resources to help you get started.'
                  : 'Create a free account to save these results and access your personalized dashboard with tools and resources to help you get started.'
                }
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <button
              onClick={handleDashboardClick}
              className="w-full bg-[#FF6B58] hover:bg-[#FF5545] text-white text-sm font-semibold py-2.5 px-6 rounded-lg transition flex items-center justify-center gap-2"
            >
              {user ? 'Go to Your Dashboard' : 'Sign Up & Access Dashboard'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleCommunityClick}
              className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-semibold py-2.5 px-6 rounded-lg transition flex items-center justify-center gap-2"
            >
              Join Build ABA Community
              <Rocket className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Share Section */}
        <div className="mt-6 bg-white rounded-lg border border-gray-200 p-5">
          <div className="text-center mb-3">
            <h3 className="text-base font-semibold text-gray-900 mb-1">Share Your Roadmap</h3>
            <p className="text-xs text-gray-600">Help other BCBAs discover their path to independent practice</p>
          </div>
          <div className="flex justify-center">
            <ShareButtons 
              shareUrl={window.location.href}
              title="I just got my personalized BCBA practice roadmap from Build ABA - check it out!"
            />
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-4 text-center text-xs text-gray-500">
          <p>This report was generated on {new Date().toLocaleDateString()}</p>
          <p className="mt-1 text-[#FF6B58] font-medium">
            If you start today, you could launch your practice by {getTargetDate()}
          </p>
        </div>
      </div>

      <SignupModal 
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        featureName="access your complete roadmap"
      />
    </div>
  )
}

function Slide1Welcome({ summary }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Welcome to Your Business Roadmap
      </h2>
      
      <p className="text-sm text-gray-600 mb-5">
        Hi there,
      </p>

      <p className="text-sm text-gray-700 leading-relaxed mb-4">
        You are at the starting line with <span className="font-semibold">{summary.timeCommitment.toLowerCase()}</span> and <span className="font-semibold">{summary.budget.toLowerCase()}</span> - but that is actually forcing you into the exact constraints that create successful businesses.
      </p>

      <p className="text-sm text-gray-700 leading-relaxed">
        The biggest challenge is not your time or money; it is the analysis paralysis of finding your niche and getting that first validation. Let us cut through the noise and get you moving.
      </p>
    </div>
  )
}

function Slide2PracticeModels({ practiceModels, warnings = [] }) {
  // Handle empty state for legacy records
  if (!practiceModels || practiceModels.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">📋</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Practice Model Recommendations Unavailable
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          We couldn't load your practice model scores. This might be due to an older quiz format.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded inline-block text-left">
          <p className="text-sm text-gray-700">
            <strong>Tip:</strong> Retake the quiz to get personalized practice model recommendations, or continue to view your entrepreneurial profile and action steps.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Your Top 3 Practice Model Recommendations
      </h2>
      
      <p className="text-sm text-gray-600 mb-6">
        Based on your quiz responses, these are the practice models that best match your goals, constraints, and available resources:
      </p>

      {/* Warnings Section */}
      {warnings.length > 0 && (
        <div className="mb-6 space-y-3">
          {warnings.map((warning, index) => {
            const severityConfig = {
              high: {
                icon: AlertTriangle,
                bg: 'bg-red-50',
                border: 'border-red-200',
                iconColor: 'text-red-600',
                textColor: 'text-red-800'
              },
              medium: {
                icon: AlertCircle,
                bg: 'bg-yellow-50',
                border: 'border-yellow-200',
                iconColor: 'text-yellow-600',
                textColor: 'text-yellow-800'
              },
              low: {
                icon: Info,
                bg: 'bg-blue-50',
                border: 'border-blue-200',
                iconColor: 'text-blue-600',
                textColor: 'text-blue-800'
              }
            }
            
            const config = severityConfig[warning.severity] || severityConfig.medium
            const Icon = config.icon
            
            return (
              <div key={index} className={`${config.bg} border ${config.border} rounded-lg p-4`}>
                <div className="flex gap-3">
                  <Icon className={`w-5 h-5 ${config.iconColor} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${config.textColor}`}>
                      {warning.message}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="space-y-4">
        {practiceModels.map((model, index) => {
          // Location flexibility by track code
          const locationInfo = {
            'PC': ['In-home', 'Telehealth', 'Clinic'],
            'TH': ['In-home', 'Clinic', 'Schools'],
            'EDU': ['Schools', 'Telehealth', 'Conference centers'],
            'OBM': ['Client sites', 'Telehealth', 'Office'],
            'SUP': ['Telehealth', 'Office', 'Client sites'],
            'AS': ['Clinic', 'Schools', 'Telehealth']
          }
          
          const locations = locationInfo[model.code] || ['Flexible locations']
          
          return (
            <div key={model.code} className="border border-gray-200 rounded-lg p-5 hover:border-[#FF6B58] transition">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-[#FF6B58] text-white rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{model.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-[#FF6B58] h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (model.score / (practiceModels[0]?.score || 1)) * 100)}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-gray-600">
                      {Math.round((model.score / (practiceModels[0]?.score || 1)) * 100)}% fit
                    </span>
                  </div>
              </div>
            </div>
            <div className="pl-13">
              <p className="text-sm text-gray-700 mb-2">
                <span className="font-semibold">Why this matches:</span> {model.justification}
              </p>
              <p className="text-xs text-gray-600 mt-2">
                <span className="font-semibold">Work locations:</span> {locations.join(' • ')}
              </p>
            </div>
          </div>
        )})}
      </div>

      <div className="mt-5 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-gray-700">
          <strong>Next:</strong> Your dashboard has detailed guides, tools, and resources for each of these practice models. You'll be able to explore them in depth and bookmark your favorites.
        </p>
      </div>
    </div>
  )
}

function Slide3Archetype({ archetype }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Your Entrepreneurial Snapshot
      </h2>

      {/* Archetype Card */}
      <div className="bg-[#FF6B58]/5 border border-[#FF6B58]/20 rounded-lg p-5 mb-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-4xl">{archetype.icon}</div>
          <div>
            <div className="text-xs font-semibold text-[#FF6B58] uppercase tracking-wide mb-0.5">
              Based on your quiz responses, you are
            </div>
            <h3 className="text-xl font-bold text-gray-900">{archetype.name}</h3>
            <p className="text-sm text-gray-600 font-medium">{archetype.tagline}</p>
          </div>
        </div>
        <p className="text-sm text-gray-700">{archetype.description}</p>
      </div>

      {/* Advantages */}
      <div className="mb-5">
        <h4 className="text-base font-bold text-gray-900 mb-2">Your biggest advantage:</h4>
        <div className="space-y-2">
          {archetype.advantages.map((adv, idx) => (
            <div key={idx} className="flex gap-2">
              <div className="text-green-600 flex-shrink-0 text-sm mt-0.5">✓</div>
              <p className="text-sm text-gray-700">{adv}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Limitations */}
      <div className="mb-5">
        <h4 className="text-base font-bold text-gray-900 mb-2">Your primary limitation:</h4>
        <div className="space-y-2">
          {archetype.limitations.map((lim, idx) => (
            <div key={idx} className="flex gap-2">
              <div className="text-gray-400 flex-shrink-0 text-sm">•</div>
              <p className="text-sm text-gray-700">{lim}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Move */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
        <h4 className="text-sm font-bold text-gray-900 mb-1">Your next move:</h4>
        <p className="text-sm text-gray-700">{archetype.nextMove}</p>
      </div>
    </div>
  )
}

function Slide4ActionSteps({ archetype }) {
  const actionSteps = [
    {
      title: '1. Complete State Registration & Liability Coverage',
      action: 'Register your practice with your state board (DBA or LLC), obtain professional liability insurance (minimum $1M/$3M coverage), and verify BACB compliance requirements for your state.',
      quickWin: 'Research your state\'s specific requirements today - most states need 2-4 weeks for LLC approval. Schedule a 15-minute call with a malpractice insurance provider to get a quote.',
      whyMatters: 'You cannot legally take on private clients without proper registration and insurance. This is your foundation - skip it and you risk BACB sanctions, lawsuits, and losing your certification.',
      successMetric: 'LLC registered, insurance policy active, and business bank account opened within 3 weeks.'
    },
    {
      title: '2. Set Up HIPAA-Compliant Documentation Systems',
      action: 'Implement secure client data storage (Google Workspace Business or similar), create baseline consent forms, service agreements, and intake paperwork. Use Build ABA templates to save 20+ hours of drafting.',
      quickWin: 'Download 3 essential templates today: Client Service Agreement, HIPAA consent form, and Initial Assessment protocol. Customize them with your practice info in 90 minutes.',
      whyMatters: 'HIPAA violations carry $50K+ fines per incident. Professional documentation protects you legally, builds parent trust, and streamlines your intake process from day one.',
      successMetric: 'Complete intake packet ready for first client, stored in HIPAA-compliant cloud system with backup.'
    },
    {
      title: '3. Secure Your First 2-3 Private Clients',
      action: 'Reach out to your existing network (former colleagues, parents you\'ve worked with, local pediatricians) and offer initial consultations. Start with your current expertise - don\'t try to serve everyone.',
      quickWin: 'Send 5 personalized messages this week to parents or professionals you know, offering free 30-minute consultations. Mention you\'re accepting 2-3 private clients to start.',
      whyMatters: 'Your first clients provide immediate revenue proof ($400-800/client/month), validate your service delivery, and become your best referral sources. Start small to build systems that scale.',
      successMetric: '2-3 active clients within 45 days, generating $1,200-2,400 monthly recurring revenue.'
    },
    {
      title: '4. Build Your Referral Network',
      action: 'Introduce yourself to 5-10 local referral sources: pediatricians, school psychologists, speech therapists, and parent support groups. Offer to be their ABA resource for questions and consultations.',
      quickWin: 'Draft a simple one-page "provider introduction" PDF today - who you are, services offered, contact info. Email it to 3 referral sources this week with a brief personalized note.',
      whyMatters: 'Referrals from trusted professionals convert 3-5x higher than cold marketing and cost nothing. One strong referral relationship can generate 12-24 client leads per year.',
      successMetric: 'Established relationships with 3+ active referral sources generating at least 2 inquiries per month.'
    },
    {
      title: '5. Establish Your Service Delivery & Billing Systems',
      action: 'Define your service packages (assessment-only, parent training, ongoing treatment), set your hourly/package rates, and set up invoicing through Wave, QuickBooks, or Stripe. Create clear cancellation and payment policies.',
      quickWin: 'Research competitive BCBA rates in your area (check BACB salary surveys + local Facebook groups). Write out 3 service tiers with pricing you feel confident charging.',
      whyMatters: 'Clear pricing and policies prevent scope creep, unpaid sessions, and awkward money conversations. BCBAs who don\'t set boundaries end up working for $40/hour instead of $100+/hour.',
      successMetric: 'Published service menu with rates, automated invoicing system, and 95%+ on-time payment rate from clients.'
    }
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Your 5 Priority Action Steps
      </h2>

      <div className="space-y-4">
        {actionSteps.map((step, idx) => (
          <div key={idx} className="border-l-4 border-[#FF6B58] pl-4 py-1.5">
            <h4 className="text-base font-bold text-gray-900 mb-1.5">{step.title}</h4>
            <p className="text-sm text-gray-700 mb-2"><strong>Action:</strong> {step.action}</p>
            <p className="text-sm text-green-700 mb-1.5"><strong>Quick win:</strong> {step.quickWin}</p>
            <p className="text-sm text-blue-700 mb-1.5"><strong>Why this matters:</strong> {step.whyMatters}</p>
            <p className="text-sm text-[#FF6B58] font-semibold"><strong>Success Metric:</strong> {step.successMetric}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Slide5Objections() {
  const objections = [
    {
      concern: "I don't have time to start a practice",
      response: "You don't need to quit your job tomorrow. Most BCBAs start by taking on 1-2 private clients on weekends or evenings. Your current clinical work is actually your biggest asset - it gives you credibility, connections, and a steady income while you build. The key is starting small and specific, not going all-in immediately."
    },
    {
      concern: "What about BACB ethics and compliance?",
      response: "Building an independent practice doesn't mean cutting corners - it means following the same ethical standards you already practice every day, but with better systems. The compliance frameworks in Build ABA (HIPAA Kit, Scope & Ethics guides, Documentation templates) are designed specifically for BACB requirements. You're not learning a new set of rules; you're implementing what you already know in a private practice context."
    },
    {
      concern: "I'm overwhelmed with clinical work already",
      response: "That overwhelm is exactly why you need this. The BCBAs making $200K+ aren't working twice as many hours - they've set up systems that let them work smarter. Independent practice gives you control over your caseload, your rates, and your schedule. Many BCBAs find they actually work fewer billable hours once they can charge appropriate rates and eliminate administrative overhead from agencies."
    },
    {
      concern: "I need a stable paycheck to pay my bills",
      response: "Smart transition doesn't mean financial risk. You can start building a client base while keeping your current job, using evenings and weekends. Once you have 5-10 consistent private clients, your side income often exceeds what you'd lose by going part-time at your agency. The Build ABA community has dozens of BCBAs who made this exact transition - they started with one client, not a full caseload."
    }
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Can We Be Honest?
      </h2>
      
      <p className="text-sm text-gray-600 mb-5">
        You probably have some concerns about starting an independent practice. Let's address them directly:
      </p>

      <div className="space-y-4">
        {objections.map((obj, idx) => (
          <div key={idx} className="border-l-4 border-[#FF6B58] bg-gray-50 rounded-r-lg p-4">
            <h4 className="text-sm font-bold text-gray-900 mb-2">
              "{obj.concern}"
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              {obj.response}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-gray-700 font-medium">
          <strong>Bottom line:</strong> The BCBAs who wait for the "perfect time" never start. The ones who succeed start small, stay ethical, and build systematically. That's exactly what this roadmap is designed to help you do.
        </p>
      </div>
    </div>
  )
}

function Slide6Timeline() {
  const months = [
    {
      month: "Month 1",
      title: "Foundation & Setup",
      milestones: [
        "Complete state registration and liability insurance",
        "Set up HIPAA-compliant documentation system",
        "Create initial service agreements and consent forms",
        "Identify 3-5 target client referral sources"
      ]
    },
    {
      month: "Month 2",
      title: "Client Acquisition",
      milestones: [
        "Secure first 2-3 private clients",
        "Establish baseline data collection protocols",
        "Set up billing and invoicing systems",
        "Build referral network with pediatricians and schools"
      ]
    },
    {
      month: "Month 3",
      title: "Launch & Scale",
      milestones: [
        "Reach $3K-$5K monthly revenue",
        "Implement quality assurance processes",
        "Create standardized onboarding workflow",
        "Make transition decision (part-time or full-time independent)"
      ]
    }
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Your 90-Day Launch Timeline
      </h2>

      <p className="text-sm text-gray-600 mb-5">
        Here's what a realistic path to independent practice looks like:
      </p>

      <div className="space-y-4">
        {months.map((month, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-[#f8d481] rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                {idx + 1}
              </div>
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase">{month.month}</h3>
                <h4 className="text-base font-bold text-gray-900">{month.title}</h4>
              </div>
            </div>
            <div className="space-y-1.5">
              {month.milestones.map((milestone, mIdx) => (
                <div key={mIdx} className="flex gap-2">
                  <div className="text-green-600 flex-shrink-0 text-sm mt-0.5">✓</div>
                  <p className="text-sm text-gray-700">{milestone}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-[#FF6B58] font-semibold text-sm">
          If you start today, you could be running your own practice by {getTargetDate()}
        </p>
      </div>
    </div>
  )
}

function Slide7NextSteps({ handleDashboardClick, handleCommunityClick, user }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Your Roadmap is Ready - Here's What to Do Next
      </h2>
      
      <p className="text-sm text-gray-600 mb-6">
        You've got your personalized recommendations and a clear path forward. Now it's time to take action.
      </p>

      <div className="space-y-4 mb-6">
        <div className="border-l-4 border-[#FF6B58] bg-gray-50 rounded-r-lg p-5">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-6 h-6 text-[#FF6B58] flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                {user ? 'Step 1: Explore Your Dashboard' : 'Step 1: Create Your Free Account'}
              </h3>
              <p className="text-sm text-gray-700 mb-3">
                {user 
                  ? 'Your personalized practice model recommendations are waiting in your dashboard, along with detailed guides, templates, and tools for each model.'
                  : 'Create a free account to save these results and access your personalized dashboard with detailed guides, templates, and tools for each practice model.'
                }
              </p>
              <button
                onClick={handleDashboardClick}
                className="bg-[#FF6B58] hover:bg-[#FF5545] text-white text-sm font-semibold py-2.5 px-5 rounded-lg transition inline-flex items-center gap-2"
              >
                {user ? 'Go to Dashboard' : 'Sign Up & Access Dashboard'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-l-4 border-gray-300 bg-gray-50 rounded-r-lg p-5">
          <div className="flex items-start gap-3">
            <Rocket className="w-6 h-6 text-gray-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900 mb-2">Step 2: Join the Community (Optional)</h3>
              <p className="text-sm text-gray-700 mb-3">
                Want accountability and support? Join 630+ BCBAs building independent practices with compliance templates, business systems, and expert guidance.
              </p>
              <button
                onClick={handleCommunityClick}
                className="border border-gray-300 hover:bg-white text-gray-700 text-sm font-semibold py-2.5 px-5 rounded-lg transition inline-flex items-center gap-2"
              >
                Learn About Community
                <Rocket className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-gray-700">
          <strong>Remember:</strong> The BCBAs who succeed don't wait for the perfect time - they start small, stay ethical, and build systematically. Your dashboard has everything you need to take your first step today.
        </p>
      </div>
    </div>
  )
}

function getTargetDate() {
  const date = new Date()
  date.setMonth(date.getMonth() + 3)
  return date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })
}
