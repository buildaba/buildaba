import { Link } from "react-router-dom";
import { ClipboardList, LineChart, Rocket, CheckCircle } from "lucide-react";
import SEO from "../components/SEO";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="bg-white border-b border-gray-200 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How Build ABA Works
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Your complete roadmap from BCBA employment to independent practice
            success in three strategic phases.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="space-y-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center">
                <ClipboardList className="w-10 h-10 text-gray-900" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl font-bold text-gray-900">1</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Discover Your Practice Model
                </h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                Take our 8-question Practice Model Assessment to identify which
                practice structure aligns with your experience, goals, and
                lifestyle. We analyze your responses and recommend your top 3
                practice models with detailed justifications.
              </p>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What You'll Get:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Personalized practice model recommendations based on your
                      unique profile
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Detailed analysis of each recommended model's revenue
                      potential and setup requirements
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Access to your personalized dashboard with curated
                      resources
                    </span>
                  </li>
                </ul>
              </div>
              <Link
                to="/quiz/start"
                className="inline-block mt-6 px-6 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition"
              >
                Start Free Assessment
              </Link>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center">
                <Rocket className="w-10 h-10 text-gray-900" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl font-bold text-gray-900">2</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Launch Your Practice
                </h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                Access your Practice Launch Toolkit with state-specific
                compliance checklists, business formation guidance, and vetted
                service provider recommendations. Get your practice off the
                ground with confidence and BACB compliance.
              </p>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What You'll Get:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      State-specific compliance checklists for business
                      formation and licensure
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Affiliate recommendations for legal, insurance, and
                      financial services
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Professional templates for contracts, intake forms, and
                      client materials
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      AI-powered Practice Assistant for personalized guidance
                      (Premium)
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-4">
                <strong>Free Access:</strong> Practice Launch Toolkit is
                completely free after completing the assessment. Premium
                features unlock advanced resources and ongoing support.
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center">
                <LineChart className="w-10 h-10 text-gray-900" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl font-bold text-gray-900">3</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Scale & Sustain
                </h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                Unlock premium resources to grow your practice, ensure ongoing
                BACB compliance, and avoid costly mistakes. Access advanced
                tools, audit defense materials, and a community of fellow
                independent BCBAs.
              </p>
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What You'll Get:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Complete template library for all practice operations and
                      client services
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Compliance Operating System and Audit Defense Toolkit
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Advanced CEU tracking with automatic BACB requirement
                      monitoring
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Access to exclusive BCBA community and ongoing support
                    </span>
                  </li>
                </ul>
              </div>
              <Link
                to="/pricing"
                className="inline-block mt-6 px-6 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition"
              >
                View Pricing Plans
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white border border-gray-200 rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ready to start your journey?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of BCBAs who are building independent practices with
            confidence, compliance, and support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quiz/start"
              className="inline-block px-8 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition text-lg"
            >
              Start Free Assessment
            </Link>
            <Link
              to="/pricing"
              className="inline-block px-8 py-3 border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-semibold rounded-lg transition text-lg"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
