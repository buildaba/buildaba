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
    if (user) {
      const quizDataJson = localStorage.getItem('quizAnswers')
      if (quizDataJson) {
        try {
          const quizData = JSON.parse(quizDataJson)
          if (!quizData.userId) {
            quizData.userId = user.id
            localStorage.setItem('quizAnswers', JSON.stringify(quizData))
          }
        } catch (error) {
          console.error('Error updating quiz data with user ID:', error)
        }
      }
    }
  }, [user])

  useEffect(() => {
    async function saveQuizData() {
      if (currentStep === steps.length - 1 && !dataSaved && user) {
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
          
          if (cachedUserId && cachedUserId !== user.id) {
            console.warn('Quiz data belongs to different user, clearing and redirecting...')
            localStorage.removeItem('quizAnswers')
            navigate('/quiz', { replace: true })
            return
          }
          
          if (!cachedUserId) {
            quizData.userId = user.id
            localStorage.setItem('quizAnswers', JSON.stringify(quizData))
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

            localStorage.removeItem('quizAnswers')
            setDataSaved(true)
          }
        } catch (error) {
          console.error('Error saving quiz data:', error)
          navigate('/dashboard', { replace: true })
        }
      }
    }

    saveQuizData()

    const timer = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
      } else {
        if (user) {
          navigate('/dashboard')
        } else {
          navigate('/quiz/signup')
        }
      }
    }, steps[currentStep].duration)

    return () => clearTimeout(timer)
  }, [currentStep, user, navigate, dataSaved])

  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-lg w-full">
        {/* Main Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
          <div className="text-center mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
              Calculating Your Blueprint
            </h2>
            <p className="text-sm text-gray-500">
              Analyzing your responses...
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
              <div 
                className="h-full bg-gray-900 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-400">Progress</span>
              <span className="text-xs font-medium text-gray-600">{Math.round(progress)}%</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {steps.map((step, index) => {
              const StepIcon = step.icon
              const isActive = index === currentStep
              const isComplete = index < currentStep
              
              return (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-md transition-all duration-500 ${
                    isActive 
                      ? 'bg-gray-50' 
                      : ''
                  }`}
                  style={{
                    opacity: isComplete ? 0.5 : isActive ? 1 : 0.3
                  }}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                    isActive
                      ? 'bg-gray-900 text-white'
                      : isComplete
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {isComplete ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <StepIcon className="w-4 h-4" strokeWidth={2} style={{
                        animation: isActive ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none'
                      }} />
                    )}
                  </div>
                  <p className={`flex-1 text-sm transition-all ${
                    isActive 
                      ? 'text-gray-900 font-medium' 
                      : isComplete
                      ? 'text-gray-600'
                      : 'text-gray-400'
                  }`}>
                    {step.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          This will only take a moment
        </p>
      </div>
    </div>
  )
}
