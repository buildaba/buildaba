import { X } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

export default function SignupModal({ isOpen, onClose, featureName, onSignInClick }) {
  const { signUpWithEmail } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  if (!isOpen) return null

  const handleSignup = async (e) => {
    e.preventDefault()
    
    if (!email || !password || !confirmPassword || !fullName) {
      setError('Please fill in all fields')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setError(null)
    setLoading(true)

    // Add timeout protection (30 seconds)
    const timeoutId = setTimeout(() => {
      setLoading(false)
      setError('Signup is taking too long. Please check your internet connection and try again.')
    }, 30000)

    try {
      // Sign up with Supabase
      const { data, error: signupError} = await signUpWithEmail(email, password, fullName)
      
      clearTimeout(timeoutId)
      
      if (signupError) {
        setError(signupError.message)
        setLoading(false)
        return
      }

      if (!data?.user) {
        setError('Signup failed. Please try again.')
        setLoading(false)
        return
      }

      const userId = data.user.id

      // Create profile
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          email: email,
          full_name: fullName
        })

      if (profileError) {
        console.error('Error creating profile:', profileError)
        console.error('Profile error details:', JSON.stringify(profileError, null, 2))
        // Don't block signup - let them complete profile in onboarding
        console.warn('Profile creation failed, but continuing to onboarding...')
      }

      // Create membership
      const { error: membershipError } = await supabase
        .from('memberships')
        .insert({
          user_id: userId,
          tier: 'free',
          status: 'active'
        })

      if (membershipError) {
        console.error('Error creating membership:', membershipError)
        console.error('Membership error details:', JSON.stringify(membershipError, null, 2))
        // Don't block signup - let them use app with free tier assumed
        console.warn('Membership creation failed, but continuing to onboarding...')
      }

      // Success! Clear loading state, close modal, and navigate to onboarding
      // Even if profile/membership creation failed, user is authenticated and can complete setup
      setLoading(false)
      onClose()
      navigate('/profile/onboarding')
    } catch (err) {
      clearTimeout(timeoutId)
      console.error('Signup error:', err)
      setError(err.message || 'An error occurred during signup')
      setLoading(false)
    }
  }

  const resetAndClose = () => {
    setTimeout(() => {
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setFullName('')
      setError(null)
    }, 200)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
            Sign up for a free account
          </h2>
          <p className="text-gray-600 text-sm">
            Full access to track intelligence and business tools
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-3">
          <input
            type="text"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />

          <input
            type="password"
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <button 
            onClick={() => {
              resetAndClose()
              if (onSignInClick) onSignInClick()
            }}
            className="text-indigo-600 font-semibold hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  )
}
