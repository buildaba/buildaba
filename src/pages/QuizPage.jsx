import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth, intentManager } from '../contexts/AuthContext'
import SignupModal from '../components/SignupModal'

const questions = [
  {
    id: 1,
    question: 'What matters most as you consider going independent?',
    options: [
      { text: 'More control over my clinical approach and caseload', value: { TH: 3, SUP: 2, AS: 2 } },
      { text: 'Replacing my W-2 income without burning out', value: { PC: 3, OBM: 3, EDU: 2 } },
      { text: 'Flexible schedule that fits my life outside work', value: { PC: 3, EDU: 3, SUP: 2 } },
      { text: 'Teaching and training other BCBAs or professionals', value: { EDU: 3, OBM: 2, PC: 2 } },
    ],
  },
  {
    id: 2,
    question: 'How do you feel about insurance credentialing and payer compliance?',
    options: [
      { text: 'I want to avoid insurance entirely (direct-pay models)', value: { PC: 3, EDU: 3, OBM: 3 } },
      { text: 'Willing to navigate credentialing if it means stable revenue', value: { SUP: 3, AS: 2 } },
      { text: 'I prefer the structure of Medicaid/insurance billing', value: { TH: 3, AS: 3 } },
      { text: 'Open to both - depends on the revenue model', value: { SUP: 2, TH: 1 } },
    ],
  },
  {
    id: 3,
    question: 'How much startup capital can you invest before seeing revenue?',
    options: [
      { text: 'Under $2K (LLC, liability insurance, basic tools only)', value: { PC: 3, EDU: 3 } },
      { text: '$2K-$5K (add business banking, website, simple EMR)', value: { SUP: 2, AS: 2 } },
      { text: '$5K-$10K (professional EMR, credentialing, clinic setup)', value: { TH: 2, OBM: 3 } },
      { text: 'Over $10K (full clinic build-out, staff, equipment)', value: { OBM: 3, TH: 3 } },
    ],
  },
]

export default function QuizPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [showSignupModal, setShowSignupModal] = useState(false)

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Store quiz answers before prompting signup or showing results
      localStorage.setItem('quizAnswers', JSON.stringify(newAnswers))
      
      // If user is authenticated, go to results page immediately
      if (user) {
        navigate('/quiz/results')
      } else {
        // Set intent for post-signup redirect, then prompt signup
        intentManager.setIntent('quiz_results')
        setShowSignupModal(true)
      }
    }
  }

  const handleSignupComplete = () => {
    setShowSignupModal(false)
    // User will be redirected via AuthCallback → ProfileOnboarding → QuizResults
  }

  const calculateResults = () => {
    const scores = { PC: 0, EDU: 0, OBM: 0, TH: 0, SUP: 0, AS: 0 }
    
    answers.forEach(answer => {
      Object.entries(answer.value).forEach(([track, points]) => {
        scores[track] = (scores[track] || 0) + points
      })
    })

    const trackNames = {
      PC: 'Parent/Caregiver Coaching',
      EDU: 'Educator Professional Development',
      OBM: 'OBM/Clinic Operations Consulting',
      TH: 'Clinical Therapy',
      SUP: 'Clinical Supervision',
      AS: 'Assessment Services',
    }

    const sortedTracks = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([code, score]) => ({ code, name: trackNames[code], score }))

    return sortedTracks
  }

  if (showResults) {
    const topTracks = calculateResults()

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Recommended Tracks</h1>
              <p className="text-gray-600">Based on your responses, here are your top 3 matches</p>
            </div>

            <div className="space-y-3 mb-8">
              {topTracks.map((track, index) => (
                <div key={track.code} className="border border-gray-200 rounded-lg p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl font-bold text-accent">#{index + 1}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{track.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-accent h-2 rounded-full" 
                            style={{ width: `${(track.score / 9) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-accent">{Math.round((track.score / 9) * 100)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Link
                to="/tracks"
                className="block w-full bg-accent text-white text-center font-semibold py-3 rounded-md hover:bg-accent-dark transition"
              >
                Explore All Tracks
              </Link>
              <button
                onClick={() => {
                  setCurrentQuestion(0)
                  setAnswers([])
                  setShowResults(false)
                }}
                className="block w-full bg-white text-gray-700 border border-gray-300 text-center font-medium py-3 rounded-md hover:bg-gray-50 transition"
              >
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {questions[currentQuestion].question}
              </h2>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-accent hover:bg-gray-50 transition"
                  >
                    <span className="text-gray-900">{option.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <SignupModal 
        isOpen={showSignupModal}
        onClose={handleSignupComplete}
        featureName="your personalized track recommendations and compliance roadmap"
      />
    </>
  )
}
