import { useState } from 'react'
import { Link } from 'react-router-dom'

const questions = [
  {
    id: 1,
    question: 'What is your primary motivation for starting an independent practice?',
    options: [
      { text: 'More clinical autonomy', value: { TH: 3, SUP: 2, AS: 2 } },
      { text: 'Higher income potential', value: { PC: 3, OBM: 3, EDU: 2 } },
      { text: 'Work-life balance', value: { PC: 3, EDU: 3, SUP: 2 } },
      { text: 'Making broader impact', value: { EDU: 3, OBM: 2, PC: 2 } },
    ],
  },
  {
    id: 2,
    question: 'How do you feel about clinical compliance requirements?',
    options: [
      { text: 'I prefer to avoid them', value: { PC: 3, EDU: 3, OBM: 3 } },
      { text: 'Necessary but manageable', value: { SUP: 3, AS: 2 } },
      { text: 'I embrace the structure', value: { TH: 3, AS: 3 } },
      { text: 'Neutral - depends on the work', value: { SUP: 2, TH: 1 } },
    ],
  },
  {
    id: 3,
    question: 'What is your risk tolerance for business investments?',
    options: [
      { text: 'Very low - minimal startup costs', value: { PC: 3, EDU: 3 } },
      { text: 'Low to moderate', value: { SUP: 2, AS: 2 } },
      { text: 'Moderate - willing to invest', value: { TH: 2, OBM: 3 } },
      { text: 'High - ready for major investment', value: { OBM: 3, TH: 3 } },
    ],
  },
]

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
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
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-nonclinical rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Personalized Results</h1>
              <p className="text-gray-600">Based on your responses, here are your top 3 recommended tracks</p>
            </div>

            <div className="space-y-4 mb-8">
              {topTracks.map((track, index) => (
                <div key={track.code} className="border-2 border-primary rounded-lg p-6">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-2xl font-bold text-primary">#{index + 1}</span>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{track.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-600">Match Score:</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-32">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${(track.score / 9) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-primary">{Math.round((track.score / 9) * 100)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Link
                to="/tracks"
                className="block w-full bg-primary text-white text-center font-bold py-4 rounded-lg hover:bg-primary-600 transition"
              >
                Explore All Track Dashboards
              </Link>
              <button
                onClick={() => {
                  setCurrentQuestion(0)
                  setAnswers([])
                  setShowResults(false)
                }}
                className="block w-full bg-gray-100 text-gray-700 text-center font-bold py-4 rounded-lg hover:bg-gray-200 transition"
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
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {questions[currentQuestion].question}
            </h2>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full text-left p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-primary-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-primary rounded-full opacity-0 group-hover:opacity-100" />
                    </div>
                    <span className="text-gray-900 font-medium">{option.text}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
