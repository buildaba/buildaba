import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getQuizResponses, saveQuizResponses, saveTrackScores } from '../lib/db/quiz'
import { calculateTrackScores, getQuizSummary } from '../utils/trackScoring'
import { ChevronLeft, Save, Check } from 'lucide-react'

const businessStageOptions = [
  { text: 'No clear idea yet - need to find the right model', value: 'exploring' },
  { text: 'Have an idea but haven\'t started', value: 'idea' },
  { text: 'Just starting to plan and research', value: 'planning' },
  { text: 'Ready to launch soon', value: 'launching' },
  { text: 'Already running, looking to grow', value: 'growing' }
]

const hoursPerWeekOptions = [
  { text: 'Less than 5 hours/week (side project)', value: '<5' },
  { text: '5-10 hours/week (serious side hustle)', value: '5-10' },
  { text: '10-20 hours/week (part-time focus)', value: '10-20' },
  { text: '20-30 hours/week (nearly full-time)', value: '20-30' },
  { text: '30+ hours/week (full-time commitment)', value: '30+' }
]

const budgetOptions = [
  { text: 'Minimal ($0-$500) - bootstrap with what I have', value: 'minimal' },
  { text: 'Low ($500-$2,000) - willing to invest a bit', value: 'low' },
  { text: 'Moderate ($2,000-$5,000) - serious investment', value: 'moderate' },
  { text: 'Significant ($5,000-$15,000) - ready to invest properly', value: 'significant' },
  { text: 'High ($15,000+) - all-in commitment', value: 'high' }
]

const incomeGoalOptions = [
  { text: '$1,000-$3,000/month extra income', value: 'extra' },
  { text: '$3,000-$6,000/month supplement current income', value: 'supplement' },
  { text: '$6,000-$10,000/month replace current salary', value: 'replace' },
  { text: '$10,000-$20,000/month significant growth', value: 'growth' },
  { text: '$20,000+/month build substantial business', value: 'substantial' }
]

const experienceLevelOptions = [
  { text: 'New BCBA (0-2 years certified)', value: 'new' },
  { text: 'Experienced BCBA (3-5 years)', value: 'experienced' },
  { text: 'Senior BCBA (6-10 years)', value: 'senior' },
  { text: 'Veteran BCBA (10+ years)', value: 'veteran' }
]

const constraintOptions = [
  { text: 'Insurance billing and reimbursement', value: 'insurance' },
  { text: 'Heavy regulatory and compliance requirements', value: 'compliance' },
  { text: 'Managing employees or contractors', value: 'employees' },
  { text: 'Direct client work (prefer consulting)', value: 'direct_clients' },
  { text: 'Sales and marketing to find clients', value: 'marketing' },
  { text: 'Significant upfront investment', value: 'investment' },
  { text: 'Ongoing continuing education requirements', value: 'education' }
]

const challengeOptions = [
  { text: 'Don\'t know which business model to choose', value: 'business_model' },
  { text: 'Limited time due to full-time job', value: 'limited_time' },
  { text: 'Lack of business/entrepreneurial experience', value: 'no_experience' },
  { text: 'Uncertainty about market demand', value: 'market_demand' },
  { text: 'Fear of leaving stable employment', value: 'fear_stability' },
  { text: 'Don\'t know how to find first clients', value: 'find_clients' },
  { text: 'Worried about financial viability', value: 'financial' }
]

export default function ProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  
  const [businessStage, setBusinessStage] = useState('')
  const [hoursPerWeek, setHoursPerWeek] = useState('')
  const [budget, setBudget] = useState('')
  const [incomeGoal, setIncomeGoal] = useState('')
  const [experienceLevel, setExperienceLevel] = useState('')
  const [constraints, setConstraints] = useState([])
  const [challenges, setChallenges] = useState([])

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    loadProfile()
  }, [user, navigate])

  async function loadProfile() {
    try {
      const responses = await getQuizResponses(user.id)
      
      if (responses) {
        setBusinessStage(responses.business_stage || '')
        setHoursPerWeek(responses.hours_per_week || '')
        setBudget(responses.budget || '')
        setIncomeGoal(responses.income_goal || '')
        setExperienceLevel(responses.experience_level || '')
        setConstraints(responses.constraints || [])
        setChallenges(responses.challenges || [])
      }
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    setSaved(false)

    try {
      const responses = {
        businessStage,
        hoursPerWeek,
        budget,
        incomeGoal,
        experienceLevel,
        constraints,
        challenges
      }

      await saveQuizResponses(user.id, responses)

      const quizAnswers = {
        1: { value: businessStage },
        2: { value: hoursPerWeek },
        3: { value: budget },
        4: { value: incomeGoal },
        5: constraints.map(c => ({ value: c })),
        6: challenges.map(c => ({ value: c })),
        7: { value: experienceLevel }
      }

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

      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Error saving profile:', error)
      alert('Error saving your preferences. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const toggleArrayValue = (array, setter, value, max = 3) => {
    if (array.includes(value)) {
      setter(array.filter(v => v !== value))
    } else {
      if (array.length < max) {
        setter([...array, value])
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/dashboard" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Business Profile</h1>
          <p className="text-gray-600 mt-2">Update your business preferences to get better track recommendations.</p>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span className="font-medium">Your preferences have been saved!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-8">
          {/* Business Stage */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Business Stage</h2>
            <p className="text-sm text-gray-600 mb-4">What stage is your business idea currently in?</p>
            <select
              value={businessStage}
              onChange={(e) => setBusinessStage(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            >
              <option value="">Select your business stage</option>
              {businessStageOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.text}
                </option>
              ))}
            </select>
          </div>

          {/* Time & Resources */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Time & Resources</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hours per week you can commit
                </label>
                <select
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                  required
                >
                  <option value="">Select hours per week</option>
                  {hoursPerWeekOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.text}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Starting budget
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                  required
                >
                  <option value="">Select your budget</option>
                  {budgetOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.text}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Goals */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Income Goal</h2>
            <p className="text-sm text-gray-600 mb-4">What is your primary income goal?</p>
            <select
              value={incomeGoal}
              onChange={(e) => setIncomeGoal(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            >
              <option value="">Select your income goal</option>
              {incomeGoalOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.text}
                </option>
              ))}
            </select>
          </div>

          {/* Experience */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">ABA Experience</h2>
            <p className="text-sm text-gray-600 mb-4">What best describes your ABA experience level?</p>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              required
            >
              <option value="">Select your experience level</option>
              {experienceLevelOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.text}
                </option>
              ))}
            </select>
          </div>

          {/* Constraints */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Business Constraints</h2>
            <p className="text-sm text-gray-600 mb-4">What business elements do NOT work for you? (Select up to 3)</p>
            <div className="space-y-2">
              {constraintOptions.map(option => (
                <label 
                  key={option.value}
                  className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                    constraints.includes(option.value)
                      ? 'bg-accent/10 border-accent'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={constraints.includes(option.value)}
                    onChange={() => toggleArrayValue(constraints, setConstraints, option.value, 3)}
                    className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                  />
                  <span className="text-gray-700">{option.text}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Selected: {constraints.length}/3
            </p>
          </div>

          {/* Challenges */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Challenges</h2>
            <p className="text-sm text-gray-600 mb-4">What are your top challenges? (Select up to 3)</p>
            <div className="space-y-2">
              {challengeOptions.map(option => (
                <label 
                  key={option.value}
                  className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                    challenges.includes(option.value)
                      ? 'bg-accent/10 border-accent'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={challenges.includes(option.value)}
                    onChange={() => toggleArrayValue(challenges, setChallenges, option.value, 3)}
                    className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
                  />
                  <span className="text-gray-700">{option.text}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Selected: {challenges.length}/3
            </p>
          </div>

          {/* Save Button */}
          <div className="flex items-center justify-between pt-4">
            <Link
              to="/dashboard"
              className="px-6 py-3 text-gray-700 hover:text-gray-900 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
