import { ExternalLink, GraduationCap } from "lucide-react";

export default function FoundationsCourseCard() {
  return (
    <a
      href="https://www.skool.com/aba/classroom"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-green-300 hover:shadow-lg transition-all group block"
    >
      {/* Standard Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded">
          STANDARD
        </span>
        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition" />
      </div>

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-4">
        <GraduationCap className="w-6 h-6 text-green-600" />
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-gray-900 mb-2">
        Foundations Course
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        BCBA business basics and practice models in our free Skool community
      </p>

      {/* Features */}
      <ul className="space-y-2 mb-6">
        <li className="flex items-start gap-2 text-sm text-gray-700">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>6 practice model breakdowns</span>
        </li>
        <li className="flex items-start gap-2 text-sm text-gray-700">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>Revenue potential analysis</span>
        </li>
        <li className="flex items-start gap-2 text-sm text-gray-700">
          <span className="text-green-600 mt-0.5">✓</span>
          <span>630+ BCBA community access</span>
        </li>
      </ul>

      {/* CTA */}
      <div className="flex items-center justify-between text-sm font-medium text-green-600 group-hover:text-green-700">
        <span>Start Learning Free</span>
        <span className="transform group-hover:translate-x-1 transition-transform">
          →
        </span>
      </div>
    </a>
  );
}
