import { Users, Calendar, MessageCircle, TrendingUp } from "lucide-react";

export default function CommunitySignals({ variant = "default", className = "" }) {
  // Honest metrics - no fabrication, just current program structure
  const signals = [
    {
      icon: Users,
      label: "Cohort Size",
      value: "12-15 BCBAs",
      description: "per quarterly launch",
    },
    {
      icon: Calendar,
      label: "Live Support",
      value: "3x weekly",
      description: "implementation calls + Q&A",
    },
    {
      icon: MessageCircle,
      label: "Peer Discussions",
      value: "Daily",
      description: "in community forum",
    },
    {
      icon: TrendingUp,
      label: "Program Length",
      value: "90 days",
      description: "to first client guarantee",
    },
  ];

  if (variant === "compact") {
    return (
      <div className={`flex flex-wrap gap-3 ${className}`}>
        {signals.slice(0, 3).map((signal, index) => {
          const Icon = signal.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200"
            >
              <Icon className="w-4 h-4 text-gray-600" />
              <div className="text-xs">
                <span className="font-semibold text-gray-900">{signal.value}</span>
                <span className="text-gray-600 ml-1">{signal.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (variant === "horizontal") {
    return (
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${className}`}>
        {signals.map((signal, index) => {
          const Icon = signal.icon;
          return (
            <div
              key={index}
              className="text-center p-4 bg-white rounded-lg border border-gray-200"
            >
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 rounded-full bg-[#f8d481]/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-700" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {signal.value}
              </div>
              <div className="text-xs font-medium text-gray-600 mb-1">
                {signal.label}
              </div>
              <div className="text-xs text-gray-500">{signal.description}</div>
            </div>
          );
        })}
      </div>
    );
  }

  // Default vertical variant
  return (
    <div className={`space-y-3 ${className}`}>
      {signals.map((signal, index) => {
        const Icon = signal.icon;
        return (
          <div
            key={index}
            className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-gray-700" />
            </div>
            <div>
              <div className="font-semibold text-gray-900 text-sm mb-0.5">
                {signal.value} {signal.label}
              </div>
              <div className="text-xs text-gray-600">{signal.description}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
