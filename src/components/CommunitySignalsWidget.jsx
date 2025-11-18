import { ArrowRight } from "lucide-react";

export default function CommunitySignalsWidget() {
  const platforms = [
    {
      name: "Reddit",
      icon: "🔴",
      members: "2.6M+",
      engagement: "members",
      score: 8,
    },
    {
      name: "Facebook",
      icon: "📘",
      members: "240K+",
      engagement: "members",
      score: 7,
    },
    {
      name: "YouTube",
      icon: "📹",
      members: "14K+",
      engagement: "views",
      score: 7,
    },
    {
      name: "Other",
      icon: "🌐",
      members: "3",
      engagement: "segments",
      score: 8,
    },
  ];

  return (
    <div
      className="bg-white rounded-xl p-6 transition-all duration-200"
      style={{
        boxShadow:
          "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
      }}
    >
      {/* Header */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          Community Signals
        </h3>
        <p className="text-xs text-gray-600">
          Online demand and engagement indicators
        </p>
      </div>

      {/* Platform List */}
      <div className="space-y-2 mb-4">
        {platforms.map((platform, index) => (
          <div key={index} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">{platform.icon}</span>
              <div>
                <h4 className="text-sm font-medium text-gray-900">
                  {platform.name}
                </h4>
                <p className="text-xs text-gray-500">
                  {platform.members} {platform.engagement}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-gray-900">
                {platform.score}
              </div>
              <div className="text-xs text-gray-500">/10</div>
            </div>
          </div>
        ))}
      </div>

      {/* Link */}
      <button className="flex items-center justify-center gap-1.5 w-full pt-3 border-t border-gray-100 text-xs font-medium text-accent hover:text-accent-dark transition-colors group">
        <span>View detailed breakdown</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
}
