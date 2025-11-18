import { templateFormats } from "../data/templates/manifest";

export default function TemplateCard({ template, onPreview }) {
  const formatInfo = templateFormats[template.format];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{formatInfo.icon}</span>
        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
          {formatInfo.label}
        </span>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
        {template.title}
      </h3>

      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {template.previewContent}
      </p>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-gray-500">{template.subcategory}</span>
        {template.estimatedValue && (
          <>
            <span className="text-gray-300">•</span>
            <span className="text-xs font-medium text-accent">
              {template.estimatedValue} value
            </span>
          </>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">
          {template.downloadCount?.toLocaleString()} downloads
        </span>
        <button
          onClick={() => onPreview(template)}
          className="px-4 py-2 bg-accent hover:bg-accent-dark text-gray-900 text-sm font-medium rounded transition"
        >
          Preview Template
        </button>
      </div>
    </div>
  );
}
