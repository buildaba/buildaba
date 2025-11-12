import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ProfileOnboarding() {
  const navigate = useNavigate()
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-lg border border-gray-200 shadow-md p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome to Build ABA!
            </h1>
            <p className="text-gray-600">
              {user?.email}
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <p className="text-gray-700 mb-4">
              Your account has been created successfully. The profile onboarding experience is coming soon.
            </p>
            <p className="text-sm text-gray-600">
              For now, you can start exploring revenue tracks, take the Track Finder quiz, and browse our tools and templates.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigate('/tracks')}
              className="w-full bg-accent text-gray-900 font-semibold py-3 rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md"
            >
              Explore Revenue Tracks
            </button>
            <button
              onClick={() => navigate('/quiz')}
              className="w-full bg-white border border-gray-200 text-gray-900 font-semibold py-3 rounded-lg hover:bg-gray-50 transition"
            >
              Take Track Finder Quiz
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full text-gray-600 font-medium py-3 hover:text-gray-900 transition"
            >
              Go to Homepage
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Profile setup and personalized recommendations coming soon
        </p>
      </div>
    </div>
  )
}
