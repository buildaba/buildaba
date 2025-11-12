import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 py-3 px-4 animate-slide-up">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="font-semibold text-gray-900">Ready to build your BCBA Blueprint?</p>
          <p className="text-sm text-gray-600">Takes 3 minutes • Free • Instant results</p>
        </div>
        <Link
          to="/quiz"
          className="flex items-center gap-2 px-6 py-3 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-accent-dark transition shadow-sm hover:shadow-md whitespace-nowrap"
        >
          Build My 90-Day Plan
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  )
}
