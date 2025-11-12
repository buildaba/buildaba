import { X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import OTPVerificationModal from './OTPVerificationModal'

export default function SignInModal({ isOpen, onClose, onSignUpClick }) {
  const { signInWithEmail, signInWithGoogle, signInWithOTP } = useAuth()
  const [view, setView] = useState('main')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)
  
  if (!isOpen) return null

  const handleGoogleSignin = async () => {
    setError(null)
    setLoading(true)

    try {
      const { error } = await signInWithGoogle()
      
      if (error) {
        setError(error.message)
        setLoading(false)
      }
    } catch (err) {
      setError(err.message || 'An error occurred with Google sign in')
      setLoading(false)
    }
  }

  const handleSendOTP = async (e) => {
    e.preventDefault()
    if (!email) {
      setError('Please enter your email')
      return
    }

    setError(null)
    setMessage(null)
    setLoading(true)

    try {
      const { error } = await signInWithOTP(email)
      
      if (error) {
        setError(error.message)
      } else {
        setView('otp')
      }
    } catch (err) {
      setError(err.message || 'An error occurred sending the code')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordSignin = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const { error } = await signInWithEmail(email, password)
      
      if (error) {
        setError(error.message)
      } else {
        onClose()
      }
    } catch (err) {
      setError(err.message || 'An error occurred during sign in')
    } finally {
      setLoading(false)
    }
  }

  const resetAndClose = () => {
    setTimeout(() => {
      setView('main')
      setEmail('')
      setPassword('')
      setError(null)
      setMessage(null)
    }, 200)
    onClose()
  }

  if (view === 'otp') {
    return (
      <OTPVerificationModal
        isOpen={isOpen}
        onClose={resetAndClose}
        email={email}
        onBack={() => setView('main')}
      />
    )
  }

  if (view === 'password') {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div 
          className="absolute inset-0 bg-white/95 backdrop-blur-sm"
          onClick={resetAndClose}
        />
        
        <div className="relative bg-white border border-gray-100 rounded-2xl shadow-lg max-w-md w-full p-8">
          <button
            onClick={resetAndClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Sign in with Password
            </h2>
            <p className="text-gray-600 text-sm">
              Enter your email and password
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handlePasswordSignin}>
            <div>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <button 
            onClick={() => setView('main')}
            className="w-full text-center text-sm text-gray-600 hover:text-gray-900 hover:underline mt-4"
          >
            ← Back to other options
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-white/95 backdrop-blur-sm"
        onClick={resetAndClose}
      />
      
      <div className="relative bg-white border border-gray-100 rounded-2xl shadow-lg max-w-md w-full p-8">
        <button
          onClick={resetAndClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back!
          </h2>
          <p className="text-gray-600 text-sm">
            Sign in with your email - we'll send you a magic link, or use your password if you've set one up.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
            {message}
          </div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleGoogleSignin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-white text-gray-500">Or</span>
            </div>
          </div>

          <form onSubmit={handleSendOTP} className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send One-Time Code'}
            </button>
          </form>

          <button 
            onClick={() => setView('password')}
            className="w-full text-center py-3 border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
          >
            Sign in with Password
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{' '}
          <button 
            onClick={() => {
              resetAndClose()
              if (onSignUpClick) onSignUpClick()
            }}
            className="text-indigo-600 font-semibold hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  )
}
