import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { intentManager } from '../contexts/AuthContext'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    let timeout

    const handleCallback = async () => {
      try {
        console.log('[AuthCallback] Page loaded, URL:', window.location.href)
        console.log('[AuthCallback] Hash present:', !!window.location.hash)
        console.log('[AuthCallback] Query params:', window.location.search)
        
        // Set a timeout to prevent infinite waiting
        timeout = setTimeout(() => {
          if (mounted) {
            console.error('[AuthCallback] ✗ Timeout: No auth event after 15 seconds')
            console.error('[AuthCallback] Possible issues:')
            console.error('  1. Redirect URL not whitelisted in Supabase')
            console.error('  2. Supabase credentials incorrect')
            console.error('  3. Network/CORS issue preventing token exchange')
            navigate('/', { replace: true })
          }
        }, 15000)
        
        // Listen for auth state change instead of polling
        console.log('[AuthCallback] Waiting for authentication...')
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
          if (!mounted) return
          
          console.log('[AuthCallback] Auth event:', event, session?.user?.email || 'no session')
          
          if (event === 'SIGNED_IN' && session) {
            console.log('[AuthCallback] ✓ Authentication successful for:', session.user.email)
            
            clearTimeout(timeout)
            subscription.unsubscribe()

            // Update any unauthenticated quiz data with the new user ID
            const quizDataJson = localStorage.getItem('quizAnswers')
            if (quizDataJson) {
              try {
                const quizData = JSON.parse(quizDataJson)
                if (!quizData.userId || quizData.userId === null) {
                  console.log('[AuthCallback] Associating quiz data with newly authenticated user')
                  quizData.userId = session.user.id
                  localStorage.setItem('quizAnswers', JSON.stringify(quizData))
                }
              } catch (e) {
                console.error('[AuthCallback] Error updating quiz data userId:', e)
              }
            }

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
          } else if (event === 'TOKEN_REFRESHED') {
            console.log('[AuthCallback] Token refreshed, waiting for SIGNED_IN event')
          }
        })
      } catch (error) {
        console.error('[AuthCallback] Unexpected error:', error)
        if (mounted) {
          clearTimeout(timeout)
          navigate('/', { replace: true })
        }
      }
    }

    handleCallback()

    return () => {
      mounted = false
      clearTimeout(timeout)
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
