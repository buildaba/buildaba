import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { getQuizSummary } from '../utils/archetypeMapping'
import { generateTrackJustifications } from '../utils/trackScoring'
import { calculateStrategicTrackScores, ENABLE_STRATEGIC_SCORING } from '../utils/strategicScoring'
import { tracks } from '../data/tracks'
import { ChevronLeft, ChevronRight, Rocket, ArrowRight, TrendingUp, AlertTriangle, AlertCircle, Info } from 'lucide-react'
import SignupModal from '../components/SignupModal'
import ShareButtons from '../components/ShareButtons'
import StrategicFitBadge from '../components/StrategicFitBadge'
import MatchFactorsAccordion from '../components/MatchFactorsAccordion'

export default function QuizResultsSlides() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { resultId } = useParams()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [quizData, setQuizData] = useState(null)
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

      // Calculate strategic scoring to get warnings AND matchFactors
      let calculatedWarnings = []
      let strategicTrackResults = []
      try {
        // Convert answersObj to properly ordered array format for strategic scoring
        // Pad through index 15 to ensure strategic questions (Q5, Q6, Q10-15) have slots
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
              // Ensure array is padded through index 15 for strategic questions
              const maxIndex = Math.max(...numericKeys, 15)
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
        
        // Log warning if legacy quiz data detected (missing strategic questions)
        if (answersArray.length > 0 && answersArray.length < 16) {
          console.warn('[Quiz Data] Legacy quiz detected - answers array shorter than expected:', {
            length: answersArray.length,
            expected: 16,
            strategicQuestionsAvailable: answersArray.slice(11, 16).filter(a => a).length
          })
        }
        
        // Check feature flag before attempting strategic scoring
        if (ENABLE_STRATEGIC_SCORING && answersArray.length > 0) {
          const strategicResults = calculateStrategicTrackScores(answersArray)
          calculatedWarnings = strategicResults.warnings || []
          strategicTrackResults = strategicResults.tracks || []
        } else if (!ENABLE_STRATEGIC_SCORING) {
          console.log('[Strategic Scoring] Feature flag disabled - skipping strategic scoring')
        }
      } catch (err) {
        console.error('Error calculating strategic scores:', err)
      }

      // Create comprehensive lookup for strategic track results (matchFactors)
      // Map all possible code variations to strategic data
      const strategicLookup = {}
      const codeMapping = {
        // Official track slugs from tracksData.js
        'parent-coaching': 'PC',
        'educator-pd': 'EDU',
        'obm-consulting': 'OBM',
        'supervision': 'SUP',
        'clinical-therapy': 'TH',
        'assessment': 'AS',
        // Common variations with underscores
        'parent_coaching': 'PC',
        'educator_pd': 'EDU',
        'obm_consulting': 'OBM',
        'clinical_therapy': 'TH',
        // Common variations without separators
        'parentcoaching': 'PC',
        'educatorpd': 'EDU',
        'obmconsulting': 'OBM',
        'clinicaltherapy': 'TH',
        // Alternative names
        'education': 'EDU',
        'edu': 'EDU',
        'obm': 'OBM',
        'therapy': 'TH',
        'sup': 'SUP',
        // Legacy names
        'clinic-operations': 'OBM',
        'clinic_operations': 'OBM',
        'supervision-training': 'SUP',
        'supervision_training': 'SUP',
        'specialized-assessments': 'AS',
        'specialized_assessments': 'AS',
        // Additional variations
        'educator-development': 'EDU',
        'educator_development': 'EDU',
        'assessment-services': 'AS',
        'assessment_services': 'AS'
      }
      
      strategicTrackResults.forEach(track => {
        if (track.code) {
          // Index by code (e.g., 'PC')
          strategicLookup[track.code] = track
          strategicLookup[track.code.toLowerCase()] = track
          
          // Index by slug variations if available
          if (track.slug) {
            strategicLookup[track.slug] = track
            strategicLookup[track.slug.replace(/-/g, '_')] = track
            strategicLookup[track.slug.replace(/-/g, '')] = track
          }
        }
      })
      
      // Build top 3 practice models from STRATEGIC SCORES (source of truth)
      // Guard: If strategic scoring failed (< 3 tracks) or feature flag disabled, use legacy scores for display only
      const useStrategicScoring = ENABLE_STRATEGIC_SCORING && strategicTrackResults && strategicTrackResults.length >= 3
      
      let modelsWithJustifications
      if (useStrategicScoring) {
        console.log('[Strategic Scoring] Building top 3 from strategic scores')
        modelsWithJustifications = strategicTrackResults.slice(0, 3).map((strategicTrack) => {
          // Hydrate with full track metadata from tracksData.js
          const trackMetadata = trackLookup[strategicTrack.code] || 
                               trackLookup[strategicTrack.slug] ||
                               {}
          
          return {
            code: strategicTrack.code,
            slug: strategicTrack.slug || trackMetadata.slug || strategicTrack.code.toLowerCase(),
            name: strategicTrack.name || trackMetadata.name || strategicTrack.code,
            score: strategicTrack.score,
            percentage: strategicTrack.percentage,
            justification: justifications[strategicTrack.code] || 'Matches your overall profile and goals',
            matchFactors: strategicTrack.matchFactors || null,
            ...trackMetadata
          }
        })
      } else {
        // Fallback to legacy practice model scores for DISPLAY ONLY (do NOT save to profile)
        // Check if this is intentional (feature flag off) or an actual error
        if (ENABLE_STRATEGIC_SCORING) {
          // Strategic scoring enabled but failed - this is an error
          console.error('[Strategic Scoring] Strategic scoring failed - using legacy scores for display only')
          calculatedWarnings.push({
            type: 'scoring_error',
            severity: 'high',
            message: 'We encountered an issue calculating your strategic match. These recommendations are based on legacy scoring. Please retake the quiz for accurate strategic recommendations.'
          })
        } else {
          // Strategic scoring intentionally disabled - no error
          console.log('[Strategic Scoring] Feature flag disabled - displaying basic recommendations')
        }
        
        // Create placeholder matchFactors so accordion renders with fallback message
        const fallbackMatchFactors = {
          buyerPreference: { matched: false, strength: null, label: 'Strategic matching unavailable' },
          deliveryStyle: { matched: false, strength: null, label: 'Strategic matching unavailable' },
          timeCommitment: { matched: false, strength: null, label: 'Strategic matching unavailable' },
          budget: { matched: false, strength: null, label: 'Strategic matching unavailable' },
          revenueTimeline: { matched: false, strength: null, label: 'Strategic matching unavailable' },
          credentialing: { matched: false, strength: null, label: 'Strategic matching unavailable' }
        }
        
        modelsWithJustifications = allTracksWithData.slice(0, 3).map((track, index) => {
          return {
            ...track,
            percentage: null, // Don't show fabricated percentages in fallback mode
            justification: justifications[track.code] || 'Matches your overall profile and goals',
            matchFactors: fallbackMatchFactors
          }
        })
      }

      setQuizData({ tracks: practiceModelScores, answers: answersObj })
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

        // Save to user profile using strategic scores (only if strategic scoring succeeded)
        if (useStrategicScoring) {
          await saveToUserProfile(answersObj, strategicTrackResults, result.archetype_id)
        } else {
          console.warn('[Strategic Scoring] Skipping profile save - strategic scoring failed')
        }
      } else if (user && result.user_id === user.id) {
        // Result already belongs to this user, just save to profile using strategic scores (only if strategic scoring succeeded)
        if (useStrategicScoring) {
          await saveToUserProfile(answersObj, strategicTrackResults, result.archetype_id)
        } else {
          console.warn('[Strategic Scoring] Skipping profile save - strategic scoring failed')
        }
      }
    } catch (err) {
      console.error('Error loading quiz results:', err)
      setError('Failed to load quiz results')
      setLoading(false)
    }
  }

  const saveToUserProfile = async (answers, strategicScores, archetypeId) => {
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

      // Use strategic scores directly (already sorted and formatted)
      const allTracksArray = (strategicScores || []).map(strategicTrack => {
        // Strategic tracks already have code, slug, name from calculateStrategicTrackScores
        const track = trackLookup[strategicTrack.code] || 
                     trackLookup[strategicTrack.slug] ||
                     {}
        return {
          code: strategicTrack.code,
          name: strategicTrack.name || track.name || strategicTrack.code,
          slug: strategicTrack.slug || track.slug || strategicTrack.code.toLowerCase(),
          score: strategicTrack.score || 0,
          percentage: strategicTrack.percentage,
          ...track
        }
      })
      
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

  const TOTAL_SLIDES = 5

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

  if (error || !summary) {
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
            {currentSlide === 0 && <Slide1PracticeModels practiceModels={practiceModels} warnings={warnings} />}
            {currentSlide === 1 && <Slide2Objections />}
            {currentSlide === 2 && <Slide3Timeline />}
            {currentSlide === 3 && <Slide4Community />}
            {currentSlide === 4 && <Slide5NextSteps handleDashboardClick={handleDashboardClick} handleCommunityClick={handleCommunityClick} user={user} />}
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

function Slide1PracticeModels({ practiceModels, warnings = [] }) {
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
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{model.name}</h3>
                    <StrategicFitBadge percentage={model.percentage} />
                  </div>
                </div>
              </div>
              <div className="pl-13">
                <p className="text-sm text-gray-700 mb-3">
                  <span className="font-semibold">Why this matches:</span> {model.justification}
                </p>
                <p className="text-xs text-gray-600 mb-3">
                  <span className="font-semibold">Work locations:</span> {locations.join(' • ')}
                </p>
                {model.matchFactors && (
                  <MatchFactorsAccordion matchFactors={model.matchFactors} trackName={model.name} />
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-5 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-gray-700">
          <strong>Next:</strong> Your dashboard has detailed guides, tools, and resources for each of these practice models. You'll be able to explore them in depth and bookmark your favorites.
        </p>
      </div>
    </div>
  )
}

function Slide2Objections() {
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

function Slide3Timeline() {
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

function Slide4Community() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Join 630+ BCBAs Building Independent Practices
      </h2>
      
      <p className="text-sm text-gray-600 mb-6">
        You don't have to do this alone. Our community provides the templates, systems, and support you need to launch ethically and sustainably.
      </p>

      <div className="space-y-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
          <h3 className="text-base font-semibold text-gray-900 mb-3">What's included:</h3>
          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="text-green-600 flex-shrink-0 mt-0.5">✓</div>
              <p className="text-sm text-gray-700">Practice model-specific compliance checklists</p>
            </div>
            <div className="flex gap-2">
              <div className="text-green-600 flex-shrink-0 mt-0.5">✓</div>
              <p className="text-sm text-gray-700">Client agreement templates and business systems</p>
            </div>
            <div className="flex gap-2">
              <div className="text-green-600 flex-shrink-0 mt-0.5">✓</div>
              <p className="text-sm text-gray-700">Live Q&A sessions with experienced BCBAs</p>
            </div>
            <div className="flex gap-2">
              <div className="text-green-600 flex-shrink-0 mt-0.5">✓</div>
              <p className="text-sm text-gray-700">Monthly workshops on billing, marketing, and compliance</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-gray-700">
            <strong>Success pattern:</strong> BCBAs who join a community launch 2-3x faster than those who go it alone. Having templates and accountability removes the guesswork.
          </p>
        </div>
      </div>
    </div>
  )
}

function Slide5NextSteps({ handleDashboardClick, handleCommunityClick, user }) {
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
