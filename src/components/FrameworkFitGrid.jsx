import { ArrowRight } from "lucide-react";

export default function FrameworkFitGrid() {
  const frameworks = [
    {
      title: "The Value Equation",
      score: 9,
      maxScore: 10,
      description: "High value, fast results, low time investment",
      badge: "Core Framework",
      color: "emerald",
    },
    {
      title: "Market Matrix",
      score: 8,
      maxScore: 10,
      description: "Demand vs. competition positioning",
      badge: "Strategy",
      color: "blue",
    },
    {
      title: "ABA Framework",
      score: 9,
      maxScore: 10,
      description: "Evidence-based behavior change model",
      badge: "Clinical",
      color: "violet",
    },
    {
      title: "Value Ladder",
      score: 7,
      maxScore: 10,
      description: "Multi-tier monetization strategy",
      badge: "Revenue",
      color: "amber",
    },
  ];

  const getScoreColor = (score) => {
    if (score >= 8) return "text-green-600";
    if (score >= 6) return "text-blue-600";
    return "text-gray-600";
  };

  const getBadgeColor = (color) => {
    const colors = {
      emerald: "bg-emerald-100 text-emerald-700",
      blue: "bg-blue-100 text-blue-700",
      violet: "bg-violet-100 text-violet-700",
      amber: "bg-amber-100 text-amber-700",
    };
    return colors[color] || "bg-gray-100 text-gray-700";
  };

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Framework Fit</h2>
        <p className="text-sm text-gray-600">
          See how this track maps to proven business models
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {frameworks.map((framework, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl p-5 transition-all duration-200 cursor-pointer hover:shadow-lg"
            style={{
              boxShadow:
                "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
            }}
          >
            {/* Header Row */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {framework.title}
                </h3>
                <span
                  className={`inline-block text-xs font-medium px-2 py-0.5 rounded ${getBadgeColor(framework.color)}`}
                >
                  {framework.badge}
                </span>
              </div>
              {/* Circular Score */}
              <div className="flex flex-col items-center ml-3">
                <div
                  className={`text-2xl font-bold ${getScoreColor(framework.score)}`}
                >
                  {framework.score}
                </div>
                <div className="text-xs text-gray-500">
                  /{framework.maxScore}
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
              {framework.description}
            </p>

            {/* CTA */}
            <button className="flex items-center gap-1.5 text-sm font-medium text-accent group-hover:text-accent-dark transition-colors">
              <span>View Analysis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
