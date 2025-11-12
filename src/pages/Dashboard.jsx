import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { Bookmark, FileCheck, Award } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Dashboard() {
  const { user, profile, userTier } = useAuth()
  const navigate = useNavigate()
  const [quizResults, setQuizResults] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchQuizResults() {
      if (!user) {
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('user_activity')
        .select('*')
        .eq('user_id', user.id)
        .eq('activity_type', 'quiz_completed')
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching quiz results:', error)
      }

      if (data) {
        setQuizResults(data.metadata?.results)
      }

      setLoading(false)
    }

    fetchQuizResults()
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Sign in Required
            </h2>
            <p className="text-gray-600 mb-6">
              Please sign in to access your personalized dashboard
            </p>
            <button
              onClick={() => navigate('/quiz')}
              className="w-full bg-accent text-gray-900 font-semibold py-3 rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md mb-3"
            >
              Start with Track Finder Quiz
            </button>
            <Link 
              to="/"
              className="block text-sm text-accent-dark hover:underline"
            >
              Go to home page
            </Link>
          </div>
        </div>
      </div>
    )
  }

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
            {loading ? (
              <p className="text-gray-400">Loading...</p>
            ) : quizResults ? (
              <>
                <p className="text-sm text-gray-600 mb-3">
                  Top match: <span className="font-semibold text-gray-900">{quizResults[0]?.name}</span>
                </p>
                <Link 
                  to="/quiz/results"
                  className="text-sm text-accent-dark hover:underline"
                >
                  View full results →
                </Link>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold text-gray-900 mb-2">-</p>
                <Link 
                  to="/quiz"
                  className="text-sm text-accent-dark hover:underline"
                >
                  Take Track Finder quiz →
                </Link>
              </>
            )}
          </div>
        </div>

        {quizResults && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Your Top Revenue Track Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quizResults.slice(0, 3).map((track, index) => (
                <Link
                  key={track.slug}
                  to={`/tracks/${track.slug}`}
                  className="border border-gray-200 rounded-lg p-4 hover:border-accent hover:shadow-sm transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-semibold text-accent">#{index + 1} Match</span>
                    <span className="text-sm font-bold text-gray-900">{track.score}%</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{track.name}</h3>
                  <p className="text-xs text-gray-600">{track.category}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link 
                to="/quiz/results"
                className="text-sm text-accent-dark hover:underline font-medium"
              >
                View detailed analysis →
              </Link>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {quizResults ? 'Continue Exploring' : 'Your workspace is ready'}
          </h2>
          <p className="text-gray-600 mb-6">
            {quizResults 
              ? 'Dive deeper into your recommended tracks or explore more tools and templates.'
              : 'Start exploring revenue tracks, take the Track Finder quiz, or browse our curated tools and templates.'
            }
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
