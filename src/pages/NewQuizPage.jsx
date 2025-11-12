import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, intentManager } from '../contexts/AuthContext'
import SignupModal from '../components/SignupModal'

const questions = [
  {
    id: 1,
    question: 'What state will you primarily practice in?',
    type: 'single',
    options: [
      { text: 'Alabama', value: 'AL', scores: {} },
      { text: 'Alaska', value: 'AK', scores: {} },
      { text: 'Arizona', value: 'AZ', scores: {} },
      { text: 'Arkansas', value: 'AR', scores: {} },
      { text: 'California', value: 'CA', scores: {} },
      { text: 'Colorado', value: 'CO', scores: {} },
      { text: 'Connecticut', value: 'CT', scores: {} },
      { text: 'Delaware', value: 'DE', scores: {} },
      { text: 'Florida', value: 'FL', scores: {} },
      { text: 'Georgia', value: 'GA', scores: {} },
      { text: 'Hawaii', value: 'HI', scores: {} },
      { text: 'Idaho', value: 'ID', scores: {} },
      { text: 'Illinois', value: 'IL', scores: {} },
      { text: 'Indiana', value: 'IN', scores: {} },
      { text: 'Iowa', value: 'IA', scores: {} },
      { text: 'Kansas', value: 'KS', scores: {} },
      { text: 'Kentucky', value: 'KY', scores: {} },
      { text: 'Louisiana', value: 'LA', scores: {} },
      { text: 'Maine', value: 'ME', scores: {} },
      { text: 'Maryland', value: 'MD', scores: {} },
      { text: 'Massachusetts', value: 'MA', scores: {} },
      { text: 'Michigan', value: 'MI', scores: {} },
      { text: 'Minnesota', value: 'MN', scores: {} },
      { text: 'Mississippi', value: 'MS', scores: {} },
      { text: 'Missouri', value: 'MO', scores: {} },
      { text: 'Montana', value: 'MT', scores: {} },
      { text: 'Nebraska', value: 'NE', scores: {} },
      { text: 'Nevada', value: 'NV', scores: {} },
      { text: 'New Hampshire', value: 'NH', scores: {} },
      { text: 'New Jersey', value: 'NJ', scores: {} },
      { text: 'New Mexico', value: 'NM', scores: {} },
      { text: 'New York', value: 'NY', scores: {} },
      { text: 'North Carolina', value: 'NC', scores: {} },
      { text: 'North Dakota', value: 'ND', scores: {} },
      { text: 'Ohio', value: 'OH', scores: {} },
      { text: 'Oklahoma', value: 'OK', scores: {} },
      { text: 'Oregon', value: 'OR', scores: {} },
      { text: 'Pennsylvania', value: 'PA', scores: {} },
      { text: 'Rhode Island', value: 'RI', scores: {} },
      { text: 'South Carolina', value: 'SC', scores: {} },
      { text: 'South Dakota', value: 'SD', scores: {} },
      { text: 'Tennessee', value: 'TN', scores: {} },
      { text: 'Texas', value: 'TX', scores: {} },
      { text: 'Utah', value: 'UT', scores: {} },
      { text: 'Vermont', value: 'VT', scores: {} },
      { text: 'Virginia', value: 'VA', scores: {} },
      { text: 'Washington', value: 'WA', scores: {} },
      { text: 'West Virginia', value: 'WV', scores: {} },
      { text: 'Wisconsin', value: 'WI', scores: {} },
      { text: 'Wyoming', value: 'WY', scores: {} }
    ]
  },
  {
    id: 2,
    question: 'What stage is your business idea currently in?',
    type: 'single',
    options: [
      { text: 'No clear idea yet - need to find the right model', value: 'exploring', scores: { PC: 1, EDU: 1, OBM: 1, TH: 1, SUP: 1, AS: 1 } },
      { text: 'Have an idea but haven\'t started', value: 'idea', scores: { PC: 2, EDU: 2, OBM: 1 } },
      { text: 'Just starting to plan and research', value: 'planning', scores: { TH: 2, SUP: 2, AS: 2 } },
      { text: 'Ready to launch soon', value: 'launching', scores: { PC: 3, EDU: 3, OBM: 2 } },
      { text: 'Already running, looking to grow', value: 'growing', scores: { OBM: 3, TH: 3, SUP: 3 } }
    ]
  },
  {
    id: 3,
    question: 'How many hours per week can you realistically commit to your BCBA business?',
    type: 'single',
    options: [
      { text: 'Less than 5 hours/week (side project)', value: '<5', scores: { PC: 3, EDU: 3 } },
      { text: '5-10 hours/week (serious side hustle)', value: '5-10', scores: { PC: 2, EDU: 2, SUP: 1 } },
      { text: '10-20 hours/week (part-time focus)', value: '10-20', scores: { SUP: 2, AS: 2, TH: 1 } },
      { text: '20-30 hours/week (nearly full-time)', value: '20-30', scores: { TH: 3, AS: 3, OBM: 2 } },
      { text: '30+ hours/week (full-time commitment)', value: '30+', scores: { TH: 3, AS: 3, OBM: 3 } }
    ]
  },
  {
    id: 4,
    question: 'What is your starting budget for launching your BCBA business?',
    type: 'single',
    options: [
      { text: 'Minimal ($0-$500) - bootstrap with what I have', value: 'minimal', scores: { PC: 3, EDU: 3, SUP: 2 } },
      { text: 'Low ($500-$2,000) - willing to invest a bit', value: 'low', scores: { PC: 2, EDU: 2, OBM: 1 } },
      { text: 'Moderate ($2,000-$5,000) - serious investment', value: 'moderate', scores: { TH: 2, AS: 2, OBM: 2 } },
      { text: 'Significant ($5,000-$15,000) - ready to invest properly', value: 'significant', scores: { TH: 3, AS: 3, OBM: 3 } },
      { text: 'High ($15,000+) - all-in commitment', value: 'high', scores: { TH: 3, AS: 3, OBM: 3 } }
    ]
  },
  {
    id: 5,
    question: 'What is your primary income goal?',
    type: 'single',
    options: [
      { text: '$1,000-$3,000/month extra income', value: 'extra', scores: { PC: 3, EDU: 3 } },
      { text: '$3,000-$6,000/month supplement current income', value: 'supplement', scores: { PC: 2, EDU: 2, SUP: 2 } },
      { text: '$6,000-$10,000/month replace current salary', value: 'replace', scores: { TH: 2, SUP: 3, AS: 2 } },
      { text: '$10,000-$20,000/month significant growth', value: 'growth', scores: { TH: 3, AS: 3, OBM: 2 } },
      { text: '$20,000+/month build substantial business', value: 'substantial', scores: { OBM: 3, TH: 3, AS: 3 } }
    ]
  },
  {
    id: 6,
    question: 'What business elements do NOT work for you? (Select up to 3)',
    type: 'multiple',
    maxSelections: 3,
    options: [
      { text: 'Insurance billing and reimbursement', value: 'insurance', impacts: { TH: -2, AS: -1 } },
      { text: 'Heavy regulatory and compliance requirements', value: 'compliance', impacts: { TH: -2, AS: -2 } },
      { text: 'Managing employees or contractors', value: 'employees', impacts: { OBM: -2, TH: -1 } },
      { text: 'Direct client work (prefer consulting)', value: 'direct_clients', impacts: { TH: -3, SUP: -2, AS: -2 } },
      { text: 'Sales and marketing to find clients', value: 'marketing', impacts: { PC: -1, EDU: -1 } },
      { text: 'Significant upfront investment', value: 'investment', impacts: { TH: -2, AS: -2, OBM: -2 } },
      { text: 'Ongoing continuing education requirements', value: 'education', impacts: { TH: -1, SUP: -1 } }
    ]
  },
  {
    id: 7,
    question: 'What are your top challenges? (Select up to 3)',
    type: 'multiple',
    maxSelections: 3,
    options: [
      { text: 'Don\'t know which business model to choose', value: 'business_model', boosts: { PC: 1, EDU: 1, OBM: 1 } },
      { text: 'Limited time due to full-time job', value: 'limited_time', boosts: { PC: 2, EDU: 2 } },
      { text: 'Lack of business/entrepreneurial experience', value: 'no_experience', boosts: { PC: 1, EDU: 1 } },
      { text: 'Uncertainty about market demand', value: 'market_demand', boosts: { OBM: 1 } },
      { text: 'Fear of leaving stable employment', value: 'fear_stability', boosts: { SUP: 1 } },
      { text: 'Don\'t know how to find first clients', value: 'find_clients', boosts: { PC: 1, EDU: 1 } },
      { text: 'Worried about financial viability', value: 'financial', boosts: { OBM: 1 } }
    ]
  },
  {
    id: 8,
    question: 'What best describes your ABA experience level?',
    type: 'single',
    options: [
      { text: 'New BCBA (0-2 years certified)', value: 'new', scores: { PC: 2, EDU: 2, SUP: 1 } },
      { text: 'Experienced BCBA (3-5 years)', value: 'experienced', scores: { TH: 2, SUP: 2, AS: 2 } },
      { text: 'Senior BCBA (6-10 years)', value: 'senior', scores: { TH: 3, SUP: 3, AS: 3, OBM: 2 } },
      { text: 'Veteran BCBA (10+ years)', value: 'veteran', scores: { OBM: 3, SUP: 3, AS: 3 } }
    ]
  }
]

export default function NewQuizPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [multiSelectAnswers, setMultiSelectAnswers] = useState([])
  const [showSignupModal, setShowSignupModal] = useState(false)

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleSingleAnswer = (option) => {
    const newAnswers = {
      ...answers,
      [question.id]: option
    }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
        setMultiSelectAnswers([])
      }, 200)
    } else {
      finishQuiz(newAnswers)
    }
  }

  const handleMultiSelect = (option) => {
    const isSelected = multiSelectAnswers.some(a => a.value === option.value)
    
    if (isSelected) {
      setMultiSelectAnswers(multiSelectAnswers.filter(a => a.value !== option.value))
    } else {
      if (multiSelectAnswers.length < question.maxSelections) {
        setMultiSelectAnswers([...multiSelectAnswers, option])
      }
    }
  }

  const handleMultiContinue = () => {
    const newAnswers = {
      ...answers,
      [question.id]: multiSelectAnswers
    }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setMultiSelectAnswers([])
    } else {
      finishQuiz(newAnswers)
    }
  }

  const finishQuiz = (finalAnswers) => {
    const quizData = {
      answers: finalAnswers,
      userId: user?.id || null,
      timestamp: Date.now()
    }
    localStorage.setItem('quizAnswers', JSON.stringify(quizData))
    
    if (user) {
      navigate('/quiz/loading')
    } else {
      intentManager.setIntent('quiz_results')
      setShowSignupModal(true)
    }
  }

  const canContinue = question.type === 'multiple' ? multiSelectAnswers.length > 0 : false

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-2">
        <div 
          className="h-full bg-green-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress Text */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-green-600 font-semibold">{Math.round(progress)}% Complete</span>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = question.type === 'multiple'
                ? multiSelectAnswers.some(a => a.value === option.value)
                : false

              return (
                <button
                  key={option.value}
                  onClick={() => question.type === 'single' ? handleSingleAnswer(option) : handleMultiSelect(option)}
                  className={`w-full text-left p-4 border rounded-lg transition ${
                    isSelected
                      ? 'bg-accent border-accent text-gray-900'
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {question.type === 'multiple' && (
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        isSelected ? 'bg-gray-900 border-gray-900' : 'border-gray-300'
                      }`}>
                        {isSelected && (
                          <svg className="w-3 h-3 text-accent" fill="currentColor" viewBox="0 0 12 12">
                            <path d="M4.5 8.5L1.5 5.5L2.2 4.8L4.5 7.1L9.8 1.8L10.5 2.5L4.5 8.5Z"/>
                          </svg>
                        )}
                      </div>
                    )}
                    <span className={`flex-1 ${isSelected ? 'font-semibold' : ''}`}>
                      {option.text}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {question.type === 'multiple' && (
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {multiSelectAnswers.length} of {question.maxSelections} selected
              </p>
              <button
                onClick={handleMultiContinue}
                disabled={!canContinue}
                className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      </div>

      <SignupModal 
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        featureName="Your BCBA Blueprint"
      />
    </div>
  )
}
