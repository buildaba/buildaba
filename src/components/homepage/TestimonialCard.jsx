export default function TestimonialCard() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
          <span className="text-xl font-bold text-gray-900">KM</span>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Kayla M.</p>
          <p className="text-sm text-gray-600">BCBA-D, California</p>
        </div>
      </div>
      <p className="text-gray-700 font-medium mb-2">
        "Got 3 parent coaching retainers in 42 days"
      </p>
      <div className="flex items-center gap-1 text-accent">
        {[1, 2, 3, 4, 5].map(i => (
          <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
          </svg>
        ))}
      </div>
    </div>
  )
}
