import { useNavigate } from 'react-router-dom'
import { Rocket, ChevronRight } from 'lucide-react'
import PreviewRow from './dashboard/PreviewRow'

export default function PracticeLaunchWidget() {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm w-full">
      <button
        onClick={() => navigate('/compliance-system')}
        className="w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition text-left"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#f8d481] flex items-center justify-center flex-shrink-0">
            <Rocket className="w-5 h-5 text-gray-900" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900 truncate">Practice Launch Assistant</h3>
              <span className="text-xs px-2 py-0.5 bg-[#f8d481] text-gray-900 rounded-full flex-shrink-0">
                Free
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Step-by-step setup guide for launching your BCBA practice
            </p>
          </div>
        </div>
      </button>

      <div className="p-4 space-y-2">
        <PreviewRow>
          State-by-state compliance requirements for all 50 states
        </PreviewRow>
        <PreviewRow>
          Legal entity setup, EIN application, business banking
        </PreviewRow>
        <PreviewRow>
          Liability insurance guide with carrier comparisons
        </PreviewRow>
      </div>

      <button
        onClick={() => navigate('/compliance-system')}
        className="w-full bg-[#f8d481] border-t border-gray-200 px-4 py-3 text-center hover:bg-[#f5c961] transition"
      >
        <p className="text-sm font-medium text-gray-900 flex items-center justify-center gap-1">
          Get Started
          <ChevronRight className="w-4 h-4" />
        </p>
      </button>
    </div>
  )
}
