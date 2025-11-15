import { X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { tracks } from '../data/tracks'

export default function SignupModal({ isOpen, onClose, featureName, onSignInClick }) {
  const { signUpWithEmail, signInWithGoogle } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [progress, setProgress] = useState(92)
  
  // Check if this is a quiz signup (has pendingQuizResultId)
  const isQuizSignup = !!localStorage.getItem('pendingQuizResultId')
  
  // Animate progress bar as user fills form (quiz signup only)
  useEffect(() => {
    if (!isQuizSignup || !isOpen) return
    
    // Gradual progress increase as user fills form
    if (email && progress < 95) {
      const timer = setTimeout(() => setProgress(95), 300)
      return () => clearTimeout(timer)
    }
    if (password && progress < 97) {
      const timer = setTimeout(() => setProgress(97), 300)
      return () => clearTimeout(timer)
    }
    if (confirmPassword && progress < 99) {
      const timer = setTimeout(() => setProgress(99), 300)
      return () => clearTimeout(timer)
    }
    if (loading && progress < 100) {
      const timer = setTimeout(() => setProgress(100), 200)
      return () => clearTimeout(timer)
    }
  }, [email, password, confirmPassword, loading, isQuizSignup, isOpen, progress])
  
  if (!isOpen) return null

  // Calculate practice model scores from quiz answers
  const calculateScores = (quizData) => {
    const scores = { PC: 0, EDU: 0, OBM: 0, TH: 0, SUP: 0, AS: 0 }
    
    // Quiz format (NewQuizPage) - answers stored with string keys
    if (quizData && typeof quizData === 'object' && quizData.answers) {
      const answers = quizData.answers
      
      // Iterate through all question IDs (stored as strings)
      Object.keys(answers).forEach(questionId => {
        const answer = answers[questionId]
        
        // Handle single-select questions with scores property
        if (answer && answer.scores) {
          Object.entries(answer.scores).forEach(([track, points]) => {
            scores[track] = (scores[track] || 0) + points
          })
        }
        
        // Handle multi-select questions - normalize to array first
        let items = []
        if (Array.isArray(answer)) {
          items = answer
        } else if (answer && typeof answer === 'object' && !answer.scores) {
          // Handle object format (convert to array)
          items = Object.values(answer)
        }
        
        // Process items for impacts/boosts
        items.forEach(item => {
          if (!item) return
          
          // Constraints have negative impacts
          if (item.impacts) {
            Object.entries(item.impacts).forEach(([track, points]) => {
              scores[track] = (scores[track] || 0) + points
            })
          }
          // Challenges have positive boosts
          if (item.boosts) {
            Object.entries(item.boosts).forEach(([track, points]) => {
              scores[track] = (scores[track] || 0) + points
            })
          }
        })
      })
    }

    // Map track codes to full track data from tracks (normalized schema)
    const trackCodeToData = {}
    tracks.forEach(track => {
      trackCodeToData[track.code] = {
        ...track,
      }
    })

    // Build allTracks array with full track data
    const allTracks = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .map(([code, score]) => ({
        ...trackCodeToData[code],
        score
      }))

    return {
      topTrack: allTracks[0]?.name || null,
      secondTrack: allTracks[1]?.name || null,
      thirdTrack: allTracks[2]?.name || null,
      allTracks
    }
  }

  // Save quiz data to database after successful signup
  const saveQuizData = async (userId) => {
    try {
      const quizDataRaw = localStorage.getItem('quizAnswers')
      if (!quizDataRaw) {
        console.log('No quiz data found in localStorage')
        return
      }

      const quizData = JSON.parse(quizDataRaw)
      console.log('Quiz data from localStorage:', quizData)

      // Quiz format: Answers are stored with string keys: '1', '2', '3', etc.
      if (quizData.answers && typeof quizData.answers === 'object') {
        const answers = quizData.answers

        // Helper to normalize multi-select answers to match database schema (jsonb arrays)
        const normalizeMultiSelect = (answer) => {
          if (!answer) return []
          if (Array.isArray(answer)) {
            // Return full option objects for jsonb storage
            return answer
          }
          // Handle object format
          if (typeof answer === 'object') {
            return Object.values(answer)
          }
          return []
        }

        // Map quiz answers to database fields (using string keys)
        // Note: Quiz has 3 qualifier questions (0-2), then core questions start at 3
        const quizResponses = {
          user_id: userId,
          state: answers['4']?.value || null,              // Shifted by 3 qualifier questions
          business_stage: answers['2']?.value || null,      // Qualifier question
          hours_per_week: answers['5']?.value || null,
          budget: answers['6']?.value || null,
          income_goal: answers['7']?.value || null,
          constraints: normalizeMultiSelect(answers['8']),
          challenges: normalizeMultiSelect(answers['9']),
          experience_level: answers['10']?.value || null,
          buyer_preference: answers['11']?.value || null,
          delivery_style: answers['12']?.value || null,
          hipaa_comfort: answers['13']?.value || null,
          speed_to_revenue: answers['14']?.value || null,
          credentialing_willing: answers['15']?.value || null,
          updated_at: new Date().toISOString()
        }

        // Save quiz responses
        const { error: quizError } = await supabase
          .from('quiz_responses')
          .upsert(quizResponses, { onConflict: 'user_id' })

        if (quizError) {
          console.error('Error saving quiz responses:', quizError)
        } else {
          console.log('Quiz responses saved successfully')
        }
      }

      // Calculate and save practice model scores
      const scoreData = calculateScores(quizData)
      
      const trackScores = {
        user_id: userId,
        top_track: scoreData.topTrack,
        second_track: scoreData.secondTrack,
        third_track: scoreData.thirdTrack,
        scores: { allTracks: scoreData.allTracks },
        updated_at: new Date().toISOString()
      }

      const { error: scoresError } = await supabase
        .from('track_scores')
        .upsert(trackScores, { onConflict: 'user_id' })

      if (scoresError) {
        console.error('Error saving track scores:', scoresError)
      } else {
        console.log('Track scores saved successfully')
      }

      // Create initial progress state (30% for completing assessment)
      const { error: progressError } = await supabase
        .from('progress_states')
        .upsert({
          user_id: userId,
          progress_percentage: 30,
          completed_milestones: ['assessment_completed'],
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' })

      if (progressError) {
        console.error('Error creating progress state:', progressError)
      } else {
        console.log('Progress state created successfully')
      }

      // Clear localStorage after successful save
      localStorage.removeItem('quizAnswers')
      console.log('Quiz data cleared from localStorage')

    } catch (err) {
      console.error('Error in saveQuizData:', err)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    
    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setError(null)
    setLoading(true)

    const timeoutId = setTimeout(() => {
      setLoading(false)
      setError('Signup is taking too long. Please check your internet connection and try again.')
    }, 30000)

    try {
      // Sign up with Supabase (without full_name)
      const { data, error: signupError } = await signUpWithEmail(email, password)
      
      clearTimeout(timeoutId)
      
      if (signupError) {
        setError(signupError.message)
        setLoading(false)
        return
      }

      if (!data?.user) {
        setError('Signup failed. Please try again.')
        setLoading(false)
        return
      }

      const userId = data.user.id

      // Create profile (email only - no full_name required)
      // Use upsert to handle case where Supabase trigger already created the profile
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: userId,
          email: email
        }, { onConflict: 'id' })

      if (profileError) {
        console.error('Error creating profile:', profileError)
      }

      // Create membership (use upsert to avoid duplicates)
      const { error: membershipError } = await supabase
        .from('memberships')
        .upsert({
          user_id: userId,
          tier: 'free',
          status: 'active'
        }, { onConflict: 'user_id' })

      if (membershipError) {
        console.error('Error creating membership:', membershipError)
      }

      // Save quiz data to database
      await saveQuizData(userId)

      // Check if there's a pending quiz result to redirect to
      const pendingResultId = localStorage.getItem('pendingQuizResultId')
      
      // Success! Redirect appropriately
      setLoading(false)
      
      if (pendingResultId) {
        // DON'T clear pending ID yet - let it persist until navigation completes
        // DON'T call onClose() - it clears the modal state prematurely
        navigate(`/quiz/results/${pendingResultId}`)
      } else {
        // Normal signup flow, go to dashboard
        onClose()
        navigate('/dashboard')
      }
    } catch (err) {
      clearTimeout(timeoutId)
      console.error('Signup error:', err)
      setError(err.message || 'An error occurred during signup')
      setLoading(false)
    }
  }

  const handleGoogleSignup = async () => {
    try {
      setError(null)
      setLoading(true)
      await signInWithGoogle()
    } catch (err) {
      console.error('Google signup error:', err)
      setError(err.message || 'An error occurred with Google signup')
      setLoading(false)
    }
  }

  const resetAndClose = () => {
    setTimeout(() => {
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setError(null)
    }, 200)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-white/95 backdrop-blur-sm"
        onClick={resetAndClose}
      />
      
      <div className="relative bg-white border border-gray-200 rounded-xl shadow-sm max-w-md w-full p-8">
        <button
          onClick={resetAndClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {isQuizSignup && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-600">Creating your personalized roadmap</span>
              <span className="text-xs font-semibold text-gray-900">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {isQuizSignup ? 'Almost There! Create Your Free Account' : 'Create your free account'}
          </h2>
          <p className="text-sm text-gray-600">
            {isQuizSignup 
              ? "One final step to unlock your personalized practice roadmap."
              : 'Access your personalized Practice Command Center'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />

          <input
            type="password"
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent text-gray-900 font-semibold py-3 text-sm rounded-lg hover:bg-yellow-400 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <div className="mt-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <button
            onClick={handleGoogleSignup}
            disabled={loading}
            className="mt-4 w-full bg-white border border-gray-200 text-gray-700 font-medium py-3 text-sm rounded-lg hover:bg-gray-50 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <button 
            onClick={() => {
              resetAndClose()
              if (onSignInClick) onSignInClick()
            }}
            className="text-gray-900 font-semibold hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  )
}
