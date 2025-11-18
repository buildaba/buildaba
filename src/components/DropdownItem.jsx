export default function DropdownItem({
  icon: Icon,
  title,
  badge,
  description,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group text-left"
      type="button"
    >
      <div className="flex-shrink-0 mt-0.5">
        <Icon className="w-5 h-5 text-gray-600" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-gray-900 group-hover:text-black">
            {title}
          </span>
          {badge && (
            <span
              className={`
              text-xs font-semibold px-2 py-0.5 rounded
              ${
                badge === "Free"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-accent text-white"
              }
            `}
            >
              {badge}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">{description}</p>
      </div>
    </button>
  );
}
