import { useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import SEO from "../components/SEO";

const faqCategories = [
  {
    id: "getting-started",
    title: "Getting Started",
    questions: [
      {
        q: "What is Build ABA?",
        a: "Build ABA is a comprehensive platform designed to help Board Certified Behavior Analysts (BCBAs) transition from traditional employment to independent practice. We provide personalized guidance, compliance resources, professional templates, and ongoing support tailored to your specific practice model and state requirements.",
      },
      {
        q: "How does the Practice Model Assessment work?",
        a: "Our 8-question assessment analyzes your experience, goals, risk tolerance, and preferences to recommend the top 3 practice models that align with your unique profile. Each recommendation includes detailed justifications, revenue potential analysis, and startup requirements. The assessment takes about 5 minutes and is completely free.",
      },
      {
        q: "Do I need to be a BCBA to use Build ABA?",
        a: "Build ABA is designed primarily for BCBAs and BCaBAs who are considering or actively pursuing independent practice. While some resources may be helpful to those pursuing certification, the platform is optimized for certified behavior analysts ready to launch their own practices.",
      },
    ],
  },
  {
    id: "pricing-billing",
    title: "Pricing & Billing",
    questions: [
      {
        q: "What's included in the free plan?",
        a: "The free plan includes: access to the Practice Model Assessment, personalized practice recommendations, the complete Practice Launch Toolkit with state-specific compliance checklists, and one premium practice model dashboard. You can get significant value without ever upgrading.",
      },
      {
        q: "What does the premium plan include?",
        a: "Premium unlocks: access to all 6 practice model dashboards, the complete template library (200+ professional templates), Compliance Operating System, Audit Defense Toolkit, advanced CEU tracking, AI Practice Assistant, and exclusive community access. See our pricing page for full details.",
      },
      {
        q: "Can I cancel anytime?",
        a: "Yes, you can cancel your premium subscription at any time. Cancellations take effect at the end of your current billing period. You'll retain access to your free tier benefits including the Practice Launch Toolkit.",
      },
    ],
  },
  {
    id: "practice-setup",
    title: "Practice Setup & Compliance",
    questions: [
      {
        q: "Is Build ABA affiliated with the BACB?",
        a: "No, Build ABA is an independent educational platform and is NOT affiliated with, endorsed by, or officially connected to the Behavior Analyst Certification Board (BACB). All our resources are designed to align with BACB ethical standards, but we are a separate entity providing business development resources.",
      },
      {
        q: "How do I know if my practice will be BACB compliant?",
        a: "Build ABA provides resources aligned with BACB ethics guidelines, including compliance checklists and template language designed to support ethical practice. However, you are ultimately responsible for ensuring your practice complies with all BACB requirements and applicable laws. We recommend consulting with legal and regulatory professionals for your specific situation.",
      },
      {
        q: "Do you provide state-specific guidance?",
        a: "Yes! Our Practice Launch Toolkit includes state-specific compliance checklists covering business formation, licensure requirements, insurance mandates, and regulatory considerations. Each state has unique requirements, and we help you navigate them systematically.",
      },
      {
        q: "Can Build ABA help me with legal or accounting questions?",
        a: "Build ABA provides educational resources and general business guidance, but we do NOT provide legal, accounting, or regulatory advice. We strongly recommend consulting with qualified attorneys, CPAs, and other professionals for advice specific to your situation.",
      },
    ],
  },
  {
    id: "ceu-tracking",
    title: "CEU Tracking",
    questions: [
      {
        q: "How does the CEU Tracker work?",
        a: "Our CEU Tracker helps you monitor your continuing education requirements for BACB recertification. You can log CEUs across all required categories, track your progress toward certification deadlines, and receive reminders before requirements are due. Premium users get advanced features like automatic categorization and compliance alerts.",
      },
      {
        q: "Does Build ABA offer CEU courses?",
        a: "Build ABA does not currently offer CEU courses. Our platform focuses on practice development and business resources. The CEU Tracker is a tool to help you organize and monitor CEUs you earn from approved providers.",
      },
    ],
  },
  {
    id: "templates-tools",
    title: "Templates & Tools",
    questions: [
      {
        q: "What templates are included?",
        a: "Our template library includes 200+ professional documents covering: client service agreements, intake forms, assessment reports, treatment plans, supervision contracts, informed consent documents, staff policies, marketing materials, and more. All templates are designed with BACB ethics compliance in mind.",
      },
      {
        q: "Can I customize the templates?",
        a: "Yes! All templates are provided in editable formats (Google Docs, Microsoft Word, etc.) so you can customize them for your specific practice needs. We provide guidance on customization best practices while maintaining ethical compliance.",
      },
      {
        q: "Are the templates legally reviewed?",
        a: "Our templates are designed to align with best practices and BACB ethics, but they are NOT legal documents and have not been reviewed by attorneys. You should always have contracts and legal documents reviewed by a qualified attorney in your state before using them in your practice.",
      },
    ],
  },
  {
    id: "technical-support",
    title: "Technical Support",
    questions: [
      {
        q: "How do I reset my password?",
        a: "Click 'Login' and then 'Forgot Password' to receive a password reset link via email. If you don't receive the email within a few minutes, check your spam folder or contact support.",
      },
      {
        q: "What browsers are supported?",
        a: "Build ABA works best on the latest versions of Chrome, Firefox, Safari, and Edge. For the best experience, we recommend keeping your browser up to date.",
      },
      {
        q: "How do I contact support?",
        a: "You can reach our support team by clicking the chat icon in the bottom right corner of any page, or by emailing support@buildaba.com. We typically respond within 24 hours on business days.",
      },
    ],
  },
];

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-left hover:text-accent transition"
      >
        <span className="font-medium text-gray-900 pr-8">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="pb-4 text-gray-700 leading-relaxed">{answer}</div>
      )}
    </div>
  );
}

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (item) =>
          searchQuery === "" ||
          item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.a.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="bg-white border-b border-gray-200 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Help Center
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Find answers to common questions about building your independent
            BCBA practice.
          </p>

          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-6 lg:px-8 py-12 md:py-16">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">
              No results found for "{searchQuery}"
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="text-accent hover:underline"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredCategories.map((category) => (
              <div key={category.id}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {category.title}
                </h2>
                <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
                  {category.questions.map((item, index) => (
                    <FAQItem key={index} question={item.q} answer={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 bg-white border border-gray-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h2>
          <p className="text-gray-600 mb-6">
            Our support team is here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-block px-6 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition"
            >
              Chat with Us
            </a>
            <a
              href="mailto:support@buildaba.com"
              className="inline-block px-6 py-3 border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold rounded-lg transition"
            >
              Email Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
