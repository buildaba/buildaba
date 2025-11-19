import { Link } from "react-router-dom";
import { Users, MessageCircle, Calendar, Video, CheckCircle2, TrendingUp } from "lucide-react";
import SEO from "../components/SEO";

export default function CommunityPage() {
  // Sample upcoming events (you'll connect this to real data later)
  const upcomingEvents = [
    { day: "Monday", time: "7:00 PM ET", title: "Peer Implementation Call", type: "Weekly" },
    { day: "Wednesday", time: "12:00 PM ET", title: "Practice Launch Q&A", type: "Weekly" },
    { day: "Thursday", time: "8:00 PM ET", title: "Founder Office Hours", type: "Bi-weekly" },
  ];

  const activeTopics = [
    "First client contract review needed",
    "LLC vs PLLC - which did you choose?",
    "Insurance credentialing timeline experiences",
    "Handling first ethics consultation as independent BCBA",
    "Best liability insurance providers for BCBAs",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full mb-4">
              <Users className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-800">Active Community</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              You're Not Building Alone
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Join a peer cohort of BCBAs launching their practices this quarter. Daily accountability, weekly implementation calls, and ongoing support from people who get it.
            </p>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Live</div>
              <div className="text-sm text-gray-600">Current Cohort</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">3x</div>
              <div className="text-sm text-gray-600">Weekly Events</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">90</div>
              <div className="text-sm text-gray-600">Days to Launch</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* What You Get Section */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            How the Community Supports Your Launch
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <Video className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Weekly Peer Implementation Calls
              </h3>
              <p className="text-gray-600 mb-3">
                Share what you're working on this week, get unstuck on specific challenges, and learn from others ahead of you in the program.
              </p>
              <p className="text-sm text-gray-500">
                Every Monday, 7:00 PM ET
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <MessageCircle className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Daily Accountability Check-ins
              </h3>
              <p className="text-gray-600 mb-3">
                Post your daily progress, celebrate wins with peers, and stay on track with the 90-day program structure.
              </p>
              <p className="text-sm text-gray-500">
                Community forum available 24/7
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <Calendar className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Practice Launch Q&A Sessions
              </h3>
              <p className="text-gray-600 mb-3">
                Get your specific questions answered about compliance, contracts, pricing, client acquisition, and more.
              </p>
              <p className="text-sm text-gray-500">
                Every Wednesday, 12:00 PM ET
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <Users className="w-8 h-8 text-orange-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Founder Office Hours
              </h3>
              <p className="text-gray-600 mb-3">
                Direct access to ask questions, get feedback on your approach, and receive personalized guidance on your practice launch.
              </p>
              <p className="text-sm text-gray-500">
                Bi-weekly Thursday, 8:00 PM ET
              </p>
            </div>
          </div>
        </div>

        {/* This Week's Events */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            This Week's Live Events
          </h2>
          
          <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-200">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[80px]">
                    <div className="text-sm font-medium text-gray-900">{event.day}</div>
                    <div className="text-xs text-gray-500">{event.time}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{event.title}</div>
                    <div className="text-sm text-gray-500">{event.type}</div>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full">
                  Open to All
                </span>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-600 mt-4 text-center">
            Calendar links and Zoom details provided after joining the program
          </p>
        </div>

        {/* Active Discussions */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            What Members Are Discussing This Week
          </h2>
          
          <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-200">
            {activeTopics.map((topic, index) => (
              <div key={index} className="p-4 flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-gray-400 mt-0.5" />
                <span className="text-gray-700">{topic}</span>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-600 mt-4 text-center">
            Join the community to participate in these conversations
          </p>
        </div>

        {/* Why Community Matters */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Community Is Critical for BCBAs
          </h2>
          <p className="text-gray-700 mb-4">
            Most BCBAs are surrounded by agency employees who've never launched a practice. When everyone around you believes independent practice is "too risky" or "impossible," it becomes your reality too.
          </p>
          <p className="text-gray-700 mb-6">
            The community solves this by surrounding you with BCBAs who are doing exactly what you want to do — proving every day that it's not only possible, but achievable with the right support and structure.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">See other BCBAs land their first clients in real-time</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">Get accountability to complete daily program actions</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">Learn from BCBAs who solved the same problems you face</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">Build confidence through peer support and validation</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Join the Community?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            The community is included with all Build ABA memberships. Start with the free Practice Model Assessment, then join the current cohort launching practices this quarter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quiz/start"
              className="inline-block bg-[#f8d481] text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#f5c961] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200"
            >
              Start Free Assessment
            </Link>
            <Link
              to="/pricing"
              className="inline-block border-2 border-gray-300 hover:border-gray-400 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all"
            >
              View Membership Options
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
