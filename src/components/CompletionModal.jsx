import { CheckCircle2, Eye, Share2 } from 'lucide-react'

export default function CompletionModal({ isOpen, onViewResults, onShare }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
        {/* Success Icon */}
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your Roadmap is Ready!
        </h2>

        {/* Subtext */}
        <p className="text-gray-600 mb-6">
          We've analyzed your responses and created a personalized BCBA practice roadmap just for you.
        </p>

        {/* CTAs */}
        <div className="space-y-3">
          <button
            onClick={onViewResults}
            className="w-full bg-[#FF6B58] hover:bg-[#FF5545] text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
          >
            <Eye className="w-5 h-5" />
            View Your Roadmap
          </button>
          
          <button
            onClick={onShare}
            className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            Share Your Results
          </button>
        </div>

        {/* Footer Note */}
        <p className="mt-4 text-xs text-gray-500">
          You can access your roadmap anytime from your dashboard
        </p>
      </div>
    </div>
  )
}
