import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useEffect, useState } from 'react'
import { getQuizResponses, getTrackScores, getProgress } from '../lib/db/quiz'
import { User, Settings, LogOut } from 'lucide-react'

export default function DashboardLayout() {
  const { user, userTier, signOut } = useAuth()
  const location = useLocation()
  const [profile, setProfile] = useState(null)
  const [practiceModel, setPracticeModel] = useState(null)
  const [completion, setCompletion] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfileData()
  }, [user])

  async function loadProfileData() {
    if (!user) {
      setLoading(false)
      return
    }

    try {
      const [responses, scores, progress] = await Promise.all([
        getQuizResponses(user.id),
        getTrackScores(user.id),
        getProgress(user.id)
      ])

      if (responses) {
        setProfile({
          businessStage: responses.business_stage,
          experienceLevel: responses.experience_level
        })
      }

      if (scores) {
        setPracticeModel(scores.top_track)
      }

      if (progress) {
        setCompletion(progress.progress_percentage || 0)
      }
    } catch (error) {
      console.error('Error loading profile data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Left Sidebar - Profile Card */}
          <aside className="col-span-12 lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-8">
              {/* Avatar */}
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-gray-900" />
                </div>
              </div>

              {/* Name & Email */}
              <div className="text-center mb-6">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'BCBA'}
                </h3>
                <p className="text-sm text-gray-500 truncate">
                  {user?.email}
                </p>
              </div>

              {/* Practice Model */}
              {practiceModel && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Practice Model</p>
                  <p className="text-sm font-medium text-gray-900">{practiceModel}</p>
                </div>
              )}

              {/* Profile Completion */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-gray-500">Profile Complete</p>
                  <p className="text-xs font-semibold text-gray-900">{completion}%</p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-full bg-green-600 rounded-full transition-all"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              </div>

              {/* Edit Profile Button */}
              <Link
                to="/dashboard/profile"
                className={`block w-full text-center px-4 py-2 rounded-lg text-sm font-medium transition mb-3 ${
                  location.pathname === '/dashboard/profile'
                    ? 'bg-accent text-gray-900'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Settings className="w-4 h-4 inline-block mr-2" />
                Edit Profile
              </Link>

              {/* Tier Badge */}
              <div className={`text-center py-2 px-4 rounded-lg text-xs font-semibold mb-3 ${
                userTier === 'paid' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {userTier === 'paid' ? '✓ PAID MEMBER' : 'FREE TIER'}
              </div>

              {/* Sign Out */}
              <button
                onClick={signOut}
                className="w-full text-center px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition"
              >
                <LogOut className="w-4 h-4 inline-block mr-2" />
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="col-span-12 lg:col-span-9">
            <Outlet context={{ practiceModel, completion, profile }} />
          </main>
        </div>
      </div>
    </div>
  )
}
