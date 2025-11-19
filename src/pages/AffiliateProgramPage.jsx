import { Link } from "react-router-dom";
import {
  Share2,
  UserPlus,
  DollarSign,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import SEO from "../components/SEO";

export default function AffiliateProgramPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="bg-white border-b border-gray-200 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Earn 30% of recurring revenue
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Refer BCBAs to Build ABA and earn 30% of monthly recurring revenue
            for life.
          </p>
          <p className="text-base text-gray-600 mb-8">
            Help fellow behavior analysts build independent practices while
            earning passive income.
          </p>
          <Link
            to="/sign-up"
            className="inline-block px-8 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition text-lg"
          >
            BECOME AN AFFILIATE
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                <Share2 className="w-8 h-8 text-gray-900" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
              1. Share your link
            </h3>
            <p className="text-gray-600 text-center">
              Share your referral link with BCBAs in your network, supervision
              groups, or professional communities.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                <UserPlus className="w-8 h-8 text-gray-900" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
              2. Somebody signs up
            </h3>
            <p className="text-gray-600 text-center">
              When a BCBA signs up for Build ABA using your link, they will be
              attributed to your account automatically.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-gray-900" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
              3. Earn 30% commission
            </h3>
            <p className="text-gray-600 text-center">
              You'll earn 30% of their monthly subscription fee for life.
              Recurring revenue with zero overhead.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-md transition">
            <div className="flex items-start mb-4">
              <TrendingUp className="w-8 h-8 text-accent mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Turn your expertise into passive income
                </h3>
                <p className="text-gray-600 mb-4">
                  As a BCBA supervisor, consultant, or educator, you already
                  guide behavior analysts through their career journey. Now you
                  can earn recurring commissions by recommending the platform
                  that helps them succeed in independent practice.
                </p>
                <p className="text-gray-600">
                  Perfect for supervision groups, CEU providers, practice
                  consultants, and BCBA influencers who want to monetize their
                  network while providing genuine value.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-md transition">
            <div className="flex items-start mb-4">
              <BookOpen className="w-8 h-8 text-accent mr-3 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Get free training on how to promote it
                </h3>
                <p className="text-gray-600 mb-4">
                  Don't know where to begin? We provide you with proven
                  promotional strategies, ready-to-use content, and marketing
                  resources specifically designed for the ABA community.
                </p>
                <p className="text-gray-600">
                  Learn the best practices for sharing Build ABA in
                  BACB-compliant ways that resonate with your audience and drive
                  signups.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white border border-gray-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to start earning?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join our affiliate program and help BCBAs transition to independent
            practice while building your own recurring revenue stream.
          </p>
          <Link
            to="/sign-up"
            className="inline-block px-8 py-3 bg-accent hover:bg-accent-dark text-gray-900 font-semibold rounded-lg transition text-lg"
          >
            BECOME AN AFFILIATE
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            Questions?{" "}
            <a href="#" className="text-accent hover:underline">
              Chat with us
            </a>{" "}
            or email affiliate@buildaba.com
          </p>
        </div>
      </div>
    </div>
  );
}
