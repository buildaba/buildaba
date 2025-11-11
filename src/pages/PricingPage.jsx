export default function PricingPage() {
  const tiers = [
    {
      name: 'Free',
      price: 0,
      period: '',
      description: 'Get started with track exploration',
      features: [
        'Track Finder Quiz',
        'View all 6 track dashboards',
        'Core scoring widgets',
        'Business fit previews',
        'First 2 deep-dive pages',
        'Free community access',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Starter',
      price: 87,
      yearlyPrice: 697,
      period: '/month',
      description: 'Launch your practice in 90 days',
      features: [
        'Everything in Free',
        'All 8 deep-dive pages',
        'Templates & resources',
        '90-day launch program',
        'Private community forum',
        'Weekly group calls',
        'Email support',
      ],
      cta: 'Start 90-Day Launch',
      highlighted: true,
    },
    {
      name: 'Pro',
      price: 297,
      yearlyPrice: 2397,
      period: '/month',
      description: 'Advanced support & customization',
      features: [
        'Everything in Starter',
        '1:1 strategy sessions',
        'Custom implementation plans',
        'AI automation setup',
        'Priority support',
        'Compliance review',
        'Affiliate program access',
      ],
      cta: 'Go Pro',
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Choose Your Launch Path
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            All plans include BACB ethics-aligned guidance
          </p>
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-5 py-2 rounded-md">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">90-Day Money-Back Guarantee</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`bg-white rounded-lg overflow-hidden ${
                tier.highlighted ? 'ring-2 ring-accent shadow-lg' : 'border border-gray-200'
              }`}
            >
              {tier.highlighted && (
                <div className="bg-accent text-white text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <p className="text-gray-600 text-sm mb-6">{tier.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-gray-900">${tier.price}</span>
                    {tier.period && <span className="text-gray-600">{tier.period}</span>}
                  </div>
                  {tier.yearlyPrice && (
                    <div className="mt-2 text-sm">
                      <span className="text-gray-600">or </span>
                      <span className="font-semibold text-gray-900">${tier.yearlyPrice}/year</span>
                      <span className="ml-2 text-green-700 font-medium">(Save 20%)</span>
                    </div>
                  )}
                </div>

                <button
                  className={`w-full py-3 rounded-md font-semibold transition mb-6 ${
                    tier.highlighted
                      ? 'bg-accent text-white hover:bg-accent-dark'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {tier.cta}
                </button>

                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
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

        <div className="bg-accent rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to Build Your Independent Practice?</h2>
          <p className="text-lg mb-6 opacity-90">
            Join 500+ BCBAs who have successfully launched with Build ABA
          </p>
          <button className="bg-white text-accent px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
            Start Free Today
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            All plans are month-to-month. Cancel anytime. No questions asked.
          </p>
        </div>
      </div>
    </div>
  )
}
