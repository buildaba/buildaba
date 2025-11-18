import { useState, useEffect } from 'react'
import { X, Building2, CreditCard, Shield, FileText, Video, Calculator } from 'lucide-react'
import SignupModal from './SignupModal'
import SignInModal from './SignInModal'

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(() => {
    return sessionStorage.getItem('exitIntentShown') === 'true'
  })
  const [canShow, setCanShow] = useState(false)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [showSigninModal, setShowSigninModal] = useState(false)

  useEffect(() => {
    if (hasShown) return

    const delayTimer = setTimeout(() => {
      setCanShow(true)
    }, 10000)

    return () => clearTimeout(delayTimer)
  }, [hasShown])

  useEffect(() => {
    if (hasShown || !canShow) return

    let lastMouseY = null
    let lastMouseTime = null

    const exitIntentHandler = (e) => {
      const currentTime = Date.now()
      const currentY = e.clientY
      
      // Initialize tracking on first movement
      if (lastMouseTime === null || lastMouseY === null) {
        lastMouseY = currentY
        lastMouseTime = currentTime
        return
      }
      
      // Only trigger if cursor is near top AND moving upward quickly
      if (currentY <= 10 && lastMouseY > currentY) {
        const timeDiff = currentTime - lastMouseTime
        const distanceDiff = lastMouseY - currentY
        
        if (timeDiff > 0 && timeDiff < 1000) { // Within last second
          const velocity = distanceDiff / timeDiff
          
          // Require significant upward velocity (moving toward browser chrome)
          if (velocity > 1.0 && !hasShown) {
            setIsVisible(true)
            setHasShown(true)
            sessionStorage.setItem('exitIntentShown', 'true')
          }
        }
      }
      
      lastMouseY = currentY
      lastMouseTime = currentTime
    }

    document.addEventListener('mousemove', exitIntentHandler)

    return () => {
      document.removeEventListener('mousemove', exitIntentHandler)
    }
  }, [hasShown, canShow])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full shadow-xl">
        <div className="relative">
          <button
            onClick={() => setIsVisible(false)}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Wait! Claim Your Free Practice Launch Toolkit
            </h2>
            
            <p className="text-lg text-gray-600 mb-2">
              Get instant access to <strong className="text-gray-900">22 actionable steps</strong> across 5 essential categories — everything you need to launch your independent practice with confidence.
            </p>
            
            <p className="text-sm text-amber-700 font-semibold mb-6">
              Join 200+ BCBAs who downloaded this toolkit to fast-track their launch
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-4 h-4 text-yellow-700" />
                </div>
                <span>State-specific LLC formation guides</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-4 h-4 text-blue-700" />
                </div>
                <span>Business banking setup checklists</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-green-700" />
                </div>
                <span>Insurance coverage requirements</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-purple-700" />
                </div>
                <span>BCBA licensing compliance checklists</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Video className="w-4 h-4 text-red-700" />
                </div>
                <span>Telehealth platform recommendations</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-4 h-4 text-indigo-700" />
                </div>
                <span>Vetted service provider affiliates</span>
              </div>
            </div>

            <button
              onClick={() => {
                localStorage.setItem('signup_intent', 'toolkit')
                setShowSignupModal(true)
              }}
              className="block w-full bg-[#f8d481] text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#f5c961] transition-all shadow-sm hover:shadow-md text-center"
            >
              Get Instant Access to Free Toolkit
            </button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              No credit card required. Instant access after signup.
            </p>
            
            <p className="text-center text-sm text-gray-500 mt-3">
              Not ready to launch?{' '}
              <button 
                onClick={() => setIsVisible(false)}
                className="text-gray-700 underline hover:text-gray-900 font-medium"
              >
                I'll browse the site instead
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Signup and Signin Modals */}
      <SignupModal 
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        featureName="Practice Launch Toolkit"
        onSignInClick={() => {
          setShowSignupModal(false)
          setShowSigninModal(true)
        }}
      />
      
      <SignInModal 
        isOpen={showSigninModal}
        onClose={() => setShowSigninModal(false)}
        onSignUpClick={() => {
          setShowSigninModal(false)
          setShowSignupModal(true)
        }}
      />
    </div>
  )
}
