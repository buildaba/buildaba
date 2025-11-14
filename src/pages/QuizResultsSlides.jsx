import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { assignArchetype, getQuizSummary, ARCHETYPES } from '../utils/archetypeMapping'
import { ChevronLeft, ChevronRight, Rocket } from 'lucide-react'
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
      const tracks = result.practice_model_scores

      // Get archetype data
      const archetypeData = ARCHETYPES[result.archetype_id.toUpperCase()]
      const quizSummary = getQuizSummary(answersObj)

      setQuizData({ tracks, answers: answersObj })
      setArchetype(archetypeData)
      setSummary(quizSummary)
      setLoading(false)

      // Save to user profile tables if authenticated (for dashboard)
      if (user && result.user_id === user.id) {
        await saveToUserProfile(answersObj, tracks, result.archetype_id)
      }
    } catch (err) {
      console.error('Error loading quiz results:', err)
      setError('Failed to load quiz results')
      setLoading(false)
    }
  }

  const saveToUserProfile = async (answers, tracks, archetypeId) => {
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

      const topTracks = Object.entries(tracks)
        .sort(([,a], [,b]) => b.score - a.score)
        .slice(0, 3)
      
      await supabase.from('track_scores').upsert({
        user_id: user.id,
        top_track: topTracks[0]?.[1]?.name || null,
        second_track: topTracks[1]?.[1]?.name || null,
        third_track: topTracks[2]?.[1]?.name || null,
        scores: tracks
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

  const nextSlide = () => {
    if (currentSlide < 2) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const handleCTAClick = () => {
    if (user) {
      window.open('https://www.skool.com/build-aba', '_blank')
    } else {
      setShowSignupModal(true)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#FF6B58] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your results...</p>
        </div>
      </div>
    )
  }

  if (error || !archetype || !summary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Quiz Results Not Found</h1>
          <p className="text-gray-600 mb-6">
            {error || 'We could not find this quiz result. It may have been deleted or the link is incorrect.'}
          </p>
          <button
            onClick={() => navigate('/quiz/start')}
            className="bg-[#FF6B58] hover:bg-[#FF5545] text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Take the Quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-[#FF6B58] text-white shadow-lg">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">Your Personalized Business Roadmap</h1>
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <ShareButtons 
                shareUrl={window.location.href}
                title="Check out my personalized BCBA practice roadmap from Build ABA!"
              />
            </div>
            <button 
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
            >
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Slide Content */}
          <div className="p-8 md:p-12 min-h-[500px]">
            {currentSlide === 0 && <Slide1Welcome summary={summary} />}
            {currentSlide === 1 && <Slide2Archetype archetype={archetype} />}
            {currentSlide === 2 && <Slide3ActionSteps archetype={archetype} />}
          </div>

          {/* Navigation & Progress */}
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </button>

              {/* Progress Dots */}
              <div className="flex items-center gap-2">
                {[0, 1, 2].map((index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide
                        ? 'bg-[#FF6B58] w-8'
                        : index < currentSlide
                        ? 'bg-gray-900'
                        : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                disabled={currentSlide === 2}
                className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Persistent CTA Box */}
        <div className="mt-8 bg-[#FF6B58] rounded-2xl shadow-lg p-8 text-white">
          <div className="flex items-start gap-4">
            <Rocket className="w-8 h-8 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2">Ready to Get Started?</h3>
              <p className="text-white/90 mb-4">
                Want help building and growing your business?
              </p>
              <p className="text-white/90 mb-1">
                Join <span className="font-bold">630+ founders</span> building profitable, cash-flowing internet businesses without fundraising.
              </p>
            </div>
          </div>
          <button
            onClick={handleCTAClick}
            className="mt-6 w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            Join Build ABA
            <Rocket className="w-5 h-5" />
          </button>
        </div>

        {/* Share Section */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Share Your Roadmap</h3>
            <p className="text-sm text-gray-600">Help other BCBAs discover their path to independent practice</p>
          </div>
          <div className="flex justify-center">
            <ShareButtons 
              shareUrl={window.location.href}
              title="I just got my personalized BCBA practice roadmap from Build ABA - check it out!"
            />
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-gray-500">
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
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Welcome to Your Business Roadmap
      </h2>
      
      <p className="text-lg text-gray-600 mb-8">
        Hi there,
      </p>

      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        You are at the starting line with <span className="font-semibold">{summary.timeCommitment.toLowerCase()}</span> and <span className="font-semibold">{summary.budget.toLowerCase()}</span> - but that is actually forcing you into the exact constraints that create successful businesses.
      </p>

      <p className="text-lg text-gray-700 leading-relaxed">
        The biggest challenge is not your time or money; it is the analysis paralysis of finding your niche and getting that first validation. Let us cut through the noise and get you moving.
      </p>
    </div>
  )
}

function Slide2Archetype({ archetype }) {
  return (
    <div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        Your Entrepreneurial Snapshot
      </h2>

      {/* Archetype Card */}
      <div className="bg-gradient-to-br from-[#FF6B58]/10 to-[#FF6B58]/5 border-2 border-[#FF6B58]/30 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-5xl">{archetype.icon}</div>
          <div>
            <div className="text-sm font-semibold text-[#FF6B58] uppercase tracking-wide mb-1">
              Based on your quiz responses, you are
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{archetype.name}</h3>
            <p className="text-gray-600 font-medium">{archetype.tagline}</p>
          </div>
        </div>
        <p className="text-gray-700">{archetype.description}</p>
      </div>

      {/* Advantages */}
      <div className="mb-6">
        <h4 className="text-xl font-bold text-gray-900 mb-3">Your biggest advantage:</h4>
        <div className="space-y-3">
          {archetype.advantages.map((adv, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="text-green-600 flex-shrink-0 mt-1">✓</div>
              <p className="text-gray-700">{adv}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Limitations */}
      <div className="mb-6">
        <h4 className="text-xl font-bold text-gray-900 mb-3">Your primary limitation:</h4>
        <div className="space-y-3">
          {archetype.limitations.map((lim, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="text-gray-400 flex-shrink-0">•</div>
              <p className="text-gray-700">{lim}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Move */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <h4 className="font-bold text-gray-900 mb-2">Your next move:</h4>
        <p className="text-gray-700">{archetype.nextMove}</p>
      </div>
    </div>
  )
}

function Slide3ActionSteps({ archetype }) {
  const actionSteps = [
    {
      title: '1. Pick Your Validation Niche',
      action: 'Choose one specific group of people facing a problem you are curious about solving. Focus on problems you can research and understand quickly.',
      quickWin: 'Spend 1 hour browsing Reddit communities, Discord servers, or Twitter conversations to identify 3 recurring complaints in your chosen niche.',
      whyMatters: 'Without a focused niche, your limited time gets scattered across too many opportunities. Specificity helps you create targeted content that actually resonates.',
      successMetric: 'Find 10+ people discussing the same core problem within 2 days of searching.'
    },
    {
      title: '2. Create Your First Lead Magnet',
      action: 'Build a simple resource that solves one specific problem for your niche. Do the work upfront so they do not have to - create a template, checklist, or mini-guide.',
      quickWin: 'Outline your lead magnet concept and validate the idea by asking 3 people in your network if they would want it.',
      whyMatters: 'Lead magnets let you test demand while building an email list. It is your lowest-risk way to validate market interest and start capturing leads.',
      successMetric: 'Get 25+ email signups within 2 weeks of launching your lead magnet.'
    },
    {
      title: '3. Build Your Simple Landing Page',
      action: 'Create a basic landing page for your lead magnet using tools like bolt.new, lovable.dev, or Replit. Keep it simple - headline, problem description, solution preview, and email capture.',
      quickWin: 'Write your headline and main copy in 30 minutes, focusing on the specific problem you are solving.',
      whyMatters: 'A landing page gives you a professional way to capture leads and test messaging without complex setup or ongoing maintenance.',
      successMetric: 'Achieve a 15%+ email signup rate from page visitors within the first week.'
    },
    {
      title: '4. Document Your Journey Publicly',
      action: 'Share your business-building process on Twitter/X or LinkedIn. Post about your niche research, lead magnet creation, and early results. Be authentic about the challenges and wins.',
      quickWin: 'Post one update today about what you are building and why, then engage with 5 people who comment or share similar journeys.',
      whyMatters: 'Public documentation serves as both audience building and validation. People following your journey become potential customers and provide real-time feedback.',
      successMetric: 'Generate 50+ meaningful engagements (comments, shares, DMs) across your posts within 3 weeks.'
    },
    {
      title: '5. Validate Through Your Network',
      action: 'Reach out to 20 people in your existing network who might fit your target audience. Share your lead magnet and ask for honest feedback on the concept and execution.',
      quickWin: 'Send 3 messages today to friends, colleagues, or acquaintances who might benefit from your solution.',
      whyMatters: 'Your network provides the fastest, cheapest validation. These people are most likely to give honest feedback and become your first customers if the solution resonates.',
      successMetric: 'Get 10+ detailed feedback responses and 3+ people asking when they can buy the full solution.'
    }
  ]

  return (
    <div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        Your 5 Priority Action Steps
      </h2>

      <div className="space-y-6">
        {actionSteps.map((step, idx) => (
          <div key={idx} className="border-l-4 border-[#FF6B58] pl-6 py-2">
            <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
            <p className="text-gray-700 mb-3"><strong>Action:</strong> {step.action}</p>
            <p className="text-green-700 mb-2"><strong>Quick win:</strong> {step.quickWin}</p>
            <p className="text-blue-700 mb-2"><strong>Why this matters:</strong> {step.whyMatters}</p>
            <p className="text-[#FF6B58] font-semibold"><strong>Success Metric:</strong> {step.successMetric}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function getTargetDate() {
  const date = new Date()
  date.setMonth(date.getMonth() + 3)
  return date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })
}
