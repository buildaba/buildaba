import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Bookmark, FileCheck, Award } from 'lucide-react'

export default function Dashboard() {
  const { user, profile, userTier } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {profile?.full_name || user?.email?.split('@')[0]}
          </h1>
          <p className="text-gray-600">
            Your personalized BCBA practice dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Membership</h3>
              <Award className="w-5 h-5 text-gray-400" />
            </div>
            <div className="mb-2">
              <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${
                userTier === 'paid' 
                  ? 'bg-accent text-gray-900' 
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {userTier === 'paid' ? 'Premium' : 'Free'}
              </span>
            </div>
            {userTier === 'free' && (
              <Link 
                to="/pricing"
                className="text-sm text-accent-dark hover:underline"
              >
                Upgrade to access all templates →
              </Link>
            )}
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Bookmarked Tracks</h3>
              <Bookmark className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">0</p>
            <Link 
              to="/tracks"
              className="text-sm text-accent-dark hover:underline"
            >
              Explore revenue tracks →
            </Link>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Quiz Results</h3>
              <FileCheck className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">-</p>
            <Link 
              to="/quiz"
              className="text-sm text-accent-dark hover:underline"
              >
              Take Track Finder quiz →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Your workspace is ready
          </h2>
          <p className="text-gray-600 mb-6">
            Start exploring revenue tracks, take the Track Finder quiz, or browse our curated tools and templates.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link 
              to="/tracks"
              className="bg-accent text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md"
            >
              Explore Revenue Tracks
            </Link>
            <Link 
              to="/quiz"
              className="bg-white border border-gray-200 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition"
            >
              Take Track Finder Quiz
            </Link>
            <Link 
              to="/tools"
              className="bg-white border border-gray-200 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition"
            >
              Browse Tools
            </Link>
            <Link 
              to="/templates"
              className="bg-white border border-gray-200 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition"
            >
              View Templates
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Bookmarks, quiz history, and personalized recommendations coming soon</p>
        </div>
      </div>
    </div>
  )
}
