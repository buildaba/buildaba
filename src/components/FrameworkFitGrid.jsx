import { ArrowRight } from 'lucide-react'

export default function FrameworkFitGrid() {
  const frameworks = [
    {
      title: 'The Value Equation',
      badge: 'REQUEST',
      icon: '📊',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'The Market Matrix',
      badge: 'NO-CODE',
      icon: '⚡',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'The ABA Framework',
      badge: 'BOOST ME',
      icon: '🎯',
      bgColor: 'bg-green-50'
    },
    {
      title: 'The Value Ladder',
      badge: '',
      icon: '📈',
      bgColor: 'bg-yellow-50'
    }
  ]

  return (
    <div
      className="bg-white rounded-xl p-6 transition-all duration-200"
      style={{
        boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-lg">📡</span>
        <h2 className="text-lg font-semibold text-gray-900">Framework Fit</h2>
      </div>

      {/* 2x2 Grid */}
      <div className="grid grid-cols-2 gap-4">
        {frameworks.map((framework, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-lg p-6 transition-all duration-200 cursor-pointer"
            style={{
              boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
            }}
          >
            {/* Icon/Visual */}
            <div className={`w-16 h-16 ${framework.bgColor} rounded-lg flex items-center justify-center mb-4 mx-auto`}>
              <span className="text-2xl">{framework.icon}</span>
            </div>

            {/* Badge */}
            {framework.badge && (
              <div className="text-center mb-2">
                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {framework.badge}
                </span>
              </div>
            )}

            {/* Title */}
            <h3 className="text-sm font-semibold text-gray-900 text-center mb-3">
              {framework.title}
            </h3>

            {/* CTA */}
            <button className="flex items-center justify-center gap-1 w-full text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
              <span>View Analysis</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
