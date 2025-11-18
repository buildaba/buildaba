import { ExternalLink } from "lucide-react";

export default function MarketSignalsGrid({ track }) {
  const signals = [
    {
      label: "Market Demand",
      score: track.marketDemandScore || 9,
      scoreLabel:
        track.marketDemandScore >= 8
          ? "High Demand"
          : track.marketDemandScore >= 6
            ? "Moderate Demand"
            : "Low Demand",
      link: "#",
    },
    {
      label: "Launch Speed",
      score: track.launchReadinessScore || 8,
      scoreLabel:
        track.launchReadinessScore >= 8
          ? "Fast Launch"
          : track.launchReadinessScore >= 6
            ? "Moderate Launch"
            : "Slow Launch",
      link: "#",
    },
    {
      label: "Market Timing",
      score: track.marketTimingScore || 9,
      scoreLabel:
        track.marketTimingScore >= 8
          ? "Optimal Window"
          : track.marketTimingScore >= 6
            ? "Good Timing"
            : "Poor Timing",
      link: "#",
    },
    {
      label: "Pain Intensity",
      score: track.painIntensityScore || 9,
      scoreLabel:
        track.painIntensityScore >= 8
          ? "Severe Pain"
          : track.painIntensityScore >= 6
            ? "Moderate Pain"
            : "Low Pain",
      link: "#",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-lg">📡</span>
        <h2 className="text-lg font-semibold text-gray-900">Market Signals</h2>
      </div>

      {/* 2x2 Grid */}
      <div className="grid grid-cols-2 gap-4">
        {signals.map((signal, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 transition-all duration-200"
            style={{
              boxShadow:
                "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
            }}
          >
            {/* Label with Link Icon */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600 font-medium">
                {signal.label}
              </span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </div>

            {/* Score */}
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {Math.round(signal.score / 10)}/10
            </div>

            {/* Status Label */}
            <div className="text-sm font-semibold text-gray-900 mb-3">
              {signal.scoreLabel}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div
                className="bg-green-500 h-1.5 rounded-full transition-all"
                style={{ width: `${Math.min(signal.score, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
