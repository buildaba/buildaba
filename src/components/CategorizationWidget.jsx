export default function CategorizationWidget({ track }) {
  return (
    <div
      className="bg-white rounded-xl p-6 transition-all duration-200"
      style={{
        boxShadow:
          "inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-lg">☰</span>
        <h2 className="text-lg font-semibold text-gray-900">Categorization</h2>
      </div>

      {/* Metadata Grid */}
      <div className="space-y-6">
        {/* Row 1 */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">Type</h3>
            <p className="text-sm text-gray-700">
              {track.isClinical ? "Clinical Service" : "Educational Service"}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">Market</h3>
            <p className="text-sm text-gray-700">
              {track.code === "PC"
                ? "B2C (Direct to Parent)"
                : track.code === "SC"
                  ? "B2B (Schools & Districts)"
                  : "B2C/B2B Hybrid"}
            </p>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">Target</h3>
            <p className="text-sm text-gray-700">
              {track.code === "PC"
                ? "Parents & Caregivers"
                : track.code === "SC"
                  ? "School Administrators"
                  : "Families & Providers"}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">
              Revenue Model
            </h3>
            <p className="text-sm text-gray-700">
              {track.isClinical
                ? "Insurance + Private Pay"
                : "Subscription + Services"}
            </p>
          </div>
        </div>

        {/* Track Overview */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-2">
            Track Overview
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            {track.description}
          </p>
        </div>

        {/* Clinical Classification */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3">
            Clinical Classification
          </h3>
          <div className="inline-flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200">
            <span className="text-lg">{track.isClinical ? "📋" : "✅"}</span>
            <span className="text-sm font-medium text-gray-900">
              {track.isClinical ? "Clinical" : "Non-Clinical"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
