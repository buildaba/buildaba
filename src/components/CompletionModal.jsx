import { CheckCircle2, Eye, Share2 } from "lucide-react";

export default function CompletionModal({ isOpen, onViewResults, onShare }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-lg shadow-md max-w-md w-full p-6 text-center">
        {/* Success Icon */}
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-9 h-9 text-green-600" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your Roadmap is Ready!
        </h2>

        {/* Subtext */}
        <p className="text-sm text-gray-600 mb-5">
          We've analyzed your responses and created a personalized BCBA practice
          roadmap just for you.
        </p>

        {/* CTAs */}
        <div className="space-y-2.5">
          <button
            onClick={onViewResults}
            className="w-full bg-[#FF6B58] hover:bg-[#FF5545] text-white text-sm font-semibold py-2.5 px-6 rounded-lg transition flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View Your Roadmap
          </button>

          <button
            onClick={onShare}
            className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-semibold py-2.5 px-6 rounded-lg transition flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            Share Your Results
          </button>
        </div>

        {/* Footer Note */}
        <p className="mt-3 text-xs text-gray-500">
          You can access your roadmap anytime from your dashboard
        </p>
      </div>
    </div>
  );
}
