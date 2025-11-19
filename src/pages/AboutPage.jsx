import SEO from "../components/SEO";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <SEO />
      <div className="max-w-4xl mx-auto px-6 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            About Build ABA
          </h1>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Build ABA exists to empower Board Certified Behavior Analysts (BCBAs) to transition from traditional employment to independent practice with confidence, competence, and unwavering ethical integrity.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We provide the tools, resources, and guidance that BCBAs need to build sustainable, profitable, and ethically-aligned practices—without the overwhelm, guesswork, or isolation that often comes with going independent.
            </p>
          </section>

          <section className="mb-8 bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              The Founder's Commitment: You're Not Alone in This
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              I built Build ABA because I saw too many talented BCBAs stuck in traditional employment—not because they lacked clinical skills, but because they lacked the business infrastructure, compliance knowledge, and peer support to make the leap to independence.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              This isn't a typical course where you sign up and get handed off to someone else. I'm personally committed to showing up every day, answering questions in the community, running live Q&A sessions, and helping you stay accountable throughout your 90-day launch journey.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              My goal is to prove through daily action what consistent, revenue-generating work looks like for BCBAs building practices—and to create a community where launching your practice is the expectation, not the exception.
            </p>
            <div className="bg-white border border-green-200 rounded-lg p-5 mt-5">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-green-600">✓</span>
                The 90-Day Client Guarantee
              </h3>
              <p className="text-gray-700 mb-3">
                If you complete the 90-day program, follow the daily action steps, participate in the community, and don't land your first (or next) client by day 90, I will personally refund your entire membership fee.
              </p>
              <p className="text-sm text-gray-600 italic">
                This guarantee reflects my confidence in the program structure and my commitment to your success. I'm not here to collect membership fees and disappear—I'm here to help you build a practice that changes your life.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Why We Built This
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Too many talented BCBAs remain stuck in traditional employment settings—not because they lack the skills to run their own practices, but because they lack the business infrastructure, compliance knowledge, and strategic guidance to make the transition.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              The result? Brilliant clinicians stay trapped in roles that don't fully utilize their expertise, while the families who need specialized services never get access to the innovative practice models that only independent BCBAs can provide.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Build ABA solves this by providing a clear path from assessment to launch to growth—helping BCBAs identify their ideal practice model, navigate compliance requirements, and access the templates and tools they need to succeed.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              What Makes Us Different
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">✓</span>
                <span><strong>Practice Model Assessment:</strong> We help you identify the right practice structure for your skills, goals, and lifestyle—not just the most common model.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">✓</span>
                <span><strong>BACB Ethics Alignment:</strong> Every resource, template, and piece of guidance is designed with BACB ethical standards at the forefront.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">✓</span>
                <span><strong>Actionable Resources:</strong> No fluff, no generic business advice. Just practical tools built specifically for BCBAs launching independent practices.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">✓</span>
                <span><strong>State-Specific Compliance:</strong> Navigate the complex landscape of licensure, insurance, and regulatory requirements with confidence.</span>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              BACB Independence Statement
            </h2>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="text-gray-900 font-semibold mb-2">
                Important Notice
              </p>
              <p className="text-gray-700 leading-relaxed">
                Build ABA is an independent educational platform and is <strong>NOT affiliated with, endorsed by, or officially connected to the Behavior Analyst Certification Board (BACB)</strong>. We provide resources and guidance to help BCBAs navigate independent practice while maintaining ethical standards aligned with BACB requirements. All references to the BACB, BCBA, BCaBA, and related certifications are used solely to describe our target audience and the professional context in which we operate.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Our Commitment to You
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We are committed to supporting BCBAs with the highest standards of integrity, transparency, and professional excellence. Our platform evolves based on your feedback, regulatory changes, and emerging best practices in the field of applied behavior analysis.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Whether you're exploring the possibility of independent practice, actively building your business, or scaling an established practice, Build ABA is here to provide the resources, community, and support you need to succeed.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-gray-700 mb-4">
              Have questions about Build ABA or want to learn more about how we can support your practice journey?
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-block px-6 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition text-center"
              >
                Chat with Us
              </a>
              <a
                href="mailto:hello@buildaba.com"
                className="inline-block px-6 py-3 border border-gray-300 hover:border-gray-400 text-gray-900 font-semibold rounded-lg transition text-center"
              >
                Email Us
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
