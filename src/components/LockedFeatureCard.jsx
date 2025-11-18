import { Lock } from "lucide-react";

export default function LockedFeatureCard({
  title,
  description,
  features = [],
  onUpgrade,
}) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl p-6 relative overflow-hidden hover:border-yellow-300 transition-all group">
      {/* Premium Badge */}
      <div className="absolute top-4 right-4">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded">
          PREMIUM
        </span>
      </div>

      {/* Lock Overlay Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-50/80 pointer-events-none" />

      {/* Content */}
      <div className="relative">
        <h3 className="text-lg font-bold text-gray-900 mb-2 pr-20">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>

        {/* Preview Features */}
        {features.length > 0 && (
          <ul className="space-y-2 mb-6">
            {features.slice(0, 3).map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm text-gray-700"
              >
                <span className="text-yellow-600 mt-0.5">✓</span>
                <span className="opacity-70">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Upgrade CTA */}
        <button
          onClick={onUpgrade}
          className="w-full px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-all shadow-sm hover:shadow-md"
        >
          Upgrade to Unlock
        </button>
      </div>
    </div>
  );
}
