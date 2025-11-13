import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BuildingPromptsWidget() {
  const prompts = [
    {
      title: 'Ad Creatives',
      description: 'High-converting ad copy and creative concepts',
      link: '/templates?category=marketing'
    },
    {
      title: 'Brand Package',
      description: 'Complete brand identity with logo and voice',
      link: '/templates?category=branding'
    },
    {
      title: 'Landing Page',
      description: 'Copy + wireframe blocks',
      link: '/templates?category=website'
    },
    {
      title: 'More prompts...',
      description: 'View all available prompts',
      link: '/templates'
    }
  ]

  return (
    <div
      className="bg-white rounded-xl p-8 transition-all duration-200"
      style={{
        boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-lg">🔧</span>
        <h2 className="text-lg font-semibold text-gray-900">Start Building in 1-click</h2>
      </div>

      <p className="text-sm text-gray-600 text-center mb-6">
        Turn this idea into your business with pre-built prompts
      </p>

      {/* Prompt Links */}
      <div className="space-y-3">
        {prompts.map((prompt, index) => (
          <Link
            key={index}
            to={prompt.link}
            className="block bg-white rounded-lg p-4 transition-all duration-200 group"
            style={{
              boxShadow: 'inset 0px -2.4px 0px 0px rgba(62, 62, 62, 0.04), 0px 1px 3px 0px rgba(143, 143, 143, 0.2), 0px 0px 0px 1px rgba(237, 237, 237, 0.6)'
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 mb-0.5">{prompt.title}</h3>
                <p className="text-sm text-gray-600">{prompt.description}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
