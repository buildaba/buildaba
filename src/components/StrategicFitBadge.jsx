export default function StrategicFitBadge({ percentage }) {
  // Don't render badge if percentage is null/undefined (fallback mode)
  if (percentage === null || percentage === undefined) {
    return null;
  }

  const getColorClasses = (pct) => {
    if (pct >= 85) {
      return {
        bg: "bg-green-100",
        text: "text-green-700",
        border: "border-green-300",
      };
    } else if (pct >= 70) {
      return {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        border: "border-yellow-300",
      };
    } else {
      return {
        bg: "bg-gray-100",
        text: "text-gray-600",
        border: "border-gray-300",
      };
    }
  };

  const colors = getColorClasses(percentage);

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${colors.bg} ${colors.border}`}
    >
      <svg
        className={`w-4 h-4 ${colors.text}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span className={`text-sm font-semibold ${colors.text}`}>
        {percentage}% strategic fit
      </span>
    </div>
  );
}
