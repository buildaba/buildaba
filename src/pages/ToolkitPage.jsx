import PracticeLaunchToolkit from "../components/PracticeLaunchToolkit";
import PracticeAIChat from "../components/PracticeAIChat";

export default function ToolkitPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Practice Launch Toolkit
          </h1>
          <p className="text-gray-600">
            Complete these 22 essential steps to launch your independent BCBA
            practice
          </p>
        </div>

        <PracticeLaunchToolkit />

        <div className="mt-8">
          <PracticeAIChat />
        </div>
      </div>
    </div>
  );
}
