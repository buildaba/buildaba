export default function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction,
  size = 'md' 
}) {
  const sizeClasses = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16'
  }

  const iconSizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20'
  }

  return (
    <div className={`text-center ${sizeClasses[size]}`}>
      {Icon && (
        <div className="flex justify-center mb-4">
          <div className="bg-gray-50 border border-gray-200 rounded-full p-4">
            <Icon className={`${iconSizeClasses[size]} text-gray-400`} />
          </div>
        </div>
      )}
      
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {title}
        </h3>
      )}
      
      {description && (
        <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
          {description}
        </p>
      )}
      
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-6 py-2.5 bg-[#f8d481] hover:bg-[#f5c961] text-gray-900 font-medium rounded-lg transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export function EmptyStateCard({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction 
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-8">
      <EmptyState
        icon={Icon}
        title={title}
        description={description}
        actionLabel={actionLabel}
        onAction={onAction}
        size="md"
      />
    </div>
  )
}

export function EmptyStateInline({ 
  icon: Icon, 
  text,
  actionLabel,
  onAction
}) {
  return (
    <div className="flex items-center justify-center gap-3 py-8">
      {Icon && <Icon className="w-5 h-5 text-gray-400" />}
      <span className="text-sm text-gray-500">{text}</span>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="text-sm text-[#f8d481] hover:text-[#f5c961] font-medium transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
