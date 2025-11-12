import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

// Intent manager for post-signup redirects
export const intentManager = {
  setIntent: (intent) => {
    localStorage.setItem('signup_intent', intent)
  },
  getIntent: () => {
    return localStorage.getItem('signup_intent')
  },
  clearIntent: () => {
    localStorage.removeItem('signup_intent')
  }
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [userTier, setUserTier] = useState('free')
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    let mounted = true

    async function initializeAuth() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        
        if (mounted) {
          if (session?.user) {
            setUser(session.user)
            setIsAuthenticated(true)
            await fetchUserProfile(session.user.id)
          }
          setLoading(false)
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
        if (mounted) {
          setLoading(false)
        }
      }
    }

    initializeAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return

      if (session?.user) {
        setUser(session.user)
        setIsAuthenticated(true)
        await fetchUserProfile(session.user.id)
      } else {
        setUser(null)
        setProfile(null)
        setUserTier('free')
        setIsAuthenticated(false)
      }
      setLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function fetchUserProfile(userId) {
    try {
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (profileError) {
        console.error('Error fetching profile:', profileError)
        return
      }

      setProfile(profileData)

      const { data: membershipData, error: membershipError } = await supabase
        .from('memberships')
        .select('tier')
        .eq('user_id', userId)
        .eq('status', 'active')
        .order('started_at', { ascending: false })
        .limit(1)
        .single()

      if (membershipError && membershipError.code !== 'PGRST116') {
        console.error('Error fetching membership:', membershipError)
      }

      if (membershipData) {
        setUserTier(membershipData.tier)
      } else {
        setUserTier('free')
      }
    } catch (error) {
      console.error('Error in fetchUserProfile:', error)
    }
  }

  async function signUpWithEmail(email, password, fullName) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: fullName
          }
        }
      })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error signing up:', error)
      return { data: null, error }
    }
  }

  async function signInWithEmail(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error signing in:', error)
      return { data: null, error }
    }
  }

  async function signInWithGoogle() {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          flowType: 'pkce'
        }
      })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error signing in with Google:', error)
      return { data: null, error }
    }
  }

  async function signInWithOTP(email) {
    try {
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error sending OTP:', error)
      return { data: null, error }
    }
  }

  async function verifyOTP(email, token) {
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'email'
      })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Error verifying OTP:', error)
      return { data: null, error }
    }
  }

  async function signOut() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      setUser(null)
      setProfile(null)
      setUserTier('free')
      setIsAuthenticated(false)
      
      localStorage.removeItem('quizAnswers')
      intentManager.clearIntent()
      
      window.location.href = '/login'
      
      return { error: null }
    } catch (error) {
      console.error('Error signing out:', error)
      return { error }
    }
  }

  async function updateProfile(updates) {
    if (!user) return { error: new Error('No user logged in') }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single()

      if (error) throw error
      
      setProfile(data)
      return { data, error: null }
    } catch (error) {
      console.error('Error updating profile:', error)
      return { data: null, error }
    }
  }

  const handleSignup = signInWithGoogle
  
  const handleUpgrade = async () => {
    console.log('Upgrade functionality will be implemented with Stripe integration')
  }

  const handleLogout = signOut

  const value = {
    user,
    profile,
    isAuthenticated,
    userTier,
    loading,
    authLoading: loading,
    signUpWithEmail,
    signInWithEmail,
    signInWithGoogle,
    signInWithOTP,
    verifyOTP,
    signOut,
    updateProfile,
    fetchUserProfile,
    handleSignup,
    handleUpgrade,
    handleLogout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
