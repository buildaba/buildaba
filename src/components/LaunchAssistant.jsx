import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Circle, ChevronRight, Rocket } from 'lucide-react'
import { getPracticeSetupProfile, getComplianceContent } from '../lib/db/launchAssistant'
import { useAuth } from '../contexts/AuthContext'

export default function LaunchAssistant() {
  const { user, profile } = useAuth()
  const [setupProfile, setSetupProfile] = useState(null)
  const [totalSteps, setTotalSteps] = useState(0)
  const [loading, setLoading] = useState(true)

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        if (user) {
          const data = await getPracticeSetupProfile(user.id)
          setSetupProfile(data)
        }

        const categories = ['llc_formation', 'banking', 'insurance', 'licensing', 'telehealth']
        const contentPromises = categories.map(cat => getComplianceContent(userState, cat))
        const results = await Promise.allSettled(contentPromises)
        
        let stepCount = 0
        let failedCount = 0
        results.forEach((result, idx) => {
          if (result.status === 'fulfilled' && result.value?.content_json?.steps) {
            stepCount += result.value.content_json.steps.length
          } else {
            failedCount++
            if (result.status === 'rejected') {
              console.warn(`Could not load ${categories[idx]} content for ${userState}:`, result.reason?.message || result.reason)
            }
          }
        })
        
        setTotalSteps(stepCount)
      } catch (error) {
        console.error('Error loading launch assistant data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user, userState])

  const completedSteps = setupProfile?.completed_steps?.length || 0
  const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
            <Rocket className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Practice Launch Assistant</h3>
            <p className="text-sm text-gray-500">{userState} Setup Guide</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium text-gray-900">{completedSteps} of {totalSteps}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {!user && (
          <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-4">
            <p className="mb-2">Sign up to save your progress and get personalized setup guidance.</p>
          </div>
        )}

        {user && completedSteps === 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Circle className="w-4 h-4 text-gray-400" />
              <span>Form your LLC</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Circle className="w-4 h-4 text-gray-400" />
              <span>Set up business banking</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Circle className="w-4 h-4 text-gray-400" />
              <span>Get insurance coverage</span>
            </div>
          </div>
        )}

        {user && completedSteps > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-green-700">{completedSteps} steps completed</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Circle className="w-4 h-4 text-gray-400" />
              <span>{totalSteps - completedSteps} steps remaining</span>
            </div>
          </div>
        )}

        <Link
          to="/launch-assistant"
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-medium rounded-lg transition-colors"
        >
          <span>{user ? 'Continue Setup' : 'View Setup Guide'}</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
