import PracticeLaunchToolkit from "../components/PracticeLaunchToolkit";
import PracticeAIChat from "../components/PracticeAIChat";
import SEO from "../components/SEO";

export default function ToolkitPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="max-w-4xl mx-auto px-6 py-6 md:py-8">
        {/* Hero Section */}
        <div className="mb-6 md:mb-8 bg-gradient-to-br from-[#f8d481] to-[#f5c961] rounded-xl p-6 md:p-8 border border-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-900">
              90-DAY PROGRAM
            </span>
            <span className="text-sm text-gray-700">1-2 hours/day</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Your 90-Day Launch Roadmap
          </h1>
          <p className="text-sm md:text-base text-gray-700 mb-4">
            This isn't just a checklist—it's your daily action plan to land your first client in 90 days.
            Each step is tracked automatically, so you can document your progress for the guarantee.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white/80 rounded-lg p-3 border border-gray-200">
              <div className="font-semibold text-gray-900 mb-1">Weeks 1-4: Foundation</div>
              <div className="text-xs text-gray-600">LLC, banking, insurance setup</div>
            </div>
            <div className="bg-white/80 rounded-lg p-3 border border-gray-200">
              <div className="font-semibold text-gray-900 mb-1">Weeks 5-8: Positioning</div>
              <div className="text-xs text-gray-600">Offer clarity, messaging, website</div>
            </div>
            <div className="bg-white/80 rounded-lg p-3 border border-gray-200">
              <div className="font-semibold text-gray-900 mb-1">Weeks 9-12: Outreach</div>
              <div className="text-xs text-gray-600">Client acquisition, first sale</div>
            </div>
          </div>
        </div>

        <PracticeLaunchToolkit />

        <div className="mt-6 md:mt-8">
          <PracticeAIChat />
        </div>
      </div>
    </div>
  );
}
