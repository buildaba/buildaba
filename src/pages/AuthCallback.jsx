import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { intentManager } from '../contexts/AuthContext'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true

    const handleCallback = async () => {
      try {
        console.log('[AuthCallback] Page loaded, URL:', window.location.href)
        console.log('[AuthCallback] Hash present:', !!window.location.hash)
        console.log('[AuthCallback] Query params:', window.location.search)
        
        // Supabase with detectSessionInUrl:true automatically processes tokens on page load
        // For hash-based auth (#access_token), it processes client-side
        // For PKCE (?code=), it exchanges the code for tokens
        // Both happen asynchronously, so we need to wait for completion
        
        let session = null
        let attempts = 0
        const maxAttempts = 20 // 20 attempts × 500ms = 10 seconds max
        
        // Poll for session until it appears or timeout
        while (!session && attempts < maxAttempts && mounted) {
          attempts++
          console.log(`[AuthCallback] Checking for session (attempt ${attempts}/${maxAttempts})...`)
          
          const { data, error } = await supabase.auth.getSession()
          
          if (error) {
            console.error('[AuthCallback] Error getting session:', error.message)
            throw error
          }
          
          if (data.session) {
            session = data.session
            console.log('[AuthCallback] ✓ Session found!', session.user.email)
            break
          }
          
          // Wait 500ms before next check
          await new Promise(resolve => setTimeout(resolve, 500))
        }
        
        if (!mounted) {
          console.log('[AuthCallback] Component unmounted during auth check')
          return
        }
        
        if (!session) {
          console.error('[AuthCallback] ✗ No session after 10 seconds, auth failed')
          console.error('[AuthCallback] This could mean:')
          console.error('  1. Supabase redirect URLs not configured correctly')
          console.error('  2. Tokens expired before being processed')
          console.error('  3. Invalid auth flow configuration')
          navigate('/', { replace: true })
          return
        }

        console.log('[AuthCallback] ✓ Authentication successful for:', session.user.email)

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
