import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { intentManager } from '../contexts/AuthContext'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        console.log('[AuthCallback] Starting callback handling...')
        
        // Get the OAuth code from URL
        const hashParams = new URLSearchParams(window.location.hash.substring(1))
        const searchParams = new URLSearchParams(window.location.search)
        const code = hashParams.get('code') || searchParams.get('code')
        
        console.log('[AuthCallback] Code found:', !!code)
        
        let session = null
        
        if (code) {
          // Exchange code for session
          const { data: { session: newSession }, error } = await supabase.auth.exchangeCodeForSession(code)
          
          if (error) {
            console.error('[AuthCallback] Error exchanging code:', error)
            navigate('/', { replace: true })
            return
          }
          session = newSession
        } else {
          // Fallback: get current session
          const { data: { session: currentSession }, error } = await supabase.auth.getSession()
          
          if (error) {
            console.error('[AuthCallback] Error getting session:', error)
            navigate('/', { replace: true })
            return
          }
          session = currentSession
        }

        if (!session) {
          console.log('[AuthCallback] No session found, redirecting home')
          navigate('/', { replace: true })
          return
        }

        console.log('[AuthCallback] Session established for user:', session.user.email)

        // Check for signup intent (e.g., quiz results)
        const intent = intentManager.getIntent()
        console.log('[AuthCallback] Intent found:', intent)

        if (intent === 'quiz_results') {
          // User was trying to view quiz results
          intentManager.clearIntent()
          console.log('[AuthCallback] Redirecting to quiz results')
          navigate('/quiz/results', { replace: true })
          return
        }

        // Check if user needs onboarding (wait a bit for profile creation trigger)
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('bcba_cert_number, employment_status')
          .eq('id', session.user.id)
          .maybeSingle()

        console.log('[AuthCallback] Profile check:', { 
          found: !!profile, 
          hasBCBA: !!profile?.bcba_cert_number,
          error: profileError?.message 
        })

        if (!profile || !profile.bcba_cert_number) {
          console.log('[AuthCallback] Redirecting to onboarding')
          navigate('/profile/onboarding', { replace: true })
        } else {
          console.log('[AuthCallback] Redirecting to dashboard')
          navigate('/dashboard', { replace: true })
        }
      } catch (error) {
        console.error('[AuthCallback] Unexpected error:', error)
        navigate('/', { replace: true })
      }
    }

    handleCallback()
  }, [navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
        <p className="text-gray-600">Completing sign in...</p>
      </div>
    </div>
  )
}
