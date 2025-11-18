import { ChevronDown, ChevronRight } from "lucide-react";

export default function WorkspaceFeatureCard({
  title,
  description,
  badge,
  children,
  cta,
  onHeaderClick,
  isAccordion = false,
  isExpanded = false,
  onToggle,
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm w-full">
      <button
        onClick={onHeaderClick}
        className="w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition text-left"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900 truncate">{title}</h3>
              {badge && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${badge.className || "bg-gray-100 text-gray-600"}`}
                >
                  {badge.text}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">{description}</p>
          </div>
        </div>
      </button>

      {children && <div className="divide-y divide-gray-100">{children}</div>}

      {cta && (
        <button
          onClick={cta.onClick}
          className="w-full bg-[#f8d481] border-t border-gray-200 px-4 py-3 text-center hover:bg-[#f5c961] transition"
        >
          <p className="text-sm font-medium text-gray-900">{cta.text}</p>
        </button>
      )}
    </div>
  );
}

export function AccordionSection({
  icon: Icon,
  title,
  badge,
  isExpanded,
  onToggle,
  children,
  isLocked = false,
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 hover:bg-gray-50 transition text-left"
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              isLocked ? "bg-gray-100" : "bg-yellow-50"
            }`}
          >
            <Icon
              className={`w-4 h-4 ${isLocked ? "text-gray-400" : "text-yellow-600"}`}
            />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
              <span className="truncate">{title}</span>
              {badge && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${badge.className || "bg-gray-100 text-gray-600"}`}
                >
                  {badge.text}
                </span>
              )}
            </div>
          </div>
          {children &&
            (isExpanded ? (
              <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            ))}
        </div>
      </button>

      {isExpanded && children && (
        <div className="px-4 pb-3 space-y-2">{children}</div>
      )}
    </div>
  );
}
