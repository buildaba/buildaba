import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import SignupModal from "../components/SignupModal";
import { Check, X, ChevronDown, ChevronUp } from "lucide-react";
import SEO from "../components/SEO";

export default function JoinPage() {
  const { user, userTier } = useAuth();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [pricingToggle, setPricingToggle] = useState("annual");

  const handleUpgradeClick = () => {
    if (!user) {
      setShowSignupModal(true);
    } else {
      window.location.href =
        "mailto:support@buildaba.com?subject=Upgrade%20to%20Paid%20Membership";
    }
  };

  const testimonials = [
    {
      name: "Dr. Sarah Chen, BCBA-D",
      role: "Former Agency Clinical Director → Independent Practice Owner",
      quote:
        "I launched my first private client in 6 weeks. Build ABA's compliance templates saved me hundreds of hours and gave me the confidence to leave my agency role.",
      metric: "First client in 45 days",
      avatar: "SC",
    },
    {
      name: "Marcus Rodriguez, BCBA",
      role: "Telehealth Consultant, Florida",
      quote:
        "The state-specific compliance guides are worth the membership alone. I avoided 3 major regulatory mistakes that would have cost me thousands.",
      metric: "$12K saved in compliance errors",
      avatar: "MR",
    },
    {
      name: "Dr. Jennifer Park, BCBA",
      role: "Part-Time Supervisor → Full-Time Independent",
      quote:
        "Build ABA helped me transition from side hustle to $15K/month in 4 months. The roadmaps are incredibly specific and actionable.",
      metric: "$15K/month in 4 months",
      avatar: "JP",
    },
  ];

  const faqs = [
    {
      question: "I'm still working full-time. Do I have time for this?",
      answer:
        "Yes. Most successful members start while working full-time. Our Launch roadmaps are designed for 5-10 hours/week, and you can scale up as you build confidence. The fastest path to independence is starting while you still have stable income.",
    },
    {
      question: "What if I'm not sure which business model is right for me?",
      answer:
        "That's exactly what the Practice Model Assessment solves. In 8 questions, you'll get personalized recommendations based on your time, budget, experience, and goals. Free members can explore all 6 practice models to find their best fit.",
    },
    {
      question: "Is this BACB Ethics Code compliant?",
      answer:
        "Absolutely. All content is aligned with the BACB Ethics Code and reviewed by practicing BCBAs. We emphasize ethical decision-making, dual relationship management, and scope of practice throughout every resource.",
    },
    {
      question: "What's the difference between free and paid membership?",
      answer:
        "Free members get the Practice Model Assessment, business fit analysis, and foundational resources. Paid members unlock state-specific compliance guides, launch checklists, document templates, audit defense toolkits, and exclusive partner discounts that save thousands in setup costs.",
    },
    {
      question: "How quickly will I see ROI on the paid membership?",
      answer:
        "Most members recoup the investment with their first private client. Our templates alone save 40+ hours of documentation setup ($2,000+ in billable time). Plus, compliance guides prevent costly regulatory mistakes that can cost $5K-$15K to fix.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes. No long-term contracts or commitments. Cancel anytime if Build ABA isn't accelerating your path to independent practice.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Leave Agency Burnout.
              <br />
              Launch Your Independent
              <br />
              BCBA Practice with Confidence.
            </h1>
            <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Stop trading hours for paychecks. Build ABA gives you the
              roadmaps, compliance tools, and proven systems to transition from
              overworked agency clinician to thriving independent practice
              owner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/quiz/start"
                className="w-full sm:w-auto px-8 py-4 bg-[#f8d481] text-gray-900 font-bold text-lg rounded-lg hover:bg-[#f5c865] transition shadow-md hover:shadow-lg"
              >
                Start Free — Take the Assessment
              </Link>
              <button
                onClick={handleUpgradeClick}
                className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white font-bold text-lg rounded-lg hover:bg-gray-800 transition shadow-md hover:shadow-lg"
              >
                Upgrade to Paid
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Join 1,200+ BCBAs building independent practices
            </p>
          </div>
        </div>
      </section>

      {/* Credibility Strip */}
      <section className="bg-gray-50 py-8 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                1,200+
              </div>
              <div className="text-sm text-gray-600">
                BCBAs Building Independence
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                6 Practice Models
              </div>
              <div className="text-sm text-gray-600">
                Revenue Models Analyzed
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                50 States
              </div>
              <div className="text-sm text-gray-600">
                Compliance Guides Available
              </div>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            ✓ BACB Ethics Code Aligned • ✓ State-Specific Compliance • ✓
            Audit-Safe Documentation
          </p>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="bg-white py-16 sm:py-20 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
            From Overwhelmed to Empowered
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
                <X className="w-5 h-5" />
                Agency Life
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✗</span> 20+ client
                  caseloads with no control
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✗</span> Insurance
                  denials eating your billable hours
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✗</span> Constant
                  compliance anxiety
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✗</span> Earning $70K
                  while generating $200K in revenue
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">✗</span> No time for
                  family, hobbies, or yourself
                </li>
              </ul>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
                <Check className="w-5 h-5" />
                Independent Practice
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-2">
                  <span className="text-green-600 font-bold">✓</span> Choose
                  your ideal clients and caseload size
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600 font-bold">✓</span> Audit-safe
                  systems that protect your license
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600 font-bold">✓</span> Keep 100%
                  of what you earn
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600 font-bold">✓</span> Work 20
                  hours/week and earn $10K-$20K/month
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600 font-bold">✓</span> Freedom,
                  flexibility, and financial independence
                </li>
              </ul>
            </div>
          </div>
          <p className="text-center text-gray-600 mt-8 text-lg">
            <strong>The gap?</strong> A proven roadmap and compliance
            confidence. That's what Build ABA delivers.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            Everything You Need to Launch, Grow, and Protect
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            We've organized your path to independence into three outcomes-driven
            systems
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Launch</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Get from idea to first client in 45-90 days
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> Practice
                  Model Assessment (6 revenue models)
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" />{" "}
                  State-specific LLC & licensing guides
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> Business
                  banking & insurance setup
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> First
                  client acquisition roadmap
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="text-3xl mb-3">📈</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Grow</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Scale revenue while protecting your time
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> Client
                  agreements & consent forms
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> Insurance
                  credentialing guides
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> Pricing &
                  packaging strategies
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" />{" "}
                  Supervision & RBT hiring systems
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="text-3xl mb-3">🛡️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Protect</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Stay compliant, avoid audits, protect your license
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> HIPAA
                  compliance toolkit
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> Medicaid
                  audit defense prep
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" /> BACB
                  ethics & scope guidance
                </li>
                <li className="flex gap-2">
                  <Check className="w-4 h-4 text-green-600 mt-0.5" />{" "}
                  Documentation & records retention
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-900 text-white rounded-lg p-8 text-center">
            <p className="text-lg mb-4">
              <strong className="text-[#f8d481]">Time Saved:</strong> 200+ hours
              in research and documentation setup
            </p>
            <p className="text-lg">
              <strong className="text-[#f8d481]">Money Saved:</strong> $5K-$15K
              in compliance mistakes and consultant fees
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-white py-16 sm:py-20 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            Choose Your Path to Independence
          </h2>
          <p className="text-xl text-gray-600 text-center mb-8">
            Start free. Upgrade when you're ready to launch.
          </p>

          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setPricingToggle("monthly")}
                className={`px-6 py-2 rounded-md font-semibold transition ${
                  pricingToggle === "monthly"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setPricingToggle("annual")}
                className={`px-6 py-2 rounded-md font-semibold transition ${
                  pricingToggle === "annual"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600"
                }`}
              >
                Annual{" "}
                <span className="text-green-600 text-sm ml-1">(Save 20%)</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
              <div className="mb-6">
                <div className="text-4xl font-bold text-gray-900">$0</div>
                <div className="text-sm text-gray-500">Forever free</div>
              </div>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-green-600" /> Practice Model
                  Assessment
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-green-600" /> Business Fit
                  Analysis (6 practice models)
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-green-600" /> Basic practice
                  launch checklist
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-green-600" /> Revenue model
                  comparisons
                </li>
                <li className="flex gap-2">
                  <X className="w-5 h-5 text-gray-300" /> State-specific
                  compliance guides
                </li>
                <li className="flex gap-2">
                  <X className="w-5 h-5 text-gray-300" /> Document templates
                  library
                </li>
                <li className="flex gap-2">
                  <X className="w-5 h-5 text-gray-300" /> Audit defense toolkit
                </li>
              </ul>
              <Link
                to="/quiz/start"
                className="block w-full text-center px-6 py-3 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition"
              >
                Start Free
              </Link>
            </div>

            <div className="bg-[#f8d481] border-2 border-gray-900 rounded-lg p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm font-bold px-4 py-1 rounded-full">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Paid Membership
              </h3>
              <div className="mb-6">
                <div className="text-4xl font-bold text-gray-900">
                  {pricingToggle === "annual" ? "$197" : "$247"}
                </div>
                <div className="text-sm text-gray-700">
                  {pricingToggle === "annual"
                    ? "per year (save $396)"
                    : "per month"}
                </div>
              </div>
              <ul className="space-y-3 mb-8 text-gray-900">
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-gray-900 font-bold" />{" "}
                  Everything in Free, plus:
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-gray-900 font-bold" />{" "}
                  <strong>50-state compliance guides</strong>
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-gray-900 font-bold" />{" "}
                  <strong>Launch checklists & roadmaps</strong>
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-gray-900 font-bold" />{" "}
                  <strong>Document template library</strong>
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-gray-900 font-bold" />{" "}
                  <strong>HIPAA & audit defense toolkit</strong>
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-gray-900 font-bold" />{" "}
                  <strong>Exclusive partner discounts</strong>
                </li>
                <li className="flex gap-2">
                  <Check className="w-5 h-5 text-gray-900 font-bold" />{" "}
                  <strong>Priority email support</strong>
                </li>
              </ul>
              <button
                onClick={handleUpgradeClick}
                className="block w-full text-center px-6 py-3 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition shadow-lg hover:shadow-xl"
              >
                Join 90-Day Program
              </button>
              <p className="text-xs text-center text-gray-700 mt-3">
                Cancel anytime • 30-day satisfaction guarantee
              </p>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <p className="text-gray-800 font-semibold">
              💡 <strong>ROI Reality Check:</strong> The paid membership costs
              less than 2 billable hours. Most members recoup the investment
              with their first private client.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            Real BCBAs. Real Results.
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Join hundreds of behavior analysts who've made the leap
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#f8d481] rounded-full flex items-center justify-center font-bold text-gray-900">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-2 rounded inline-block">
                  ✓ {testimonial.metric}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              By the Numbers
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  45 days
                </div>
                <div className="text-sm text-gray-600">
                  Avg time to first client
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  $8,400
                </div>
                <div className="text-sm text-gray-600">
                  Avg saved in setup costs
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">92%</div>
                <div className="text-sm text-gray-600">
                  Would recommend to a colleague
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 sm:py-20 border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
            Questions? We've Got Answers.
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-lg"
              >
                <button
                  onClick={() =>
                    setExpandedFaq(expandedFaq === index ? null : index)
                  }
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-4 text-gray-700">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gray-900 text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Your Independent Practice Starts Today
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Every week you delay costs you $1,200 in billable hours.
            <br />
            Take the first step right now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/quiz/start"
              className="w-full sm:w-auto px-8 py-4 bg-[#f8d481] text-gray-900 font-bold text-lg rounded-lg hover:bg-[#f5c865] transition shadow-md hover:shadow-lg"
            >
              Start Free — Take the Assessment
            </Link>
            <button
              onClick={handleUpgradeClick}
              className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 font-bold text-lg rounded-lg hover:bg-gray-100 transition shadow-md hover:shadow-lg"
            >
              Upgrade to Paid
            </button>
          </div>
          <p className="text-sm text-gray-400 mt-6">
            No credit card required to start • Cancel paid membership anytime
          </p>
        </div>
      </section>

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
      />
    </div>
  );
}
