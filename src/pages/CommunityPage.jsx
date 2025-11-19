import { Users, MessageCircle, BookOpen, Heart } from "lucide-react";
import SEO from "../components/SEO";

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <div className="bg-white border-b border-gray-200 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Users className="w-8 h-8 text-blue-600" />
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Join Our Free BCBA Community
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with 630+ independent BCBAs who support each other, share
            insights, and navigate the challenges of our field together.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <MessageCircle className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Peer Support Network
            </h3>
            <p className="text-gray-600">
              Get advice from experienced BCBAs on clinical challenges, ethical
              dilemmas, and professional development.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <BookOpen className="w-8 h-8 text-green-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Knowledge Sharing
            </h3>
            <p className="text-gray-600">
              Access discussions on latest research, intervention strategies,
              and best practices in ABA.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <Heart className="w-8 h-8 text-red-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Work-Life Balance
            </h3>
            <p className="text-gray-600">
              Share strategies for managing caseloads, preventing burnout, and
              maintaining passion for the field.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <Users className="w-8 h-8 text-purple-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Professional Networking
            </h3>
            <p className="text-gray-600">
              Build relationships with BCBAs across different practice settings
              and specializations.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Join?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our community is hosted on Skool, where you'll find dedicated
            forums, weekly discussions, and a supportive network of fellow
            BCBAs.
          </p>
          <a
            href="https://www.skool.com/buildaba"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#f8d481] text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#f5c961] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200"
          >
            Join Free Community on Skool →
          </a>
          <p className="text-sm text-gray-500 mt-4">
            No business tools or practice launch resources included. Just pure
            peer support.
          </p>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Changed your mind about starting a practice?
          </p>
          <a
            href="/quiz/start"
            className="text-accent hover:underline font-medium"
          >
            Take the Practice Model Assessment →
          </a>
        </div>
      </div>
    </div>
  );
}
