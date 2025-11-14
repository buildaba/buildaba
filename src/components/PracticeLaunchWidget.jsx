import { useNavigate } from 'react-router-dom'
import { Rocket, ChevronRight } from 'lucide-react'

export default function PracticeLaunchWidget() {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate('/compliance-system')}
      className="bg-white rounded-lg border border-gray-200 shadow-sm hover:border-gray-300 transition-all w-full text-left p-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#f8d481] flex items-center justify-center flex-shrink-0">
          <Rocket className="w-5 h-5 text-gray-900" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-gray-900">Practice Launch Assistant</h3>
            <span className="text-xs px-2 py-0.5 bg-[#f8d481] text-gray-900 rounded-full flex-shrink-0">
              Free
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Step-by-step setup guide for launching your BCBA practice
          </p>
          
          {/* Preview Features */}
          <div className="space-y-1.5 mb-4">
            <div className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-600 flex-shrink-0">✓</span>
              <span className="line-clamp-2">State-by-state compliance requirements for all 50 states</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-600 flex-shrink-0">✓</span>
              <span className="line-clamp-2">Legal entity setup, EIN application, business banking</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-600 flex-shrink-0">✓</span>
              <span className="line-clamp-2">Liability insurance guide with carrier comparisons</span>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center text-sm font-medium text-gray-900">
            Get Started
            <ChevronRight className="w-4 h-4 ml-1" />
          </div>
        </div>
      </div>
    </button>
  )
}
