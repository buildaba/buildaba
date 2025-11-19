import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Search } from "lucide-react";
import { Helmet } from "react-helmet-async";

const faqData = [
  {
    id: "getting-started",
    category: "Getting Started & Practice Models",
    questions: [
      {
        question: "What is Build ABA and who is it for?",
        answer:
          "Build ABA is a business education platform designed specifically for Board Certified Behavior Analysts (BCBAs) who are transitioning from employment to independent practice. We provide comprehensive tools, templates, compliance guidance, and personalized AI assistance to help you build, launch, and scale your own ABA practice with confidence while maintaining BACB ethics alignment.",
      },
      {
        question: "Do I need to be a BCBA to use Build ABA?",
        answer:
          "While Build ABA is designed primarily for BCBAs, BCaBAs and RBTs planning to pursue BCBA certification can also benefit from exploring practice models and understanding the business side of ABA. However, all compliance guidance and practice setup tools are specifically designed for BCBA-level independent practice requirements.",
      },
      {
        question: "What are the 6 practice models you offer?",
        answer:
          "Build ABA provides comprehensive dashboards and guidance for 6 distinct practice models: (1) <strong>Parent Coaching & Consultation</strong> - Low overhead, flexible service delivery; (2) <strong>In-Home ABA Services</strong> - Traditional 1:1 home-based therapy; (3) <strong>Clinic-Based ABA</strong> - Centralized facility with controlled environment; (4) <strong>School & Community-Based Services</strong> - Natural environment teaching in educational settings; (5) <strong>Telehealth ABA</strong> - Virtual service delivery and remote supervision; (6) <strong>Hybrid Practice Model</strong> - Combination of multiple service delivery methods. Each model includes specific setup guidance, financial projections, and compliance requirements.",
      },
      {
        question: "How do I know which practice model is right for me?",
        answer:
          "Start with our free <a href='/quiz/start' class='text-accent hover:underline'>Practice Model Assessment</a>. This 8-question quiz analyzes your experience level, available capital, risk tolerance, lifestyle preferences, and professional goals to recommend your top 3 practice models with personalized justifications. You'll receive a detailed results page with customized recommendations and next steps.",
      },
      {
        question: "What's included in the free Practice Model Assessment?",
        answer:
          "The assessment includes 8 strategic questions covering your BCBA experience, startup budget, insurance preferences, service delivery preferences, caseload size goals, administrative capacity, risk tolerance, and growth timeline. After completion, you receive immediate access to your personalized results page with top 3 recommended practice models, detailed justifications based on your answers, and a customized dashboard to begin planning your practice.",
      },
      {
        question: "Can I pursue multiple practice models at once?",
        answer:
          "Yes! Many successful BCBAs start with one model (often Parent Coaching due to low overhead) and expand into additional models over time. Our Hybrid Practice Model dashboard specifically addresses multi-model operations. Premium members can access all 6 practice model dashboards simultaneously to plan expansion strategies.",
      },
      {
        question: "I'm still employed - is it too early to start planning?",
        answer:
          "Absolutely not! Most successful independent BCBAs spend 6-12 months planning before leaving employment. Build ABA is designed to help you plan while employed, including guidance on BACB ethics requirements for transitioning clients, non-compete clauses, and building your practice foundation before your official launch date.",
      },
      {
        question: "How long does it take to launch an independent practice?",
        answer:
          "Timeline varies by practice model and your situation. Parent Coaching practices can launch in 4-8 weeks with minimal setup. Clinic-based models typically require 6-12 months for facility lease, buildout, and credentialing. Our <a href='/how-it-works' class='text-accent hover:underline'>How It Works</a> page outlines the typical 3-phase journey from assessment to launch to scale.",
      },
    ],
  },
  {
    id: "bacb-ethics",
    category: "BACB Relationship & Ethics",
    questions: [
      {
        question: "Is Build ABA affiliated with or endorsed by the BACB?",
        answer:
          "No. Build ABA is an independent business education platform. We are <strong>not affiliated with, endorsed by, or connected to the BACB</strong> in any way. We provide business guidance that aligns with BACB ethics requirements, but we are a separate commercial entity focused on practice management education.",
      },
      {
        question: "Does using Build ABA comply with BACB ethics requirements?",
        answer:
          "Yes. All our guidance is designed to align with the BACB Professional and Ethical Compliance Code. We specifically address ethics considerations for independent practice, including proper client transition procedures, documentation requirements, avoiding conflicts of interest, maintaining professional boundaries, and ensuring competent service delivery. However, you remain responsible for ensuring your specific practice complies with all BACB requirements. We recommend consulting with a BACB ethics expert for complex situations.",
      },
      {
        question: "Will my BACB certification be affected by using Build ABA?",
        answer:
          "No. Using a business education platform does not affect your BACB certification status in any way. Build ABA is similar to taking a business course, reading a practice management book, or hiring a business consultant. Your certification is based on meeting BACB continuing education, supervision, and ethics requirements - not on what business resources you use.",
      },
      {
        question: "Do you report to the BACB?",
        answer:
          "No. Build ABA has no reporting relationship with the BACB. We do not share user data, practice details, or any information with the BACB. Your use of our platform is completely private and confidential.",
      },
      {
        question:
          "How do you stay aligned with BACB Professional and Ethical Compliance Code?",
        answer:
          "Our team regularly reviews BACB ethics code updates and incorporates compliance guidance into our templates, checklists, and AI Assistant training. All state-specific compliance guidance includes BACB ethics considerations. However, BACB ethics requirements can change, and individual situations vary. We recommend reviewing the current <a href='https://www.bacb.com/ethics-information/ethics-codes/' target='_blank' rel='noopener noreferrer' class='text-accent hover:underline'>BACB Ethics Code</a> and consulting with an ethics expert for your specific practice decisions.",
      },
    ],
  },
  {
    id: "pricing",
    category: "Pricing & Plans",
    questions: [
      {
        question: "What's included in the free plan?",
        answer:
          "The free plan includes: (1) Complete Practice Model Assessment with personalized recommendations; (2) Access to one practice model dashboard (Parent Coaching); (3) Full Practice Launch Toolkit with state-specific compliance checklists across 5 categories; (4) Basic CEU tracking for BACB recertification; (5) Preview of premium features and AI Assistant locked state. Free users get immediate value without a credit card.",
      },
      {
        question: "What's the difference between Free and Premium?",
        answer:
          "Premium adds: (1) Access to all 6 practice model dashboards; (2) Complete Template Library (60+ customizable business documents); (3) Practice Launch AI Assistant with unlimited personalized guidance; (4) Compliance Operating System and Audit Defense Toolkit; (5) Advanced CEU tracking with automatic reminders and analytics; (6) Priority support and early access to new features. See our <a href='/pricing' class='text-accent hover:underline'>Pricing page</a> for detailed comparison.",
      },
      {
        question: "Do you offer monthly billing or only annual?",
        answer:
          "Currently, we offer annual billing only during our early access period. This allows us to provide the best value while we continue building and improving the platform. We plan to introduce monthly billing options in the future as we scale.",
      },
      {
        question: "Can I try Premium before committing?",
        answer:
          "Yes! We periodically offer 7-day Premium trial promotions. Join our waitlist by contacting us through the chat widget, and we'll notify you when the next trial is available. You can also start with our free plan to explore the Practice Launch Toolkit and one practice model dashboard before upgrading.",
      },
      {
        question: "What happens if I cancel my Premium subscription?",
        answer:
          "You can cancel anytime. Your Premium access will continue until the end of your current billing period. After cancellation, you'll retain access to the free plan features (Practice Model Assessment, Parent Coaching dashboard, Practice Launch Toolkit, and basic CEU tracking). Any data you've entered will be preserved.",
      },
      {
        question: "Do you offer refunds?",
        answer:
          "Yes. We offer full refunds within the first 14 days if you're not finding value in the Premium plan. Simply contact our support team through the chat widget with your refund request, and we'll process it within 48 hours, no questions asked.",
      },
      {
        question: "Do you offer discounts for new BCBAs or students?",
        answer:
          "We don't currently offer student or new BCBA discounts, but it's on our roadmap for the future. We occasionally run promotional pricing and trial offers. Join our email list or follow us for announcements about special offers.",
      },
    ],
  },
  {
    id: "compliance",
    category: "Compliance & Legal Setup",
    questions: [
      {
        question: "Do you provide state-specific compliance guidance?",
        answer:
          "Yes! The Practice Launch Toolkit includes state-specific compliance checklists covering business registration, professional licensing, insurance requirements, and regulatory considerations for all 50 states. When you set your state location in your profile, all recommendations are automatically customized to your state's requirements.",
      },
      {
        question: "What's included in the Practice Launch Toolkit?",
        answer:
          "The toolkit includes 5 essential setup categories: (1) <strong>Business Formation</strong> - LLC vs. sole proprietorship, EIN registration, business bank accounts; (2) <strong>Professional Requirements</strong> - BCBA license verification, liability insurance, HIPAA compliance; (3) <strong>Insurance & Credentialing</strong> - Commercial insurance, malpractice coverage, payor credentialing; (4) <strong>Operational Setup</strong> - Practice management software, scheduling systems, billing tools; (5) <strong>Legal & Compliance</strong> - Contracts, consent forms, data security, BACB ethics alignment. Each category includes state-specific checklists and affiliate tool recommendations.",
      },
      {
        question:
          "Does Build ABA help with LLC formation and business registration?",
        answer:
          "We provide comprehensive guidance and checklists for LLC formation and business registration, but we don't file the paperwork for you. The Practice Launch Toolkit includes step-by-step instructions, state-specific requirements, and affiliate recommendations for services like LegalZoom, ZenBusiness, and state-specific filing resources. Premium members can use the AI Assistant for personalized questions about their specific situation.",
      },
      {
        question: "Do you provide malpractice insurance recommendations?",
        answer:
          "Yes. The Practice Launch Toolkit includes affiliate recommendations for ABA-specific malpractice insurance providers, including coverage amount guidelines based on your practice model, state requirements, and typical premium ranges. We also cover the difference between occurrence-based and claims-made policies and when each is appropriate.",
      },
      {
        question: "What about HIPAA compliance and client data protection?",
        answer:
          "The toolkit includes a comprehensive HIPAA compliance checklist covering Business Associate Agreements (BAAs), required security measures, breach notification procedures, and documentation requirements. We also recommend HIPAA-compliant practice management software and data storage solutions with proper encryption and access controls.",
      },
      {
        question: "Do you help with insurance credentialing?",
        answer:
          "We provide guidance on the insurance credentialing process, typical timelines (90-180 days), required documentation, and which insurance panels are most accessible for new ABA practices. Premium members have access to detailed credentialing checklists and can ask the AI Assistant specific questions about credentialing for their state and practice model.",
      },
    ],
  },
  {
    id: "ceu-tracking",
    category: "CEU Tracking & Recertification",
    questions: [
      {
        question: "Does Build ABA track my BACB CEUs?",
        answer:
          "Yes! Build ABA includes a CEU Tracker specifically designed for BACB recertification requirements. You can log continuing education activities, track progress toward your 32-hour requirement, monitor ethics and supervision hours, and ensure you meet all BACB recertification deadlines.",
      },
      {
        question:
          "What's the difference between Free and Premium CEU tracking?",
        answer:
          "Free CEU tracking includes manual entry of CEU activities, basic progress tracking toward 32 hours, and simple category breakdown. Premium adds: automatic deadline reminders, analytics showing completion pace, bulk import from common CEU providers, certificate storage, detailed reporting by BACB content area, and integration with the AI Assistant to recommend relevant CEU opportunities based on your practice model.",
      },
      {
        question: "Can I import my existing CEU records?",
        answer:
          "Premium members can bulk import CEU records via CSV upload or manual entry for past activities. Free users can manually enter individual CEU activities. We recommend maintaining your official CEU certificates as the BACB may request documentation during recertification audits.",
      },
      {
        question: "Do you offer CEU courses or just tracking?",
        answer:
          "Currently, Build ABA focuses on CEU tracking and management, not CEU course delivery. However, we do provide recommendations for high-quality BACB-approved CEU providers relevant to independent practice topics like business management, ethics, and supervision. This is part of our affiliate program to connect you with trusted education resources.",
      },
      {
        question: "Will you remind me when my recertification is due?",
        answer:
          "Yes! Premium members receive automatic email reminders at 6 months, 3 months, and 1 month before their BACB recertification deadline. The dashboard also displays a visual countdown and progress indicator to help you stay on track with your 32-hour requirement across the 2-year certification cycle.",
      },
    ],
  },
  {
    id: "templates",
    category: "Templates & Tools",
    questions: [
      {
        question: "What types of templates do you offer?",
        answer:
          "Our Template Library includes 60+ customizable business documents across 6 categories: (1) Client intake forms and consent documents; (2) Assessment and treatment planning templates; (3) Business contracts and service agreements; (4) Financial planning and pricing calculators; (5) HR documents for hiring BCaBAs and RBTs; (6) Marketing materials and service descriptions. All templates are designed specifically for ABA practices and include BACB ethics considerations.",
      },
      {
        question: "Are templates customizable for my state and practice model?",
        answer:
          "Yes! All templates include placeholders for your practice name, state location, and practice model details. Many templates have practice model-specific versions (e.g., telehealth consent forms, in-home service agreements, clinic policies). Premium members can download templates in editable formats (Word, Excel, Google Docs) to customize for their specific needs.",
      },
      {
        question: "Do I need Premium to access templates?",
        answer:
          "Yes. The complete Template Library with 60+ documents is a Premium feature. Free users can preview template categories and see sample excerpts to understand what's included. This helps you evaluate whether Premium provides the resources you need before upgrading. See our <a href='/pricing' class='text-accent hover:underline'>Pricing page</a> for details.",
      },
      {
        question: "Are templates HIPAA-compliant?",
        answer:
          "All templates include HIPAA compliance language where applicable (consent forms, data handling procedures, breach notification protocols). However, HIPAA compliance also depends on how you implement and store these documents. We recommend consulting with a healthcare compliance attorney to ensure your complete practice workflow meets HIPAA requirements for your state and practice model.",
      },
      {
        question: "Can I use templates for client-facing documents?",
        answer:
          "Yes! Templates are designed for real-world use in your practice, including client-facing documents like intake forms, consent agreements, treatment plan summaries, and service descriptions. However, you should review all documents with a licensed attorney in your state before using them with clients, as legal requirements vary by state and individual practice circumstances.",
      },
    ],
  },
  {
    id: "ai-assistant",
    category: "AI Assistant & Premium Features",
    questions: [
      {
        question: "What is the Practice Launch AI Assistant?",
        answer:
          "The Practice Launch AI Assistant is a premium feature that provides personalized, real-time guidance for building your ABA practice. Powered by OpenAI GPT-4o mini, it answers questions about compliance, business strategy, pricing, marketing, hiring, and operational challenges specific to your practice model, state location, and current setup progress.",
      },
      {
        question: "How is the AI personalized to my practice?",
        answer:
          "The AI Assistant is contextualized with your Practice Model Assessment results, selected practice model, state location, and Practice Launch Toolkit completion progress. When you ask questions, the AI considers your specific situation to provide relevant, actionable guidance. For example, insurance credentialing advice differs significantly between California and Texas, and between in-home vs. telehealth models.",
      },
      {
        question: "Is my data private when using the AI Assistant?",
        answer:
          "Yes. All AI chat conversations are stored securely in your private account and protected by Row-Level Security policies. Your chat history is only visible to you and is never shared with other users or used to train public AI models. Our AI Assistant is implemented as a Supabase Edge Function to ensure your OpenAI API interactions are secure and private.",
      },
      {
        question: "What questions can the AI Assistant answer?",
        answer:
          "The AI can help with: practice model selection and comparison, state-specific compliance requirements, pricing and financial projections, insurance credentialing guidance, hiring and supervision questions, marketing and client acquisition strategies, BACB ethics considerations, operational workflow optimization, and technology tool recommendations. Free users see popular example questions in the locked state to preview the AI's capabilities.",
      },
      {
        question: "Do I need Premium to access the AI Assistant?",
        answer:
          "Yes. The AI Assistant with unlimited personalized guidance is a Premium-only feature. Free users see a locked preview state with popular example questions and an upgrade CTA. This creates a natural conversion flow: use the free Practice Launch Toolkit, encounter specific questions, see the AI could help, then upgrade for unlimited AI guidance. <a href='/pricing' class='text-accent hover:underline'>See Premium pricing</a>.",
      },
    ],
  },
  {
    id: "account",
    category: "Account & Technical",
    questions: [
      {
        question: "How do I create an account?",
        answer:
          "The easiest way to get started is to take our free <a href='/quiz/start' class='text-accent hover:underline'>Practice Model Assessment</a>. After completing the 8-question quiz, you'll be prompted to create an account with email/password or Google sign-in. Your quiz results are automatically saved to your new account, and you'll be redirected to your personalized results page and dashboard.",
      },
      {
        question: "Can I change my practice model after signing up?",
        answer:
          "Yes! You can update your primary practice model anytime in your profile settings. Your dashboard will automatically update to reflect your new practice model selection. Premium members can access all 6 practice model dashboards simultaneously, making it easy to explore multiple models or plan a transition.",
      },
      {
        question: "How do I update my profile or state location?",
        answer:
          "Navigate to your Dashboard and click the 'Edit Profile' button on the sidebar profile card. You can update your name, avatar, state location, practice model, and other profile details. Changing your state location will automatically update all state-specific compliance guidance in the Practice Launch Toolkit.",
      },
      {
        question: "Is my data secure?",
        answer:
          "Yes. Build ABA uses Supabase for authentication and database management with enterprise-grade security. All data is encrypted in transit (HTTPS) and at rest. We implement Row-Level Security (RLS) policies to ensure you can only access your own data. We never sell user data to third parties. See our <a href='/privacy-policy' class='text-accent hover:underline'>Privacy Policy</a> for complete details.",
      },
      {
        question: "How do I delete my account?",
        answer:
          "To delete your account and all associated data, contact our support team through the chat widget with 'DELETE MY ACCOUNT' in the subject line. We'll permanently erase all your data within 48 hours and send you a confirmation email. This action cannot be undone.",
      },
    ],
  },
];

export default function FrequentlyAskedQuestionsPage() {
  const [activeCategory, setActiveCategory] = useState("getting-started");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedQuestions, setExpandedQuestions] = useState({});

  const toggleQuestion = (categoryId, questionIndex) => {
    const key = `${categoryId}-${questionIndex}`;
    setExpandedQuestions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const filteredFaqData = searchQuery
    ? faqData
        .map((category) => ({
          ...category,
          questions: category.questions.filter(
            (q) =>
              q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
              q.answer.toLowerCase().includes(searchQuery.toLowerCase()),
          ),
        }))
        .filter((category) => category.questions.length > 0)
    : faqData;

  useEffect(() => {
    const handleScroll = () => {
      const sections = faqData.map((cat) => cat.id);
      const scrollPosition = window.scrollY + 150;

      for (const sectionId of sections.reverse()) {
        const element = document.getElementById(sectionId);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveCategory(sectionId);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCategory = (categoryId) => {
    const element = document.getElementById(categoryId);
    if (element) {
      const offset = 100;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: "smooth" });
    }
  };

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.flatMap((category) =>
      category.questions.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: q.answer.replace(/<[^>]*>/g, ""),
        },
      })),
    ),
  };

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions - Build ABA</title>
        <meta
          name="description"
          content="Get answers to common questions about Build ABA - practice models, pricing, BACB compliance, CEU tracking, templates, AI Assistant, and more for BCBAs starting independent practices."
        />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl">
              Get answers to common questions about Build ABA, practice models,
              pricing, compliance, and more. Can't find what you're looking for?
              Chat with us using the support widget.
            </p>

            <div className="mt-6 relative max-w-xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search frequently asked questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <div className="lg:sticky lg:top-24">
                <nav className="bg-white rounded-lg border border-gray-200 p-4">
                  <h2 className="font-semibold text-sm text-gray-500 uppercase tracking-wide mb-3">
                    Categories
                  </h2>
                  <ul className="space-y-1">
                    {faqData.map((category) => (
                      <li key={category.id}>
                        <button
                          onClick={() => scrollToCategory(category.id)}
                          className={`w-full text-left px-3 py-2 rounded text-sm transition ${
                            activeCategory === category.id
                              ? "bg-accent text-gray-900 font-semibold"
                              : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          {category.category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            <main className="flex-1">
              {filteredFaqData.length === 0 ? (
                <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                  <p className="text-gray-600">
                    No questions found matching "{searchQuery}". Try a different
                    search term or{" "}
                    <button
                      onClick={() => setSearchQuery("")}
                      className="text-accent hover:underline"
                    >
                      clear your search
                    </button>
                    .
                  </p>
                </div>
              ) : (
                <div className="space-y-12">
                  {filteredFaqData.map((category) => (
                    <section key={category.id} id={category.id}>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        {category.category}
                      </h2>
                      <div className="space-y-4">
                        {category.questions.map((q, index) => {
                          const isExpanded =
                            expandedQuestions[`${category.id}-${index}`];
                          return (
                            <div
                              key={index}
                              className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                            >
                              <button
                                onClick={() =>
                                  toggleQuestion(category.id, index)
                                }
                                className="w-full px-6 py-4 flex items-start justify-between text-left hover:bg-gray-50 transition"
                                aria-expanded={isExpanded}
                              >
                                <h3 className="font-semibold text-gray-900 pr-4">
                                  {q.question}
                                </h3>
                                <ChevronDown
                                  className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                                    isExpanded ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                              {isExpanded && (
                                <div className="px-6 pb-4">
                                  <div
                                    className="text-gray-700 leading-relaxed prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{
                                      __html: q.answer,
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              )}

              <div className="mt-12 bg-white rounded-lg border border-gray-200 p-8 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Still have questions?
                </h2>
                <p className="text-gray-600 mb-6">
                  Can't find the answer you're looking for? Our support team is
                  here to help you get the most out of Build ABA.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="#"
                    className="inline-block px-6 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded transition"
                  >
                    Chat with Us
                  </a>
                  <Link
                    to="/quiz/start"
                    className="inline-block px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded transition"
                  >
                    Start Free Assessment
                  </Link>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
