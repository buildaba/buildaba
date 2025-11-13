export default function ShapeOfTrackWidget() {
  return (
    <div
      className="bg-white rounded-xl p-8 transition-all duration-200"
      style={{
        boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-lg">📡</span>
        <h2 className="text-lg font-semibold text-gray-900">The Shape of Every Track</h2>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <p className="text-gray-700 leading-relaxed">
          Every independent BCBA practice—whether parent coaching, school consulting, or clinical 
          therapy—follows the same fundamental flow:
        </p>

        {/* 5-Stage Flow */}
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-900 my-6">
          <span>Marketing</span>
          <span className="text-gray-400">→</span>
          <span>Sales</span>
          <span className="text-gray-400">→</span>
          <span>Onboarding</span>
          <span className="text-gray-400">→</span>
          <span>Delivery</span>
          <span className="text-gray-400">→</span>
          <span>Retention</span>
        </div>

        <p className="text-gray-700 leading-relaxed">
          Think of this as your business container. Without understanding this shape, you risk building 
          lopsided—too much energy in delivery with no marketing, or strong marketing with no retention.
        </p>

        <div className="mt-6">
          <p className="text-sm font-semibold text-gray-900 mb-2">What changes from track to track?</p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-gray-400">•</span>
              <span>Your business model (B2C vs B2B, clinical vs non-clinical)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400">•</span>
              <span>Your target audience and niche positioning</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400">•</span>
              <span>Your compliance requirements (HIPAA, insurance, etc.)</span>
            </li>
          </ul>
        </div>

        <p className="text-sm text-gray-600 italic mt-6 pt-4 border-t border-gray-100">
          The 5-stage shape stays the same. Master it once, apply it anywhere.
        </p>
      </div>
    </div>
  )
}
