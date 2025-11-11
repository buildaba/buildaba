export default function PricingPage() {
  const tiers = [
    {
      name: 'Free',
      price: 0,
      period: 'forever',
      description: 'Get started with track exploration',
      features: [
        'Track Finder Quiz',
        'View all 6 track dashboards',
        'Core scoring widgets',
        'Business fit sidebar previews',
        'First 2 deep-dive pages per track',
        'Free Skool community access',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Starter',
      price: 87,
      yearlyPrice: 697,
      period: 'month',
      description: 'Launch your practice in 90 days',
      features: [
        'Everything in Free',
        'All 8 deep-dive pages per track',
        'Download templates & resources',
        '90-day launch program',
        'Private community forum',
        'Weekly group coaching calls',
        'Email support',
      ],
      cta: 'Start 90-Day Launch',
      highlighted: true,
    },
    {
      name: 'Pro',
      price: 297,
      yearlyPrice: 2397,
      period: 'month',
      description: 'Advanced support & customization',
      features: [
        'Everything in Starter',
        'Monthly 1:1 strategy sessions',
        'Custom implementation plans',
        'AI automation setup (Lindy.ai)',
        'Priority support',
        'Advanced compliance review',
        'Affiliate program access',
      ],
      cta: 'Go Pro',
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Launch Path
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            All plans include BACB ethics-aligned guidance
          </p>
          <div className="inline-flex items-center gap-2 bg-nonclinical-light text-nonclinical-dark px-6 py-3 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">90-Day Money-Back Guarantee</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`bg-white rounded-2xl shadow-lg ${
                tier.highlighted ? 'ring-4 ring-primary transform scale-105' : ''
              } transition`}
            >
              {tier.highlighted && (
                <div className="bg-primary text-white text-center py-2 rounded-t-2xl font-semibold text-sm">
                  Most Popular
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <p className="text-gray-600 text-sm mb-6">{tier.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-gray-900">${tier.price}</span>
                    {tier.period && <span className="text-gray-600">/{tier.period}</span>}
                  </div>
                  {tier.yearlyPrice && (
                    <div className="mt-2 text-sm">
                      <span className="text-gray-600">or </span>
                      <span className="font-semibold text-gray-900">${tier.yearlyPrice}/year</span>
                      <span className="ml-2 text-nonclinical font-medium">(Save 20%)</span>
                    </div>
                  )}
                </div>

                <button
                  className={`w-full py-4 rounded-lg font-bold transition mb-6 ${
                    tier.highlighted
                      ? 'bg-primary text-white hover:bg-primary-600'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {tier.cta}
                </button>

                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-nonclinical flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Independent Practice?</h2>
          <p className="text-lg mb-6 opacity-90">
            Join 500+ BCBAs who have successfully launched with Build ABA
          </p>
          <button className="bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
            Start Free Today
          </button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 text-sm">
            All plans are month-to-month. Cancel anytime. No questions asked.
          </p>
        </div>
      </div>
    </div>
  )
}
