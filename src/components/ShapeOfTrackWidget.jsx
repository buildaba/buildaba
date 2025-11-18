export default function ShapeOfTrackWidget() {
  const stages = [
    { name: "Marketing", emoji: "📢" },
    { name: "Sales", emoji: "🤝" },
    { name: "Onboarding", emoji: "📋" },
    { name: "Delivery", emoji: "✨" },
    { name: "Retention", emoji: "🔄" },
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
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">
          The Shape of Every Track
        </h3>
        <p className="text-xs text-gray-600">
          The same 5-stage flow powers all BCBA practices
        </p>
      </div>

      {/* 5-Stage Flow - Vertical Stack */}
      <div className="space-y-2 mb-4">
        {stages.map((stage, index) => (
          <div key={index}>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <span className="text-lg">{stage.emoji}</span>
              <span className="text-sm font-medium text-gray-900">
                {stage.name}
              </span>
            </div>
            {index < stages.length - 1 && (
              <div className="flex justify-center py-1">
                <div className="w-px h-3 bg-gray-300"></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Callout */}
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
        <p className="text-xs text-gray-700 leading-relaxed">
          <span className="font-semibold text-gray-900">
            What changes per track?
          </span>{" "}
          Your business model, target audience, and compliance needs—but the
          fundamental flow stays the same.
        </p>
      </div>
    </div>
  );
}
