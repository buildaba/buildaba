import PracticeLaunchToolkit from "../components/PracticeLaunchToolkit";
import PracticeAIChat from "../components/PracticeAIChat";
import SEO from "../components/SEO";

export default function ToolkitPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="max-w-4xl mx-auto px-6 py-6 md:py-8">
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Practice Launch Toolkit
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Complete these 22 essential steps to launch your independent BCBA
            practice
          </p>
        </div>

        <PracticeLaunchToolkit />

        <div className="mt-6 md:mt-8">
          <PracticeAIChat />
        </div>
      </div>
    </div>
  );
}
