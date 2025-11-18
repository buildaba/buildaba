const tierConfig = {
  free: {
    label: "STANDARD",
    bgColor: "bg-gray-100",
    textColor: "text-gray-700",
  },
  premium: {
    label: "PREMIUM",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
  },
  annual: {
    label: "PREMIUM",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
  },
  mixed: {
    label: "STANDARD",
    bgColor: "bg-gray-100",
    textColor: "text-gray-700",
  },
  comingSoon: {
    label: "Coming Soon",
    bgColor: "bg-gray-100",
    textColor: "text-gray-600",
  },
};

export default function FeatureCard({ feature, onClick }) {
  const config = tierConfig[feature.tier];
  const isComingSoon = feature.tier === "comingSoon";

  if (!config) {
    console.warn(
      `Unknown tier "${feature.tier}" for feature "${feature.name}". Please add tier config.`,
    );
    return null;
  }

  return (
    <div
      onClick={onClick}
      className={`bg-white border border-gray-200 rounded-lg p-4 transition ${
        isComingSoon
          ? "opacity-60 cursor-not-allowed"
          : "cursor-pointer hover:shadow-md"
      }`}
    >
      {/* Icon */}
      <div className="text-4xl mb-3">{feature.icon}</div>

      {/* Content */}
      <h3 className="font-semibold text-gray-900 mb-2 text-base">
        {feature.name}
      </h3>
      <p className="text-sm text-gray-600 mb-3 leading-relaxed">
        {feature.description}
      </p>

      {/* Tier Badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded ${config.bgColor} ${config.textColor}`}
        >
          {config.label}
        </span>
        {feature.scope && (
          <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded">
            {feature.scope}
          </span>
        )}
      </div>

      {/* Coming Soon Badge */}
      {isComingSoon && (
        <div className="mt-3 text-xs font-semibold text-gray-500">
          Coming Soon
        </div>
      )}
    </div>
  );
}
