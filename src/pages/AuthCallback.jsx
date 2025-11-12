import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { intentManager } from '../contexts/AuthContext'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    let timeout
    let subscription

    // Shared post-auth routing logic
    async function handlePostAuthRouting(session) {
      if (!mounted) return

      console.log('[AuthCallback] ✓ Authentication successful for:', session.user.email)
      
      // Clean up
      clearTimeout(timeout)
      if (subscription) subscription.unsubscribe()

      // FIX #3: Move quiz data mutation to non-blocking microtask
      // Don't block auth flow on quiz data update
      queueMicrotask(() => {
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
      })

      console.log('[AuthCallback] 🚀 Starting profile fetch for user:', session.user.id)

      // FIX #1: Replace hardcoded sleep with intelligent retry loop
      // Retry profile fetch up to 5 times with exponential backoff
      let profile = null
      let profileError = null
      
      for (let attempt = 0; attempt < 5; attempt++) {
        console.log(`[AuthCallback] 🔍 Attempt ${attempt + 1}/5: Fetching profile from database...`)
        
        const { data, error } = await supabase
          .from('profiles')
          .select('bcba_cert_number, employment_status')
          .eq('id', session.user.id)
          .maybeSingle()
        
        console.log(`[AuthCallback] 📦 Attempt ${attempt + 1}/5 - Supabase response:`, {
          data: data,
          error: error,
          errorCode: error?.code,
          errorMessage: error?.message
        })
        
        profileError = error
        profile = data
        
        if (profile) {
          console.log(`[AuthCallback] ✅ Attempt ${attempt + 1}/5 - Profile FOUND! Breaking loop.`, profile)
          break
        }
        
        if (error && error.code !== 'PGRST116') {
          console.log(`[AuthCallback] ❌ Attempt ${attempt + 1}/5 - Real error occurred (code: ${error.code}). Breaking loop.`)
          break
        }
        
        console.log(`[AuthCallback] ⚠️  Attempt ${attempt + 1}/5 - Profile NOT found (error code: ${error?.code || 'none'})`)
        
        // On first attempt, if profile not found, try to create it
        if (attempt === 0 && error?.code === 'PGRST116') {
          console.log('[AuthCallback] 🔨 Profile not found - attempting to create profile and membership...')
          
          try {
            // Create profile
            const { error: createProfileError } = await supabase
              .from('profiles')
              .insert({
                id: session.user.id,
                email: session.user.email,
                full_name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || ''
              })
            
            if (createProfileError) {
              console.error('[AuthCallback] Failed to create profile:', createProfileError)
            } else {
              console.log('[AuthCallback] ✅ Profile created successfully')
            }
            
            // Create membership
            const { error: createMembershipError } = await supabase
              .from('memberships')
              .insert({
                user_id: session.user.id,
                tier: 'free',
                status: 'active'
              })
            
            if (createMembershipError) {
              console.error('[AuthCallback] Failed to create membership:', createMembershipError)
            } else {
              console.log('[AuthCallback] ✅ Membership created successfully')
            }
            
            // Continue to next retry attempt to fetch the newly created profile
            console.log('[AuthCallback] Retrying profile fetch after creation...')
          } catch (createError) {
            console.error('[AuthCallback] Error during profile/membership creation:', createError)
          }
        }
        
        // Wait with exponential backoff: 100ms, 200ms, 400ms, 800ms, 1000ms
        if (attempt < 4) {
          const delay = Math.min(100 * Math.pow(2, attempt), 1000)
          console.log(`[AuthCallback] ⏳ Attempt ${attempt + 1}/5 - Waiting ${delay}ms before retry...`)
          await new Promise(resolve => setTimeout(resolve, delay))
        } else {
          console.log(`[AuthCallback] 🛑 Attempt ${attempt + 1}/5 - Final attempt completed. Exiting loop.`)
        }
      }
      
      console.log('[AuthCallback] 🏁 Profile retry loop COMPLETED. Final state:', {
        profileFound: !!profile,
        profileData: profile,
        finalError: profileError,
        finalErrorCode: profileError?.code
      })

      // FIX #2: Add explicit error handling for profile query failures
      if (profileError && profileError.code !== 'PGRST116') {
        // Real network/database error occurred (not just "profile not found")
        console.error('[AuthCallback] Profile fetch failed with error:', profileError)
        console.error('[AuthCallback] Defaulting to onboarding to collect user data')
        navigate('/profile/onboarding', { replace: true })
        return
      }

      console.log('[AuthCallback] Profile check:', { 
        found: !!profile, 
        hasBCBA: !!profile?.bcba_cert_number,
        error: profileError?.message 
      })

      // CRITICAL FIX: Check profile completeness BEFORE intent routing
      // All users must complete onboarding before accessing other features
      if (!profile || !profile.bcba_cert_number) {
        console.log('[AuthCallback] Profile incomplete - redirecting to onboarding')
        console.log('[AuthCallback] Intent will be handled by ProfileOnboarding after form submission')
        navigate('/profile/onboarding', { replace: true })
        return
      }

      // Profile is complete - now check if user came from quiz
      const intent = intentManager.getIntent()
      console.log('[AuthCallback] Profile complete. Intent found:', intent)

      if (intent === 'quiz_results') {
        // User completed quiz AND has complete profile - go to quiz results
        intentManager.clearIntent()
        console.log('[AuthCallback] Redirecting to quiz loading')
        navigate('/quiz/loading', { replace: true })
      } else {
        // Regular signup with complete profile - go to dashboard
        console.log('[AuthCallback] Redirecting to dashboard')
        navigate('/dashboard', { replace: true })
      }
    }

    const handleCallback = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search)
        const hashParams = new URLSearchParams(window.location.hash.substring(1))
        
        console.log('[AuthCallback] Page loaded, URL:', window.location.href)
        console.log('[AuthCallback] OAuth Flow Type:')
        if (urlParams.has('code')) {
          console.log('✅ PKCE Flow (code in query params) - SECURE')
        } else if (hashParams.has('access_token')) {
          console.log('⚠️  Implicit Flow (tokens in hash) - DEPRECATED')
        }
        
        // CRITICAL: Register listener FIRST before any async operations
        // This ensures we catch SIGNED_IN event when setSession() is called
        console.log('[AuthCallback] Registering auth state listener...')
        const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
          if (!mounted) return
          
          console.log('[AuthCallback] Auth event:', event, session?.user?.email || 'no session')
          
          // Handle both PKCE (INITIAL_SESSION) and implicit flow (SIGNED_IN)
          if ((event === 'INITIAL_SESSION' || event === 'SIGNED_IN') && session) {
            await handlePostAuthRouting(session)
          }
        })
        
        subscription = data.subscription
        console.log('[AuthCallback] Listener registered successfully')
        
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
        
        // Handle implicit flow: Manually set session if tokens are in URL hash
        // (PKCE flow auto-exchanges via detectSessionInUrl, so skip this)
        const access_token = hashParams.get('access_token')
        const refresh_token = hashParams.get('refresh_token')
        
        if (access_token && refresh_token) {
          console.log('[AuthCallback] Implicit flow detected, manually setting session...')
          const { error: sessionError } = await supabase.auth.setSession({
            access_token,
            refresh_token
          })
          
          if (sessionError) {
            console.error('[AuthCallback] Error setting session:', sessionError.message)
            throw sessionError
          }
          
          // Clean up URL hash
          window.history.replaceState({}, document.title, window.location.pathname)
          console.log('[AuthCallback] Session set, waiting for SIGNED_IN event...')
        }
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
      if (subscription) {
        subscription.unsubscribe()
      }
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
