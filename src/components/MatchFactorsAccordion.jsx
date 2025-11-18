import { useState } from "react";
import { ChevronDown, ChevronUp, Check, AlertTriangle } from "lucide-react";

export default function MatchFactorsAccordion({ matchFactors }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!matchFactors || Object.keys(matchFactors).length === 0) {
    return null;
  }

  const dimensions = [
    { key: "buyerPreference", label: "Target Buyer" },
    { key: "deliveryStyle", label: "Delivery Format" },
    { key: "timeCommitment", label: "Time Availability" },
    { key: "budget", label: "Startup Budget" },
    { key: "revenueTimeline", label: "Revenue Timeline" },
    { key: "credentialing", label: "Insurance Credentialing" },
  ];

  const visibleDimensions = dimensions.filter((dim) => {
    const factor = matchFactors[dim.key];
    return factor && factor.label && factor.label.trim() !== "";
  });

  if (visibleDimensions.length === 0) {
    return null;
  }

  return (
    <div className="mt-3 border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-2.5 bg-gray-50 hover:bg-gray-100 transition"
      >
        <span className="text-sm font-semibold text-gray-700">
          How We Matched You
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-600" />
        )}
      </button>

      {isOpen && (
        <div className="px-4 py-3 bg-white border-t border-gray-200">
          <div className="space-y-2.5">
            {visibleDimensions.map((dim) => {
              const factor = matchFactors[dim.key];
              const matched = factor.matched;
              const IconComponent = matched ? Check : AlertTriangle;
              const iconColor = matched ? "text-green-600" : "text-yellow-600";

              return (
                <div key={dim.key} className="flex gap-2.5">
                  <div className="flex-shrink-0 mt-0.5">
                    <IconComponent className={`w-4 h-4 ${iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-gray-900">
                      {dim.label}
                    </div>
                    <div className="text-xs text-gray-600 mt-0.5">
                      {factor.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
