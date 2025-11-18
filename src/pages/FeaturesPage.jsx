import { Link } from 'react-router-dom'
import { featureCategories, getFeatureCount } from '../data/featuresData'
import FeatureCategory from '../components/FeatureCategory'
import FeatureCard from '../components/FeatureCard'

export default function FeaturesPage() {
  const totalFeatures = getFeatureCount()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Pick a Practice Model That Protects Your BACB Credential While Actually Funding Your Life
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Stop second-guessing which path to take. Compare compliance requirements, startup costs, revenue timelines, and market demand across all 6 models before you commit.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              <span><strong>6</strong> Practice Models</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span><strong>{totalFeatures}</strong> Features</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚀</span>
              <span><strong>90-Day</strong> Launch Roadmap</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Categories */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {featureCategories.map((category, index) => (
          <FeatureCategory 
            key={category.id} 
            category={category}
            variant={category.features.length <= 3 ? 'twoCol' : 'default'}
          >
            {category.features.map(feature => (
              <FeatureCard 
                key={feature.id} 
                feature={feature}
                variant="default"
              />
            ))}
          </FeatureCategory>
        ))}
      </div>

      {/* CTA Section */}
      <section className="bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Stop Building in Isolation
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join 200+ BCBAs who borrowed proven playbooks instead of guessing their way through ethics compliance, pricing strategies, and market validation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link
              to="/quiz"
              className="inline-block bg-accent text-gray-900 font-semibold px-8 py-4 rounded-lg hover:bg-accent-dark transition text-lg"
            >
              Take the Practice Model Assessment
            </Link>
            <Link
              to="/pricing"
              className="inline-block bg-gray-900 text-white font-semibold px-8 py-4 rounded-lg hover:bg-gray-800 transition text-lg"
            >
              View Pricing
            </Link>
          </div>

          {/* Additional Links */}
          <div className="flex items-center justify-center gap-6 pt-6 border-t border-gray-200">
            <a
              href="/pricing#comparison"
              className="text-gray-600 hover:text-gray-900 transition text-sm font-medium inline-flex items-center gap-1"
            >
              Compare All Features →
            </a>
            <a
              href="/pricing#faq"
              className="text-gray-600 hover:text-gray-900 transition text-sm font-medium inline-flex items-center gap-1"
            >
              Have questions? Check our FAQ →
            </a>
          </div>
          
          {/* Social Proof */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">Trusted by BCBAs across the country</p>
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold text-gray-900">200+</div>
                <div>BCBAs Trained</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold text-gray-900">6</div>
                <div>Practice Models</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold text-gray-900">90 Days</div>
                <div>To First Client</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
