import { Check, Plus, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function PricingPage() {
  const { user, userTier } = useAuth()

  const tiers = [
    {
      id: 'free',
      name: 'Standard',
      price: 0,
      period: '/month',
      features: [
        { text: 'Private BCBA Community → Network, get your questions answered, and unlock 100% support.', type: 'included', link: 'https://skool.com/aba' },
        { text: 'Founder Fit Assessment → Learn which business model fits your skills, lifestyle & goals.', type: 'included' },
        { text: 'Practice Builder Toolkit → Start w/ a proven system. Clear, compliant, built for BCBAs.', type: 'included' },
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 87,
      period: '/month',
      features: [
        { text: 'EVERYTHING IN FREE PLAN', type: 'included' },
        { text: '+ 90-Day Launch Program → Day-by-day roadmap to 1st client. Guaranteed or refund.', type: 'premium' },
        { text: '+ Build ABA AI Assistant → Instant answers on setup, BACB ethics, billing, contracts.', type: 'premium' },
        { text: '+ Revenue Intel Dashboards → Compare income potential, setup time, compliance risk.', type: 'premium' },
        { text: '+ Billing & Compliance Kit → Insurance credentialing, prior auths, audit defense.', type: 'premium' },
        { text: '+ 50+ Plug-and-Play Templates → Contracts, emails, proposals, SOPs, automations.', type: 'premium' },
      ],
    },
    {
      id: 'vip',
      name: 'VIP',
      price: 187,
      period: '/month',
      features: [
        { text: 'EVERYTHING IN FREE AND PREMIUM PLANS', type: 'included' },
        { text: '+ Neurodiversity Certificate → 8-CEU specialization to differentiate your practice', type: 'premium' },
        { text: '+ Ethics & Supervision Fast-Track → Complete your 4+3 required CEUs in one weekend', type: 'premium' },
        { text: '+ 2 case consultations per quarter → (normally $400 value)', type: 'premium' },
        { text: '+ Unlimited BACB CEUs → 2 fresh workshops monthly + 40+ vault = never buy CEUs again', type: 'premium' },
        { text: '+ BCBA Super Match', type: 'premium' },
      ],
    },
  ]

  const currentTier = tiers.find(t => t.id === userTier) || tiers[0]

  const renderFeatureIcon = (feature) => {
    if (feature.type === 'included') {
      return <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
    } else if (feature.type === 'premium') {
      return <Plus className="w-5 h-5 text-green-600 flex-shrink-0" />
    }
  }

  const handleUpgradeClick = (tier) => {
    if (tier.id === 'free') {
      return
    }
    window.open('https://skool.com/aba/plans', '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900">Change your plan</h1>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {tiers.map((tier) => {
            const isCurrentPlan = user && tier.id === userTier

            return (
              <div
                key={tier.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              >
                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-5xl font-bold text-gray-900">${tier.price}</span>
                    <span className="text-gray-600 text-lg ml-1">{tier.period}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xl font-semibold text-gray-900">{tier.name}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {tier.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2.5">
                      {renderFeatureIcon(feature)}
                      {feature.link ? (
                        <a
                          href={feature.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-700 hover:text-gray-900 flex items-center gap-1 group"
                        >
                          {feature.text.replace(' →', '')}
                          <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                        </a>
                      ) : (
                        <span className="text-sm text-gray-700">{feature.text}</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                {isCurrentPlan ? (
                  <button
                    disabled
                    className="w-full py-3 rounded-lg font-semibold bg-gray-200 text-gray-500 cursor-not-allowed uppercase text-sm"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handleUpgradeClick(tier)}
                    className="w-full py-3 rounded-lg font-semibold bg-[#f8d481] text-gray-900 hover:bg-[#f5c961] transition uppercase text-sm"
                  >
                    {tier.id === 'free' ? 'Current Plan' : tier.id === 'premium' ? 'Join Premium' : 'Join VIP'}
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Footer */}
        {user && (
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              You're currently paying ${currentTier.price}/month for {currentTier.name}.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
