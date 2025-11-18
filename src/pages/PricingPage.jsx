import React, { useState } from 'react'
import { Check, X, Info } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function PricingPage() {
  const { user, userTier } = useAuth()
  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      id: 'free',
      name: 'Parent Coaching Starter',
      monthlyPrice: 0,
      annualPrice: 0,
      description: 'Perfect for BCBAs exploring parent coaching as their first revenue stream',
      features: [
        'Discover your best-fit practice model with our 8-question assessment',
        'Full access to Parent Coaching dashboard with revenue roadmap',
        'Launch toolkit: 22 steps to get from idea to first client',
        'State-specific compliance checklists and vendor recommendations',
        'Personalized practice model recommendations based on your quiz'
      ],
      cta: 'Start Free',
      ctaAction: 'signup'
    },
    {
      id: 'premium',
      name: 'Full Practice Suite',
      monthlyPrice: 87,
      annualPrice: 777,
      description: 'For BCBAs ready to launch and scale across multiple revenue streams',
      badge: 'Most Popular',
      features: [
        'Everything in Free',
        'Unlock all 6 practice model dashboards (Coaching, Consulting, Clinical, Product, Training, Research)',
        '100+ done-for-you templates: contracts, emails, SOPs, workflows',
        'Compliance OS: HIPAA, ethics, and scope guidance',
        'Audit Defense Toolkit: prepare for BACB investigations',
        'Full CEU Tracker with certificate vault and audit packet generator',
        'Private BCBA Community: network with 1,200+ independent practitioners'
      ],
      cta: 'Start Premium',
      ctaAction: 'upgrade'
    },
    {
      id: 'annual',
      name: 'Annual Suite',
      monthlyPrice: 65,
      annualPrice: 777,
      description: 'Full access with 2 months free - best value for committed builders',
      badge: 'Best Value',
      features: [
        'Everything in Premium',
        'Save $174 with annual billing (2 months free)',
        'Priority support: 12-hour response time',
        'Early access to new features before general release',
        '1-on-1 annual strategy session with practice advisor',
        'Exclusive quarterly workshops and member resources'
      ],
      cta: 'Go Annual',
      ctaAction: 'upgrade'
    }
  ]

  const comparisonCategories = [
    {
      name: 'Practice Models & Dashboards',
      features: [
        { 
          name: 'Practice Model Assessment', 
          tooltip: '8-question quiz to identify your best-fit practice model',
          free: true, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Practice Model Dashboards', 
          tooltip: 'Complete revenue roadmaps for Parent Coaching, Consulting, Clinical Supervision, Product Development, Training & Workshops, and Research',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Dashboards', 
          annual: 'All 6 Dashboards' 
        }
      ]
    },
    {
      name: 'Dashboard Tools & Widgets',
      features: [
        { 
          name: 'Revenue Calculator', 
          tooltip: 'Interactive tool to model pricing and client load scenarios',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Practice Models', 
          annual: 'All 6 Practice Models' 
        },
        { 
          name: 'Client Capacity Planner', 
          tooltip: 'Calculate optimal caseload based on your availability and revenue goals',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Practice Models', 
          annual: 'All 6 Practice Models' 
        },
        { 
          name: 'Setup Timeline Estimator', 
          tooltip: 'Week-by-week breakdown of launch tasks and milestones',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Practice Models', 
          annual: 'All 6 Practice Models' 
        },
        { 
          name: 'Cost Analysis Widget', 
          tooltip: 'Track startup costs and monthly operating expenses',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Practice Models', 
          annual: 'All 6 Practice Models' 
        }
      ]
    },
    {
      name: 'Access & Support',
      features: [
        { 
          name: 'BCBA Community Access', 
          tooltip: 'Private network of 1,200+ independent BCBAs',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Support Response Time', 
          tooltip: 'How quickly our team responds to your questions and support tickets',
          free: '48 hours', 
          premium: '24 hours', 
          annual: '12 hours' 
        },
        { 
          name: 'Dedicated Account Manager', 
          tooltip: 'Personal point of contact for strategic guidance and platform support',
          free: false, 
          premium: false, 
          annual: true 
        },
        { 
          name: 'Priority Feature Requests', 
          tooltip: 'Your feature suggestions go to the front of the development queue',
          free: false, 
          premium: false, 
          annual: true 
        }
      ]
    },
    {
      name: 'Practice Launch',
      features: [
        { 
          name: 'Practice Launch Toolkit', 
          tooltip: '22 actionable steps across 5 categories: LLC formation, banking, insurance, licensing, telehealth',
          free: true, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'State Compliance Checklists', 
          tooltip: 'State-by-state requirements for licenses, insurance, and business formation',
          free: 'State-Specific', 
          premium: 'Complete + Updates', 
          annual: 'Complete + Updates' 
        },
        { 
          name: 'Launch Toolkit Progress Tracking', 
          tooltip: 'Visual dashboard showing which setup steps you have completed',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Annual Strategy Session', 
          tooltip: 'One-on-one call with practice advisor to review goals and growth plans',
          free: false, 
          premium: false, 
          annual: true 
        }
      ]
    },
    {
      name: 'Revenue Intelligence',
      features: [
        { 
          name: 'Personalized Results & Roadmap', 
          tooltip: 'Top 3 practice model recommendations based on your quiz answers',
          free: true, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Income Potential Analysis', 
          tooltip: 'Detailed revenue projections and pricing strategies for each practice model',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Practice Models', 
          annual: 'All 6 Practice Models' 
        },
        { 
          name: 'Market Fit Analysis', 
          tooltip: 'Target market sizing, demand signals, and competitive landscape breakdown',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Practice Models', 
          annual: 'All 6 Practice Models' 
        },
        { 
          name: 'Setup Time & Complexity Scoring', 
          tooltip: 'Estimated timeline and difficulty level to launch each practice model',
          free: 'Parent Coaching Only', 
          premium: 'All 6 Practice Models', 
          annual: 'All 6 Practice Models' 
        }
      ]
    },
    {
      name: 'Templates & Resources',
      features: [
        { 
          name: 'Professional Templates', 
          tooltip: 'Contracts, emails, SOPs, forms, and workflows',
          free: 'None', 
          premium: '100+ templates', 
          annual: '100+ templates' 
        },
        { 
          name: 'Contract Templates', 
          tooltip: 'Client agreements, service contracts, independent contractor agreements',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Email Sequences', 
          tooltip: 'Parent onboarding, intake, follow-ups, renewal campaigns',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'SOPs & Automation Workflows', 
          tooltip: 'Standard operating procedures for client management, billing, compliance',
          free: false, 
          premium: true, 
          annual: true 
        }
      ]
    },
    {
      name: 'Compliance & Legal',
      features: [
        { 
          name: 'CEU Tracker', 
          tooltip: 'Track BACB recertification requirements, upcoming deadlines, and CE hours',
          free: false, 
          premium: 'Full CEU Tracker + Certificate Vault + Audit Packet', 
          annual: 'Full CEU Tracker + Certificate Vault + Audit Packet' 
        },
        { 
          name: 'Compliance OS', 
          tooltip: 'Complete operating system for HIPAA, ethics, scope compliance',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Audit Defense Toolkit', 
          tooltip: 'Structured protocols to prepare for BACB audits and investigations',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Insurance Credentialing Guides', 
          tooltip: 'Step-by-step instructions for getting paneled with major insurance companies',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'HIPAA Business Associate Agreements', 
          tooltip: 'Required contracts when working with third-party vendors handling PHI',
          free: false, 
          premium: true, 
          annual: true 
        }
      ]
    },
    {
      name: 'AI & Automation',
      features: [
        { 
          name: 'Build ABA AI Assistant', 
          tooltip: 'Instant answers on setup, ethics, billing',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Smart Recommendations', 
          tooltip: 'AI-powered suggestions for templates, tools, and next steps based on your practice',
          free: false, 
          premium: true, 
          annual: true 
        },
        { 
          name: 'Automated Compliance Checks', 
          tooltip: 'Automatic monitoring of BACB ethics code changes and compliance updates',
          free: false, 
          premium: false, 
          annual: true 
        }
      ]
    }
  ]

  const getPrice = (plan) => {
    if (plan.id === 'free') return 0
    if (plan.id === 'annual') {
      return billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice
    }
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice
  }

  const getPriceDisplay = (plan) => {
    if (plan.id === 'free') {
      return { price: '$0', period: '/month' }
    }
    if (plan.id === 'annual') {
      return { price: '$777', period: '/year' }
    }
    if (billingCycle === 'annual') {
      return { price: '$' + plan.annualPrice, period: '/year' }
    }
    return { price: '$' + plan.monthlyPrice, period: '/month' }
  }

  const handleCTAClick = (plan) => {
    if (plan.ctaAction === 'signup') {
      window.location.href = '/quiz'
    } else {
      window.open('https://skool.com/aba/plans', '_blank', 'noopener,noreferrer')
    }
  }

  const renderCellValue = (value) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-green-600 mx-auto" />
      ) : (
        <X className="w-5 h-5 text-gray-300 mx-auto" />
      )
    }
    return <span className="text-sm text-gray-700">{value}</span>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Select your plan</h1>
          <p className="text-lg text-gray-600 text-center">
            Choose the plan that fits your practice goals
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center bg-white border border-gray-200 rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition ${
                billingCycle === 'monthly'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition flex items-center gap-2 ${
                billingCycle === 'annual'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="bg-[#f8d481] text-gray-900 text-xs font-bold px-2 py-0.5 rounded">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const { price, period } = getPriceDisplay(plan)
            const isCurrentPlan = user && plan.id === userTier

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-xl border-2 p-8 transition-all hover:shadow-xl hover:border-[#f8d481] relative ${
                  plan.badge === 'Most Popular'
                    ? 'border-[#f8d481] shadow-md'
                    : 'border-gray-200'
                }`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#f8d481] text-gray-900 text-xs font-bold px-4 py-1 rounded-full">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan Name */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-600">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center mb-1">
                    <span className="text-5xl font-bold text-gray-900">{price}</span>
                    <span className="text-gray-600 text-lg ml-1">{period}</span>
                  </div>
                  {plan.id === 'annual' && billingCycle === 'annual' && (
                    <p className="text-sm text-gray-500">~$65/month billed annually</p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                {isCurrentPlan ? (
                  <button
                    disabled
                    className="w-full py-3 rounded-lg font-semibold bg-gray-200 text-gray-500 cursor-not-allowed"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handleCTAClick(plan)}
                    className={`w-full py-3 rounded-lg font-semibold transition ${
                      plan.badge === 'Most Popular'
                        ? 'bg-[#f8d481] text-gray-900 hover:bg-[#f5c961]'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.cta}
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Compare our plans</h2>
            <p className="text-sm text-gray-600 mt-1">
              Detailed feature breakdown across all tiers
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Features
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Free
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Premium
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Annual
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonCategories.map((category, categoryIndex) => (
                  <React.Fragment key={`category-${categoryIndex}`}>
                    {/* Category Header */}
                    <tr className="bg-gray-100">
                      <td
                        colSpan={4}
                        className="px-6 py-3 text-sm font-bold text-gray-900"
                      >
                        {category.name}
                      </td>
                    </tr>
                    {/* Category Features */}
                    {category.features.map((feature, featureIndex) => (
                      <tr
                        key={`feature-${categoryIndex}-${featureIndex}`}
                        className="border-b border-gray-100 hover:bg-[#fffbf0] transition"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {feature.tooltip ? (
                              <div className="group relative inline-block">
                                <span className="text-sm text-gray-900 border-b border-dotted border-gray-400 cursor-help">
                                  {feature.name}
                                </span>
                                <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded px-3 py-2 w-64 z-10 shadow-lg">
                                  {feature.tooltip}
                                </div>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-900">{feature.name}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {renderCellValue(feature.free)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {renderCellValue(feature.premium)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {renderCellValue(feature.annual)}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Not sure which plan is right for you?
          </p>
          <a
            href="/quiz"
            className="inline-block px-6 py-3 bg-[#f8d481] text-gray-900 font-semibold rounded-lg hover:bg-[#f5c961] transition"
          >
            Take the Practice Model Assessment
          </a>
        </div>
      </div>
    </div>
  )
}
