import { ExternalLink } from 'lucide-react'

export default function ToolCard({ tool, onVisitClick }) {
  const handleVisit = () => {
    const url = tool.affiliateUrl || tool.websiteUrl
    if (onVisitClick) {
      onVisitClick(tool.id, url)
    }
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const getPricingColor = (model) => {
    switch (model.toLowerCase()) {
      case 'free':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'freemium':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'paid':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <article
      itemScope
      itemType="https://schema.org/SoftwareApplication"
      className="bg-white border border-gray-200 rounded-xl p-6 hover:border-accent transition-colors group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl" aria-label={`${tool.name} icon`}>
            {tool.icon}
          </div>
          <div>
            <h3 
              itemProp="name"
              className="font-bold text-lg text-gray-900"
            >
              {tool.name}
              {tool.recommended && (
                <span 
                  className="ml-2 text-purple-600" 
                  title="Build ABA Recommended"
                  aria-label="Build ABA Recommended"
                >
                  ⭐
                </span>
              )}
            </h3>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-3">
        <span 
          className={`px-2 py-1 text-xs font-medium rounded border ${getPricingColor(tool.pricing.model)}`}
          itemProp="offers"
          itemScope
          itemType="https://schema.org/Offer"
        >
          <span itemProp="price">{tool.pricing.amount}</span>
        </span>
      </div>

      <p 
        itemProp="description"
        className="text-sm text-gray-600 mb-3"
      >
        {tool.descriptionShort}
      </p>

      <div className="bg-accent-light border border-accent/30 rounded-lg p-3 mb-3">
        <p className="text-xs font-semibold text-gray-700 mb-1">
          Why BCBAs use this:
        </p>
        <p className="text-sm text-gray-800">
          {tool.whyBCBAsUse}
        </p>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4">
        <p className="text-xs font-semibold text-purple-900 mb-1">
          💡 Build ABA Note:
        </p>
        <p className="text-xs text-purple-800 leading-relaxed">
          {tool.buildABANote}
        </p>
      </div>

      <button
        onClick={handleVisit}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition group-hover:bg-accent group-hover:text-gray-900"
      >
        Visit Site
        <ExternalLink className="w-4 h-4" />
      </button>

      <meta itemProp="applicationCategory" content={tool.category} />
      <meta itemProp="operatingSystem" content="Web" />
      <link itemProp="url" href={tool.websiteUrl} />
    </article>
  )
}
