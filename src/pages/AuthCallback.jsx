import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { intentManager } from '../contexts/AuthContext'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    let timeoutId = null

    const handleCallback = async () => {
      try {
        console.log('[AuthCallback] Starting callback handling...')
        console.log('[AuthCallback] Current URL:', window.location.href)
        
        // Wait a moment for Supabase to process the URL hash/tokens
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Check if we have a session after Supabase processes the tokens
        let { data: { session }, error: sessionError } = await supabase.auth.getSession()
        
        console.log('[AuthCallback] Session check:', {
          hasSession: !!session,
          error: sessionError?.message,
          userId: session?.user?.id
        })
        
        if (!session) {
          console.error('[AuthCallback] No session found after magic link, waiting for auth state change...')
          
          // Try to listen for auth state change as fallback
          session = await new Promise((resolve, reject) => {
            timeoutId = setTimeout(() => {
              console.error('[AuthCallback] Session timeout after 15 seconds')
              reject(new Error('Session timeout'))
            }, 15000)

            const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, newSession) => {
              console.log('[AuthCallback] Auth state changed:', event, !!newSession)
              if (newSession && mounted) {
                clearTimeout(timeoutId)
                subscription.unsubscribe()
                resolve(newSession)
              }
            })
          })
        }
        
        if (!mounted || !session) return

        console.log('[AuthCallback] Session established for user:', session.user.email)

        // Check for signup intent (e.g., quiz results)
        const intent = intentManager.getIntent()
        console.log('[AuthCallback] Intent found:', intent)

        if (intent === 'quiz_results') {
          // User just completed quiz, show loading animation then dashboard
          intentManager.clearIntent()
          console.log('[AuthCallback] Redirecting to quiz loading')
          navigate('/quiz/loading', { replace: true })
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
        if (mounted) {
          navigate('/', { replace: true })
        }
      }
    }

    handleCallback()

    return () => {
      mounted = false
      if (timeoutId) clearTimeout(timeoutId)
    }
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
