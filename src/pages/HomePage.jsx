import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { tracks } from "../data/tracks";
import { templatesManifest } from "../data/templates/manifest";
import { TOOLKIT_CATEGORIES } from "../data/practiceToolkitData";
import { CheckCircle2, Clock, Zap, Lock, ChevronRight } from "lucide-react";
import ExitIntentPopup from "../components/ExitIntentPopup";
import SignupModal from "../components/SignupModal";
import SEO from "../components/SEO";
import heroImage from "@assets/images/hero-roadmap.png";

export default function HomePage() {
  const navigate = useNavigate();
  const { user, userTier } = useAuth();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [signupContext, setSignupContext] = useState("");

  const featuredTemplates = templatesManifest.slice(0, 6);

  const handleModelCardClick = (trackSlug) => {
    if (!user) {
      localStorage.setItem("signup_intent", `track-${trackSlug}`);
      setSignupContext("models");
      setShowSignupModal(true);
      return;
    }

    if (trackSlug === "parent-coaching") {
      navigate(`/track/${trackSlug}`);
    } else {
      if (userTier === "premium") {
        navigate(`/track/${trackSlug}`);
      } else {
        navigate("/pricing");
      }
    }
  };

  const handleToolkitClick = () => {
    if (!user) {
      localStorage.setItem("signup_intent", "toolkit");
      setSignupContext("toolkit");
      setShowSignupModal(true);
      return;
    }
    
    navigate("/toolkit");
  };

  const handleAIAssistantClick = () => {
    if (!user) {
      localStorage.setItem("signup_intent", "toolkit");
      setSignupContext("toolkit");
      setShowSignupModal(true);
      return;
    }

    if (userTier === "premium") {
      navigate("/toolkit");
    } else {
      navigate("/pricing");
    }
  };

  const handleTemplateClick = () => {
    if (!user) {
      localStorage.setItem("signup_intent", "templates");
      setSignupContext("templates");
      setShowSignupModal(true);
      return;
    }

    navigate("/templates");
  };

  const handleComplianceSystemClick = () => {
    if (!user) {
      localStorage.setItem("signup_intent", "compliance-system");
      setSignupContext("compliance");
      setShowSignupModal(true);
      return;
    }

    if (userTier === "premium") {
      navigate("/compliance-system");
    } else {
      navigate("/pricing");
    }
  };

  const handleAuditDefenseClick = () => {
    if (!user) {
      localStorage.setItem("signup_intent", "audit-defense");
      setSignupContext("audit");
      setShowSignupModal(true);
      return;
    }

    if (userTier === "premium") {
      navigate("/audit-defense");
    } else {
      navigate("/pricing");
    }
  };

  const handleCEUTrackerClick = () => {
    if (!user) {
      localStorage.setItem("signup_intent", "ceu-tracker");
      setSignupContext("ceu");
      setShowSignupModal(true);
      return;
    }

    navigate("/ceu-tracker");
  };

  const getModelCardButtonText = (trackSlug) => {
    if (!user) {
      return trackSlug === "parent-coaching" ? "Sign Up (Free Preview)" : "Sign Up to View";
    }
    
    if (trackSlug === "parent-coaching") {
      return userTier === "free" ? "Access Free Dashboard" : "View Dashboard";
    }

    if (userTier === "premium") {
      return "View Dashboard";
    }
    
    return "Join 90-Day Program";
  };

  const getToolkitButtonText = () => {
    if (!user) return "Sign Up (Free Access)";
    return "View Toolkit";
  };

  const getAIButtonText = () => {
    if (!user) return "Sign Up to View";
    if (userTier === "premium") return "Launch AI Assistant";
    return "Join 90-Day Program";
  };

  const getTemplateButtonText = () => {
    if (!user) return "Sign Up to View";
    if (userTier === "premium") return "Browse Templates";
    return "View Templates";
  };

  const getPremiumFeatureButtonText = (featureName) => {
    if (!user) return "Sign Up to View";
    if (userTier === "premium") {
      if (featureName === "compliance") return "Open Compliance System";
      if (featureName === "audit") return "Open Audit Toolkit";
      if (featureName === "ceu") return "Open CEU Tracker";
    }
    return "Join 90-Day Program";
  };

  return (
    <div className="min-h-screen">
      <SEO />
      <ExitIntentPopup />

      {/* Hero Section */}
      <section className="bg-white py-12 md:py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              {/* Guarantee Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full mb-4">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm font-semibold text-green-800">90-Day Client Guarantee</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Get Your First Client in 90 Days — Guaranteed
              </h1>

              <p className="text-base md:text-lg text-gray-600 mb-6">
                A day-by-day accountability program that guides you from employed BCBA to independent practice owner — with peer support, live implementation calls, and a guarantee you'll land your first client in 90 days or get your money back.
              </p>

              {/* Program Structure Preview */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">How the 90-Day Program Works:</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p className="flex items-start gap-2">
                    <span className="font-medium text-gray-900 min-w-[90px]">Weeks 1-4:</span>
                    <span>Foundation setup (LLC, insurance, compliance, first offers)</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="font-medium text-gray-900 min-w-[90px]">Weeks 5-8:</span>
                    <span>Client acquisition (outreach strategies, sales conversations)</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="font-medium text-gray-900 min-w-[90px]">Weeks 9-12:</span>
                    <span>First client delivery and revenue optimization</span>
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-300 flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">Time Commitment: 1-2 hours/day</span>
                </div>
              </div>

              <div className="mb-6">
                <Link
                  to="/quiz/start"
                  className="inline-block w-full sm:w-auto text-center bg-[#f8d481] text-gray-900 px-5 sm:px-7 py-3.5 sm:py-4 rounded-lg text-sm md:text-base font-semibold hover:bg-[#f5c961] active:bg-[#f5c961] transition-all hover:-translate-y-0.5 duration-200"
                  style={{
                    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.18)',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.22)'}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 6px 18px rgba(0, 0, 0, 0.18)'}
                >
                  Start Step 1: Take the Practice Model Assessment
                </Link>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="font-medium">Free to Start</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Zap className="w-4 h-4 text-yellow-600" />
                  <span className="font-medium">Daily Guidance</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-purple-600" />
                  <span className="font-medium">Peer Support Included</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src={heroImage}
                  alt="BCBA Practice Development Roadmap: Journey from Idea to Revenue"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Limiting Beliefs Section */}
      <section className="py-12 md:py-16 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              What Holds BCBAs Back from Independent Practice?
            </h2>
            <p className="text-base md:text-lg text-gray-600">
              You're not alone in these concerns. Here's how our community addresses them:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                "I'm trained as a clinician, not an entrepreneur"
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Most BCBAs feel this way — that's exactly why we built a day-by-day program that teaches you the business skills you need, when you need them.
              </p>
              <p className="text-sm text-gray-700 font-medium">
                → The program handles the business training so you can focus on what you do best: helping clients.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                "I need the stability of a salary"
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                This fear keeps talented BCBAs stuck in underpaid positions. The truth? Your first client often replaces a significant portion of your agency income.
              </p>
              <p className="text-sm text-gray-700 font-medium">
                → We help you land that first client in 90 days while you're still employed, reducing risk.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                "The BACB ethics code makes private practice too risky"
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Ethics compliance is built into every step of the program. We show you exactly how to stay compliant while building your practice.
              </p>
              <p className="text-sm text-gray-700 font-medium">
                → Our compliance system and audit defense toolkit keep you protected from day one.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">
                "Everyone around me works a 9-5 — this feels impossible"
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                When your network is all agency employees, it's hard to believe independent practice is possible. That's the power of community.
              </p>
              <p className="text-sm text-gray-700 font-medium">
                → Join a peer cohort of BCBAs doing exactly what you want to do — proof that it's achievable.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-700 mb-4">
              The reality? You're surrounded by people who believe limitations are normal. Join a community where launching your practice is the expectation.
            </p>
            <Link
              to="/community"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:underline"
            >
              See How Our Community Works
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Practice Model Database */}
      <section className="py-12 md:py-16 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Six Proven Practice Models
            </h2>
            <p className="text-base md:text-lg text-gray-600">
              Each model comes with detailed revenue projections, market
              analysis, and implementation roadmaps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {tracks.map((track) => {
              const targetPath = (() => {
                if (!user) return "/quiz/start";
                if (track.slug === "parent-coaching") return `/track/${track.slug}`;
                if (userTier === "premium") return `/track/${track.slug}`;
                return "/pricing";
              })();

              return (
                <Link
                  key={track.id}
                  to={targetPath}
                  className="block bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{track.iconEmoji}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {track.name}
                      </h3>
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                          track.isClinical
                            ? "bg-amber-100 text-amber-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {track.isClinical ? "Clinical" : "Non-Clinical"}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${
                      track.slug === "parent-coaching"
                        ? "bg-gray-100 text-gray-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {track.slug === "parent-coaching" ? "STANDARD" : "PREMIUM"}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {track.description}
                </p>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Overall Fit</span>
                    <span className="font-semibold text-gray-900">
                      {track.overallFitScore}/100
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Revenue Range</span>
                    <span className="font-medium text-gray-900">
                      {track.revenueRangeDisplay}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time to Revenue</span>
                    <span className="font-medium text-gray-900">
                      {track.timeToRevenue}
                    </span>
                  </div>
                </div>

                {track.slug === "parent-coaching" && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigate(targetPath);
                    }}
                    className={`w-full px-4 py-3 text-sm font-medium rounded transition ${
                      (!user || userTier === "free")
                        ? "bg-[#f8d481] text-gray-900 hover:bg-[#f5c961] active:bg-[#f5c961]"
                        : "border border-gray-200 text-gray-700 hover:bg-gray-50 active:bg-gray-100"
                    }`}
                  >
                    Preview Model
                  </button>
                )}
              </Link>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/quiz/start"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition"
            >
              Find My Best Practice Model
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Practice Launch Toolkit Teaser */}
      <section className="py-12 md:py-16 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Practice Launch Toolkit
            </h2>
            <p className="text-base md:text-lg text-gray-600">
              22 actionable steps across 5 essential categories to launch your
              practice
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {TOOLKIT_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={!user ? "/quiz/start" : "/toolkit"}
                className="block bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">
                    {category.icon === "building" && "🏢"}
                    {category.icon === "credit-card" && "💳"}
                    {category.icon === "shield" && "🛡️"}
                    {category.icon === "user-check" && "✅"}
                    {category.icon === "monitor" && "💻"}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                    STANDARD
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {category.steps.length} essential steps with state-specific
                  guidance
                </p>
              </Link>
            ))}

            {/* AI Assistant Card */}
            <Link
              to={!user ? "/quiz/start" : userTier === "premium" ? "/toolkit" : "/pricing"}
              className="block bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl">✨</span>
                <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
                  PREMIUM
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Practice Launch AI Assistant
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Get instant answers about LLC formation, insurance requirements,
                state compliance, and more
              </p>
            </Link>
          </div>

          <div className="text-center">
            <Link
              to="/toolkit"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition"
            >
              View Full Practice Launch Toolkit
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Template Library Preview */}
      <section className="py-12 md:py-16 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Professional Templates
              </h2>
              <p className="text-base md:text-lg text-gray-600">
                Browse {templatesManifest.length}+ templates to launch and grow
                your practice
              </p>
            </div>
            <Link
              to="/templates"
              className="text-accent font-semibold hover:underline flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {featuredTemplates.map((template) => (
              <Link
                key={template.id}
                to={!user ? "/quiz/start" : "/templates"}
                className="block bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-all hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">📄</span>
                  <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
                    PREMIUM
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {template.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {template.previewContent}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition"
            >
              Browse All Templates
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-12 md:py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Premium Features
            </h2>
            <p className="text-base md:text-lg text-gray-600">
              Advanced tools for compliance, audit defense, and professional
              development
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <Link
              to={!user ? "/quiz/start" : userTier === "premium" ? "/compliance-system" : "/pricing"}
              className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🗂️</span>
                <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
                  PREMIUM
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Compliance Operating System
              </h3>
              <p className="text-gray-600 mb-4">
                Hierarchical compliance framework with state-specific
                requirements, audit checklists, and risk assessments
              </p>
            </Link>

            <Link
              to={!user ? "/quiz/start" : userTier === "premium" ? "/audit-defense" : "/pricing"}
              className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🛡️</span>
                <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
                  PREMIUM
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Audit Defense Toolkit
              </h3>
              <p className="text-gray-600 mb-4">
                Prepare for BACB ethics complaints with evidence checklists,
                documentation guides, and response templates
              </p>
            </Link>

            <Link
              to={!user ? "/quiz/start" : "/ceu-tracker"}
              className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🎓</span>
                <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded">
                  PREMIUM
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Advanced CEU Features
              </h3>
              <p className="text-gray-600 mb-4">
                Certificate vault, automatic audit packet generation, and
                compliance tracking for BACB recertification
              </p>
            </Link>
          </div>

          <div className="text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition"
            >
              Explore Premium Features
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => {
          setShowSignupModal(false);
          setSignupContext("");
        }}
        featureName={
          signupContext === "models"
            ? "Practice Model Comparison"
            : signupContext === "toolkit"
              ? "Practice Launch Toolkit"
              : signupContext === "templates"
                ? "Template Library"
                : signupContext === "compliance"
                  ? "Compliance Operating System"
                  : signupContext === "audit"
                    ? "Audit Defense Toolkit"
                    : signupContext === "ceu"
                      ? "CEU Tracker"
                      : "Build ABA"
        }
      />
    </div>
  );
}
