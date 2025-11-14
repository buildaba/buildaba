import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, Building2, CreditCard, Shield, FileText, Video, Calculator } from 'lucide-react'

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(() => {
    return sessionStorage.getItem('exitIntentShown') === 'true'
  })
  const [canShow, setCanShow] = useState(false)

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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Wait! Get Your Free Practice Launch Toolkit
            </h2>
            
            <p className="text-lg text-gray-600 mb-6">
              Fast-track your independent practice launch. Everything you need to get started — no guesswork, completely free.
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
                <span>BCBA licensing compliance</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Video className="w-4 h-4 text-red-700" />
                </div>
                <span>Telehealth platform setup</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-4 h-4 text-indigo-700" />
                </div>
                <span>Revenue projection calculator</span>
              </div>
            </div>

            <Link
              to="/quiz/signup?intent=toolkit"
              className="block w-full bg-[#f8d481] text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#f5c961] transition-all shadow-sm hover:shadow-md text-center"
            >
              Access My Free Practice Launch Toolkit
            </Link>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              No credit card required. Instant access after signup.
            </p>
            
            <p className="text-center text-sm text-gray-500 mt-3">
              Not interested in starting a practice?{' '}
              <Link 
                to="/community" 
                className="text-gray-700 underline hover:text-gray-900 font-medium"
                onClick={() => setIsVisible(false)}
              >
                Join our free BCBA community instead →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
