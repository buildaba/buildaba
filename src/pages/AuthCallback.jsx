import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function AuthCallback() {
  const navigate = useNavigate()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const hashParams = new URLSearchParams(window.location.hash.substring(1))
        const code = hashParams.get('code') || new URLSearchParams(window.location.search).get('code')
        
        if (code) {
          const { data: { session }, error } = await supabase.auth.exchangeCodeForSession(code)
          
          if (error) {
            console.error('Error exchanging code for session:', error)
            navigate('/', { replace: true })
            return
          }

          if (session) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('bcba_cert_number, employment_status')
              .eq('id', session.user.id)
              .single()

            if (!profile || !profile.bcba_cert_number) {
              navigate('/profile/onboarding', { replace: true })
            } else {
              navigate('/dashboard', { replace: true })
            }
          } else {
            navigate('/', { replace: true })
          }
        } else {
          const { data: { session }, error } = await supabase.auth.getSession()
          
          if (error) {
            console.error('Auth callback error:', error)
            navigate('/', { replace: true })
            return
          }

          if (session) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('bcba_cert_number, employment_status')
              .eq('id', session.user.id)
              .single()

            if (!profile || !profile.bcba_cert_number) {
              navigate('/profile/onboarding', { replace: true })
            } else {
              navigate('/dashboard', { replace: true })
            }
          } else {
            navigate('/', { replace: true })
          }
        }
      } catch (error) {
        console.error('Unexpected error in auth callback:', error)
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
