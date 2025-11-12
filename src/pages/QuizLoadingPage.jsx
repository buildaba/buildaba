import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { saveQuizResponses, saveTrackScores, saveProgress } from '../lib/db/quiz'
import { calculateTrackScores, getQuizSummary } from '../utils/trackScoring'
import { BarChart3, Target, Map, Sparkles } from 'lucide-react'

const steps = [
  {
    icon: BarChart3,
    text: 'Analyzing your goals and constraints',
    duration: 2000
  },
  {
    icon: Target,
    text: 'Matching you with ideal business tracks',
    duration: 2000
  },
  {
    icon: Map,
    text: 'Building your custom roadmap',
    duration: 2000
  },
  {
    icon: Sparkles,
    text: 'Personalizing action steps',
    duration: 2000
  }
]

export default function QuizLoadingPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [dataSaved, setDataSaved] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/quiz')
      return
    }

    async function saveQuizData() {
      if (currentStep === steps.length - 1 && !dataSaved) {
        try {
          const quizDataJson = localStorage.getItem('quizAnswers')
          if (!quizDataJson) {
            console.error('No quiz data found in localStorage')
            navigate('/quiz', { replace: true })
            return
          }
          
          const quizData = JSON.parse(quizDataJson)
          const quizAnswers = quizData.answers || quizData
          const cachedUserId = quizData.userId
          
          if (!cachedUserId || cachedUserId !== user.id) {
            console.warn('Quiz data in localStorage is missing userId or belongs to different user, clearing and redirecting...')
            localStorage.removeItem('quizAnswers')
            navigate('/quiz', { replace: true })
            return
          }
          
          if (Object.keys(quizAnswers).length > 0) {
            const summary = getQuizSummary(quizAnswers)
            await saveQuizResponses(user.id, summary)
            
            const trackScores = calculateTrackScores(quizAnswers)
            await saveTrackScores(user.id, {
              topTrack: trackScores.topTrack,
              secondTrack: trackScores.secondTrack,
              thirdTrack: trackScores.thirdTrack,
              allScores: {
                allTracks: trackScores.allTracks,
                scores: trackScores.scores
              }
            })
            
            await saveProgress(user.id, {
              progressPercentage: 10,
              completedMilestones: ['quiz_completed']
            })

            // Only clear localStorage after all saves complete successfully
            localStorage.removeItem('quizAnswers')
            setDataSaved(true)
          }
        } catch (error) {
          console.error('Error saving quiz data:', error)
          // Don't clear localStorage on error - user can retry
          // Navigate to dashboard anyway to show cached data
          navigate('/dashboard', { replace: true })
        }
      }
    }

    saveQuizData()

    const timer = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
      } else {
        navigate('/dashboard')
      }
    }, steps[currentStep].duration)

    return () => clearTimeout(timer)
  }, [currentStep, user, navigate, dataSaved])

  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Creating your personalized business roadmap</span>
            <span className="text-sm font-semibold text-green-600">{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Analyzing Your Answers...
          </h2>

          <div className="space-y-4">
            {steps.map((step, index) => {
              const StepIcon = step.icon
              const isActive = index === currentStep
              const isComplete = index < currentStep
              
              return (
                <div
                  key={index}
                  className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-500 ${
                    isActive 
                      ? 'bg-green-50 border-green-200' 
                      : isComplete
                      ? 'bg-white border-gray-200 opacity-60'
                      : 'bg-white border-gray-100 opacity-30'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isActive
                      ? 'bg-green-500 text-white'
                      : isComplete
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}>
                    {isComplete ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <StepIcon className={`w-6 h-6 ${isActive ? 'animate-pulse' : ''}`} />
                    )}
                  </div>
                  <p className={`flex-1 ${
                    isActive 
                      ? 'text-gray-900 font-semibold' 
                      : isComplete
                      ? 'text-gray-700'
                      : 'text-gray-500'
                  }`}>
                    {step.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          This will only take a moment...
        </p>
      </div>
    </div>
  )
}
