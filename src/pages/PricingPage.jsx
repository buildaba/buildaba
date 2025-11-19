import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, X, Info } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import SEO from "../components/SEO";

export default function PricingPage() {
  const { user, userTier } = useAuth();
  const [billingCycle, setBillingCycle] = useState("monthly");

  const plans = [
    {
      id: "free",
      name: "Practice Explorer (Free)",
      monthlyPrice: 0,
      annualPrice: 0,
      description:
        "Test-drive the program structure and see if private practice is right for you",
      features: [
        "Practice Model Assessment to find your best-fit revenue stream",
        "Access to Parent Coaching practice dashboard and revenue projections",
        "Launch toolkit: 22 foundational steps for business setup",
        "State-specific compliance guidance and vendor recommendations",
        "Community access to see weekly peer discussion topics",
        "Preview of live event calendar and accountability structure",
      ],
      cta: "Start Free Assessment",
      ctaAction: "signup",
    },
    {
      id: "premium",
      name: "90-Day Launch Program",
      monthlyPrice: 87,
      annualPrice: 777,
      description:
        "Join the cohort launching this quarter — land your first client in 90 days or get your money back",
      badge: "Most Popular",
      features: [
        "Daily accountability program: 1-2 hours/day for 90 days",
        "3x weekly live support: peer implementation calls + founder Q&A",
        "Full cohort access: launch alongside other BCBAs this quarter",
        "Complete 90-day roadmap: weeks 1-12 broken down day-by-day",
        "All 6 practice model dashboards + AI assistant for personalized guidance",
        "100+ templates, compliance OS, audit defense toolkit",
        "90-Day Client Guarantee: first client or full refund",
      ],
      cta: "Join Current Cohort",
      ctaAction: "upgrade",
    },
    {
      id: "annual",
      name: "Annual Program (Best Value)",
      monthlyPrice: 65,
      annualPrice: 777,
      description:
        "Full year of support for BCBAs scaling beyond their first client — save $174",
      badge: "Best Value",
      features: [
        "Everything in 90-Day Program",
        "12 months of ongoing community access and live support calls",
        "Priority founder office hours (12-hour response time)",
        "Quarterly 1-on-1 strategy sessions with practice advisor",
        "Early access to new features and exclusive workshops",
        "Save $174 compared to monthly (2 months free)",
      ],
      cta: "Join Annual Cohort + 12 Months Support",
      ctaAction: "upgrade",
    },
  ];

  const comparisonCategories = [
    {
      name: "Practice Discovery",
      features: [
        {
          name: "Practice Model Assessment",
          tooltip: "8-question quiz to identify your best-fit practice model",
          free: true,
          premium: true,
          annual: true,
        },
        {
          name: "Personalized Results & Roadmap",
          tooltip:
            "Top 3 practice model recommendations based on your quiz answers",
          free: true,
          premium: true,
          annual: true,
        },
        {
          name: "Practice Model Dashboards",
          tooltip:
            "Complete revenue roadmaps for Parent Coaching, Consulting, Clinical Supervision, Product Development, Training & Workshops, and Research",
          free: "Parent Coaching Only",
          premium: "All 6 Dashboards",
          annual: "All 6 Dashboards",
        },
      ],
    },
    {
      name: "Revenue Intelligence",
      features: [
        {
          name: "Income Potential Analysis",
          tooltip:
            "Detailed revenue projections and pricing strategies for each practice model",
          free: "Parent Coaching Only",
          premium: "All 6 Practice Models",
          annual: "All 6 Practice Models",
        },
        {
          name: "Market Fit Analysis",
          tooltip:
            "Target market sizing, demand signals, and competitive landscape breakdown",
          free: "Parent Coaching Only",
          premium: "All 6 Practice Models",
          annual: "All 6 Practice Models",
        },
        {
          name: "Setup Time & Complexity Scoring",
          tooltip:
            "Estimated timeline and difficulty level to launch each practice model",
          free: "Parent Coaching Only",
          premium: "All 6 Practice Models",
          annual: "All 6 Practice Models",
        },
        {
          name: "Market Proof Evidence Kit",
          tooltip:
            "Real market data: Reddit engagement, Facebook groups, YouTube views, conversion rates",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "Now-or-Never Opportunity Brief",
          tooltip:
            "Market timing analysis: autism diagnosis trends, BCBA burnout rates, insurance mandate expansion",
          free: false,
          premium: true,
          annual: true,
        },
      ],
    },
    {
      name: "Dashboard Tools & Widgets",
      features: [
        {
          name: "Revenue Calculator",
          tooltip:
            "Interactive tool to model pricing and client load scenarios",
          free: "Parent Coaching Only",
          premium: "All 6 Practice Models",
          annual: "All 6 Practice Models",
        },
        {
          name: "Client Capacity Planner",
          tooltip:
            "Calculate optimal caseload based on your availability and revenue goals",
          free: "Parent Coaching Only",
          premium: "All 6 Practice Models",
          annual: "All 6 Practice Models",
        },
        {
          name: "Setup Timeline Estimator",
          tooltip: "Week-by-week breakdown of launch tasks and milestones",
          free: "Parent Coaching Only",
          premium: "All 6 Practice Models",
          annual: "All 6 Practice Models",
        },
        {
          name: "Cost Analysis Widget",
          tooltip: "Track startup costs and monthly operating expenses",
          free: "Parent Coaching Only",
          premium: "All 6 Practice Models",
          annual: "All 6 Practice Models",
        },
      ],
    },
    {
      name: "Practice Launch",
      features: [
        {
          name: "Practice Launch Toolkit",
          tooltip:
            "22 actionable steps across 5 categories: LLC formation, banking, insurance, licensing, telehealth",
          free: true,
          premium: true,
          annual: true,
        },
        {
          name: "State Compliance Checklists",
          tooltip:
            "State-by-state requirements for licenses, insurance, and business formation",
          free: "State-Specific",
          premium: "Complete + Updates",
          annual: "Complete + Updates",
        },
        {
          name: "Launch Toolkit Progress Tracking",
          tooltip:
            "Visual dashboard showing which setup steps you have completed",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "90-Day Launch Command Plan",
          tooltip:
            "Month-by-month launch plan with exact action steps for weeks 1-12",
          free: false,
          premium: true,
          annual: true,
        },
      ],
    },
    {
      name: "Templates & Resources",
      features: [
        {
          name: "Professional Templates",
          tooltip: "Contracts, emails, SOPs, forms, and workflows",
          free: "None",
          premium: "100+ templates",
          annual: "100+ templates",
        },
        {
          name: "Contract Templates",
          tooltip:
            "Client agreements, service contracts, independent contractor agreements",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "Email Sequences",
          tooltip: "Parent onboarding, intake, follow-ups, renewal campaigns",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "SOPs & Automation Workflows",
          tooltip:
            "Standard operating procedures for client management, billing, compliance",
          free: false,
          premium: true,
          annual: true,
        },
      ],
    },
    {
      name: "Compliance & Legal",
      features: [
        {
          name: "CEU Tracker",
          tooltip:
            "Track BACB recertification requirements, upcoming deadlines, and CE hours",
          free: false,
          premium: "Full CEU Tracker + Certificate Vault + Audit Packet",
          annual: "Full CEU Tracker + Certificate Vault + Audit Packet",
        },
        {
          name: "Compliance OS",
          tooltip:
            "Complete operating system for HIPAA, ethics, scope compliance",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "Audit Defense Toolkit",
          tooltip:
            "Structured protocols to prepare for BACB audits and investigations",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "Insurance Credentialing Guides",
          tooltip:
            "Step-by-step instructions for getting paneled with major insurance companies",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "HIPAA Business Associate Agreements",
          tooltip:
            "Required contracts when working with third-party vendors handling PHI",
          free: false,
          premium: true,
          annual: true,
        },
      ],
    },
    {
      name: "AI & Automation",
      features: [
        {
          name: "Practice Launch AI Assistant",
          tooltip:
            "Get instant, personalized answers about LLC formation, state compliance, insurance, banking, and licensing based on your practice model and state",
          free: "Popular Questions Preview",
          premium: "Full Chat Access",
          annual: "Full Chat Access",
        },
        {
          name: "Smart Recommendations",
          tooltip:
            "AI-powered suggestions for templates, tools, and next steps based on your practice",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "AI Offer Builder Scripts",
          tooltip:
            "AI-generated prompts and templates for offer creation, positioning, and go-to-market strategy",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "Automated Compliance Checks",
          tooltip:
            "Automatic monitoring of BACB ethics code changes and compliance updates",
          free: false,
          premium: false,
          annual: true,
        },
      ],
    },
    {
      name: "Access & Support",
      features: [
        {
          name: "BCBA Community Access",
          tooltip: "Private network of 1,200+ independent BCBAs",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "Support Response Time",
          tooltip:
            "How quickly our team responds to your questions and support tickets",
          free: "48 hours",
          premium: "24 hours",
          annual: "12 hours",
        },
        {
          name: "Trusted Vendor Negotiated Rates",
          tooltip:
            "Exclusive discounts with ZenBusiness (LLC), Novo (banking), Hiscox (insurance), SimplePractice (EMR)",
          free: false,
          premium: true,
          annual: true,
        },
        {
          name: "Dedicated Account Manager",
          tooltip:
            "Personal point of contact for strategic guidance and platform support",
          free: false,
          premium: false,
          annual: true,
        },
        {
          name: "Annual Strategy Session",
          tooltip:
            "One-on-one call with practice advisor to review goals and growth plans",
          free: false,
          premium: false,
          annual: true,
        },
      ],
    },
  ];

  const getPrice = (plan) => {
    if (plan.id === "free") return 0;
    if (plan.id === "annual") {
      return billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;
    }
    return billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;
  };

  const getPriceDisplay = (plan) => {
    if (plan.id === "free") {
      return { price: "$0", period: "/month" };
    }
    if (plan.id === "annual") {
      return { price: "$777", period: "/year" };
    }
    if (billingCycle === "annual") {
      return { price: "$" + plan.annualPrice, period: "/year" };
    }
    return { price: "$" + plan.monthlyPrice, period: "/month" };
  };

  const handleCTAClick = (plan) => {
    if (plan.ctaAction === "signup") {
      window.location.href = "/quiz";
    } else {
      window.open(
        "https://skool.com/aba/plans",
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  const renderCellValue = (value) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 text-green-600 mx-auto" />
      ) : (
        <X className="w-5 h-5 text-gray-300 mx-auto" />
      );
    }
    return <span className="text-sm text-gray-700">{value}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8 md:py-12">
        <div className="max-w-5xl mx-auto px-6 sm:px-6 lg:px-8">
          {/* Guarantee Badge */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-green-800">90-Day Client Guarantee or Money Back</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center">
            Join the 90-Day Launch Program
          </h1>
          <p className="text-base md:text-lg text-gray-600 text-center max-w-3xl mx-auto mb-6">
            Daily accountability, weekly peer implementation calls, and founder-led Q&A sessions to help you land your first client in 90 days—guaranteed.
          </p>

          {/* Program Highlights */}
          <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="text-center px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="font-semibold text-gray-900 mb-1">1-2 hrs/day</div>
              <div className="text-sm text-gray-600">Time Commitment</div>
            </div>
            <div className="text-center px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="font-semibold text-gray-900 mb-1">3x Weekly</div>
              <div className="text-sm text-gray-600">Live Support Calls</div>
            </div>
            <div className="text-center px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="font-semibold text-gray-900 mb-1">Peer Cohort</div>
              <div className="text-sm text-gray-600">Launch Together</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Billing Toggle */}
        <div className="flex justify-center mb-8 md:mb-12">
          <div className="inline-flex items-center bg-white border border-gray-200 rounded-lg p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 sm:px-6 py-2.5 sm:py-2 rounded-md text-sm font-semibold transition ${
                billingCycle === "monthly"
                  ? "bg-gray-900 text-white"
                  : "text-gray-700 hover:text-gray-900"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-4 sm:px-6 py-2.5 sm:py-2 rounded-md text-sm font-semibold transition flex items-center gap-2 ${
                billingCycle === "annual"
                  ? "bg-gray-900 text-white"
                  : "text-gray-700 hover:text-gray-900"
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
          {plans.map((plan) => {
            const { price, period } = getPriceDisplay(plan);
            const isCurrentPlan = user && plan.id === userTier;

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-xl border-2 p-8 transition-all hover:shadow-xl hover:border-[#f8d481] relative ${
                  plan.badge === "Most Popular"
                    ? "border-[#f8d481] shadow-md"
                    : "border-gray-200"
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-600">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center mb-1">
                    <span className="text-5xl font-bold text-gray-900">
                      {price}
                    </span>
                    <span className="text-gray-600 text-lg ml-1">{period}</span>
                  </div>
                  {plan.id === "annual" && billingCycle === "annual" && (
                    <p className="text-sm text-gray-500">
                      ~$65/month billed annually
                    </p>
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
                    className="w-full py-3.5 rounded-lg font-semibold bg-gray-200 text-gray-500 cursor-not-allowed"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handleCTAClick(plan)}
                    className={`w-full py-3.5 rounded-lg font-semibold transition ${
                      plan.badge === "Most Popular"
                        ? "bg-[#f8d481] text-gray-900 hover:bg-[#f5c961] active:bg-[#f5c961]"
                        : "bg-gray-900 text-white hover:bg-gray-800 active:bg-gray-700"
                    }`}
                  >
                    {plan.cta}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Guarantee Explainer */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 mb-12">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Check className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                The 90-Day Client Guarantee
              </h2>
            </div>
            <p className="text-gray-700 text-center mb-6">
              We're so confident in the program structure that we guarantee results. Here's exactly how it works:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-5 border border-green-200">
                <h3 className="font-semibold text-gray-900 mb-3">What You Must Do:</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Complete all 90 days of program actions (documented in the toolkit)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Attend at least 2 live support calls per week</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Post progress check-ins in the community at least 3x/week</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Implement the outreach strategies provided in weeks 5-12</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-5 border border-green-200">
                <h3 className="font-semibold text-gray-900 mb-3">What You Get:</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Your first paying client within 90 days</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Full refund if you complete the program and don't land a client</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>No questions asked—just show your completion documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>You keep all the resources and templates either way</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-green-200">
              <p className="text-sm text-gray-700 text-center mb-3">
                <strong>How to Document & Request Refund:</strong> The toolkit auto-tracks your completed steps. Community participation is visible in your profile. At day 90, if you haven't landed a client, email us your completion report—we'll process your refund within 5 business days.
              </p>
              <p className="text-sm text-gray-600 text-center italic">
                This guarantee reflects our commitment to your success. We're not here to collect membership fees and disappear—we're here to help you build a practice that changes your life.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Link */}
        <div className="text-center mb-8">
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("faq")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="text-gray-600 hover:text-gray-900 transition text-sm font-medium inline-flex items-center gap-1"
          >
            Have questions? Check our FAQ →
          </a>
        </div>

        {/* Comparison Table */}
        <div
          id="comparison"
          className="bg-white rounded-xl border border-gray-200 overflow-hidden"
        >
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg md:text-xl font-bold text-gray-900">
              Compare our plans
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Detailed feature breakdown across all tiers
            </p>
            <p className="text-xs text-gray-500 mt-2 md:hidden">
              ← Swipe to see all columns →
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
                              <span className="text-sm text-gray-900">
                                {feature.name}
                              </span>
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

          {/* View All Features Link */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center">
            <Link
              to="/features"
              className="text-sm text-gray-900 hover:text-gray-700 font-medium transition-colors inline-flex items-center gap-1"
            >
              View All Features →
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <div
          id="faq"
          className="mt-16 bg-white rounded-xl border border-gray-200 p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What's included in the free tier?
              </h3>
              <p className="text-gray-600">
                You get complete access to the Parent Coaching dashboard with
                revenue calculators, client capacity planning tools, and the
                full Practice Launch Toolkit (22 actionable setup steps). This
                gives you everything needed to launch one specific practice
                model.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Can I upgrade or downgrade anytime?
              </h3>
              <p className="text-gray-600">
                Yes! You can upgrade to Premium or Annual plans at any time. If
                you downgrade, you'll retain access to premium features until
                the end of your billing period, then automatically switch to the
                free tier.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What's the difference between Premium and Annual plans?
              </h3>
              <p className="text-gray-600">
                Both plans include all 6 practice model dashboards, 100+
                templates, CEU Tracker, and compliance tools. Annual adds faster
                support (12-hour response), a dedicated account manager,
                priority feature requests, and an annual strategy session—all
                while saving 25% compared to monthly billing.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Do you offer refunds?
              </h3>
              <p className="text-gray-600">
                We offer a 14-day money-back guarantee on all paid plans. If
                you're not satisfied, contact support within 14 days of purchase
                for a full refund, no questions asked.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                How does the Practice Launch Toolkit work?
              </h3>
              <p className="text-gray-600">
                The toolkit breaks down practice setup into 5 essential
                categories: LLC formation, business banking, insurance, BCBA
                licensing, and telehealth setup. Each category includes
                state-specific checklists, vendor recommendations, and
                step-by-step guides. It's available to all users, free and paid.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Can I access templates without upgrading?
              </h3>
              <p className="text-gray-600">
                Templates (contracts, emails, SOPs, forms) are premium-only. The
                free tier focuses on decision-making tools and the launch
                toolkit, while premium unlocks operational resources to run your
                practice.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Is the BCBA Community included in all plans?
              </h3>
              <p className="text-gray-600">
                Yes! All paid plans (Premium and Annual) include access to our
                private community of 1,200+ independent BCBAs. Free tier users
                can upgrade anytime to join.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What if I want to explore multiple practice models?
              </h3>
              <p className="text-gray-600">
                The free tier gives you full depth on Parent Coaching so you can
                see how our dashboards work. If you want to compare all 6
                practice models (Consulting, Clinical Supervision, Product
                Development, Training & Workshops, Research), you'll need
                Premium or Annual to access their complete dashboards and
                widgets.
              </p>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-12 bg-white rounded-xl border border-gray-200 p-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Ready to Build Your Independent Practice?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join BCBAs launching successful practices. Start free or unlock
            everything.
          </p>
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-block px-8 py-3 bg-[#f8d481] text-gray-900 font-semibold rounded-lg hover:bg-[#f5c961] transition"
          >
            Back to choose your plan
          </button>
        </div>
      </div>
    </div>
  );
}
