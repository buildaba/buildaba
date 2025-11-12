import { Link } from 'react-router-dom'
import { ArrowRight, Zap } from 'lucide-react'
import UrgencyBanner from '../components/homepage/UrgencyBanner'
import CredibilityBadges from '../components/homepage/CredibilityBadges'
import TestimonialCard from '../components/homepage/TestimonialCard'
import QuizPreview from '../components/homepage/QuizPreview'
import OpportunityCostBadge from '../components/homepage/OpportunityCostBadge'
import SocialProofMetrics from '../components/homepage/SocialProofMetrics'
import TrackPreviewTiles from '../components/homepage/TrackPreviewTiles'
import ObjectionAccordion from '../components/homepage/ObjectionAccordion'
import StickyCTA from '../components/homepage/StickyCTA'

export default function HomePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <UrgencyBanner />
      
      {/* Hero Section */}
      <section className="bg-white py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Left: Hero Copy */}
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 border border-red-200 rounded-full mb-6">
                <Zap className="w-4 h-4 text-red-600" />
                <span className="text-sm font-semibold text-red-900">ATTENTION BCBAs</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Secure your first private BCBA client in 90 days with a compliance-proof Blueprint—even if you've only ever worked W-2
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Turn 10 clinical hours/week into <span className="font-bold text-gray-900">$4,000+ monthly recurring revenue</span> with the exact scripts, templates, and billing workflows
              </p>

              {/* CTA Stack */}
              <div className="space-y-4 mb-8">
                <Link
                  to="/quiz"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-gray-900 text-lg font-bold rounded-lg hover:bg-accent-dark transition shadow-md hover:shadow-xl"
                >
                  Build My 90-Day BCBA Plan
                  <span className="px-2 py-1 bg-gray-900 text-accent text-xs font-bold rounded">
                    90-DAY PLAN
                  </span>
                </Link>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="font-medium">Takes 3 minutes</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="font-medium">Free forever</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="font-medium">Instant results</span>
                  </div>
                </div>
                
                <Link
                  to="/quiz"
                  className="inline-block text-accent hover:text-accent-dark font-medium text-sm underline"
                >
                  Preview the 7 quiz questions →
                </Link>
                
                <p className="text-xs text-gray-500 italic">
                  No spam, cancel anytime, your data is private
                </p>
              </div>

              {/* Quiz Preview */}
              <QuizPreview />

              {/* Opportunity Cost */}
              <div className="mt-6">
                <OpportunityCostBadge />
              </div>
            </div>

            {/* Right: Trust Builders */}
            <div className="space-y-6">
              <TestimonialCard />
              <CredibilityBadges />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Metrics */}
      <SocialProofMetrics />

      {/* Track Preview Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Which revenue track is right for you?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from 6 proven business models based on your time, budget, and experience. Each includes real income benchmarks and start-to-revenue timelines.
            </p>
          </div>
          
          <TrackPreviewTiles />

          <div className="text-center mt-10">
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-gray-900 text-lg font-bold rounded-lg hover:bg-accent-dark transition shadow-md hover:shadow-xl"
            >
              Find My Best Track
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Objection Handling */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">
            Common Questions
          </h2>
          <p className="text-lg text-gray-600 mb-10 text-center">
            Everything you need to know before starting your BCBA practice
          </p>
          
          <ObjectionAccordion />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to secure your first BCBA client?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Take the free 3-minute quiz to get your personalized 90-day Blueprint with the exact steps to launch your independent practice.
          </p>
          <Link
            to="/quiz"
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-gray-900 text-lg font-bold rounded-lg hover:bg-accent-dark transition shadow-md hover:shadow-xl"
          >
            Build My 90-Day BCBA Plan
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-sm text-gray-500 mt-4 italic">
            No credit card required • BACB ethics-aligned • 2,400+ BCBAs trust us
          </p>
        </div>
      </section>

      <StickyCTA />
    </div>
  )
}
