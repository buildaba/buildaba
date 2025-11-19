import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTrackScores, useQuizResultId } from "../hooks/useUserData";
import {
  Target,
  Shield,
  Rocket,
  GraduationCap,
  FileText,
  ExternalLink,
  Users,
  ChevronRight,
  Lock,
  CheckCircle2,
} from "lucide-react";
import CEUProgressWidget from "../components/CEUProgressWidget";
import ComplianceSystem from "../components/ComplianceSystem";
import AuditDefenseToolkit from "../components/AuditDefenseToolkit";
import ToolkitPreviewCard from "../components/ToolkitPreviewCard";
import UpgradeModal from "../components/UpgradeModal";
import LockedFeatureCard from "../components/LockedFeatureCard";
import FoundationsCourseCard from "../components/FoundationsCourseCard";
import PracticeAIChat from "../components/PracticeAIChat";
import SEO from "../components/SEO";

export default function DashboardHome() {
  const { userTier } = useAuth();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  
  const { data: trackScores, isLoading: trackScoresLoading, isError: trackScoresError } = useTrackScores();
  const { data: quizResult, isLoading: quizResultLoading, isError: quizResultError } = useQuizResultId();

  // trackScores is the source of truth for quiz completion
  const hasCompletedQuiz = trackScores && trackScores.top_track;
  const isLoadingQuizData = trackScoresLoading || quizResultLoading;
  const hasDataError = trackScoresError || (hasCompletedQuiz && quizResultError);
  const isPaid = userTier === "paid";

  return (
    <div>
      <SEO />
      {/* Quiz CTA Card - Conditional based on completion */}
      {hasDataError ? (
        // Error state - show error message with retry option
        <div className="bg-white border border-red-200 rounded-lg p-5 md:p-6 mb-6 md:mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <Target className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-xs font-semibold bg-red-50 text-red-700 px-2.5 py-1 rounded">
              ERROR
            </span>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Unable to Load Quiz Data
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            We're having trouble loading your assessment data. Please refresh the page or try again later.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-gray-100 text-gray-700 text-sm font-medium rounded hover:bg-gray-200 active:bg-gray-300 transition"
          >
            Refresh Page
          </button>
        </div>
      ) : isLoadingQuizData ? (
        // Loading state - show skeleton
        <div className="bg-white border border-gray-200 rounded-lg p-5 md:p-6 mb-6 md:mb-8 animate-pulse">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gray-200"></div>
            <div className="h-6 w-24 bg-gray-200 rounded"></div>
          </div>
          <div className="h-6 w-3/4 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-4"></div>
          <div className="h-12 w-40 bg-gray-200 rounded"></div>
        </div>
      ) : hasCompletedQuiz ? (
        // User has completed quiz - show results card
        <div className="bg-white border border-gray-200 rounded-lg p-5 md:p-6 mb-6 md:mb-8 hover:shadow-md transition">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-xs font-semibold bg-green-50 text-green-700 px-2.5 py-1 rounded">
                COMPLETED
              </span>
            </div>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Your Practice Model Results
          </h2>
          <p className="text-sm text-gray-600 mb-1">
            Your top recommended practice model:
          </p>
          <p className="text-sm font-semibold text-gray-900 mb-4">
            {trackScores.top_track}
          </p>
          {quizResult?.id ? (
            <Link
              to={`/quiz/results/${quizResult.id}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent text-gray-900 text-sm font-semibold rounded hover:bg-yellow-400 active:bg-yellow-500 transition w-full sm:w-auto"
            >
              View Your Roadmap
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              to="/tracks"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-accent text-gray-900 text-sm font-semibold rounded hover:bg-yellow-400 active:bg-yellow-500 transition w-full sm:w-auto"
            >
              Explore Practice Models
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      ) : (
        // User hasn't completed quiz - show assessment CTA
        <div className="bg-white border border-gray-200 rounded-lg p-5 md:p-6 mb-6 md:mb-8 hover:shadow-md transition">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Target className="w-5 h-5 text-gray-900" />
              </div>
              <span className="text-xs font-semibold bg-gray-100 text-gray-700 px-2.5 py-1 rounded">
                STANDARD
              </span>
            </div>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Complete Your 3-Minute Practice Model Assessment
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Get personalized recommendations for your top 3 practice models based
            on your goals, experience, and constraints.
          </p>
          <Link
            to="/quiz/start"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-gray-200 text-gray-700 text-sm font-medium rounded hover:bg-gray-50 active:bg-gray-100 transition w-full sm:w-auto"
          >
            Take Assessment Now
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Main Section: Toolkit + Learning Path on Left, Premium Cards on Right */}
      <section className="mb-8 md:mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Toolkit + Learning Path (spans 2 columns) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Practice Launch Toolkit */}
            <ToolkitPreviewCard />

            {/* Practice AI Chat Assistant */}
            <PracticeAIChat />

            {/* Learning Path */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                Learning Path
              </h3>
              <p className="text-sm text-gray-600 mb-4 md:mb-6">
                Launch your independent practice in 6 months
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CourseCard
                  title="Foundations"
                  description="BCBA business basics and practice models"
                  isFree={true}
                  link="https://www.skool.com/aba/classroom"
                />
                <CourseCard
                  title="Month 1: Setup"
                  description="Legal entity, EIN, business bank account"
                  isFree={false}
                  isPaid={isPaid}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 2: Compliance"
                  description="HIPAA, liability insurance, client agreements"
                  isFree={false}
                  isPaid={isPaid}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 3: Systems"
                  description="EMR setup, billing systems, workflows"
                  isFree={false}
                  isPaid={isPaid}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 4: Marketing"
                  description="Website, referral sources, outreach"
                  isFree={false}
                  isPaid={isPaid}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 5-6: Launch"
                  description="First clients, service delivery, scaling"
                  isFree={false}
                  isPaid={isPaid}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Premium Cards (stacked, spans 1 column) */}
          {!isPaid && (
            <div className="space-y-6">
              <LockedFeatureCard
                title="CEU Tracker"
                description="Never miss a BACB recertification deadline"
                features={[
                  "Track 32 CEU hours across 4 categories",
                  "Auto-generate BACB audit packets",
                  "Certificate vault with secure storage",
                ]}
                onUpgrade={() => setShowUpgradeModal(true)}
              />

              <LockedFeatureCard
                title="Compliance Operating System"
                description="4 essential frameworks to protect your practice"
                features={[
                  "HIPAA-ready operations kit",
                  "Ethics guardrails with BACB scenarios",
                  "Client agreements & money systems",
                ]}
                onUpgrade={() => setShowUpgradeModal(true)}
              />

              <LockedFeatureCard
                title="Audit Defense Toolkit"
                description="Stay audit-ready with documentation systems"
                features={[
                  "Medicaid audit prep & triggers",
                  "Payer credentialing shortcuts",
                  "Clinical documentation templates",
                ]}
                onUpgrade={() => setShowUpgradeModal(true)}
              />
            </div>
          )}

          {/* Paid Users: Show actual tools */}
          {isPaid && (
            <div className="space-y-6">
              <CEUProgressWidget />
              <ComplianceSystem />
              <AuditDefenseToolkit />
            </div>
          )}
        </div>
      </section>

      {/* Quick Links - Full Width */}
      <section className="mb-8 md:mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">
          Quick Links
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickLink
            title="Template Library"
            description="Client-ready documents and business templates"
            link="/templates"
            icon={FileText}
          />
          <QuickLink
            title="Practice Models Guide"
            description="Deep-dive analysis of all 6 practice models"
            link="/tracks"
            icon={Target}
          />
          <QuickLink
            title="Community"
            description="Join BCBAs building independent practices"
            link="https://www.skool.com/aba"
            icon={GraduationCap}
            external={true}
          />
          <QuickLink
            title="Update Profile"
            description="Manage your profile and quiz preferences"
            link="/dashboard/profile"
            icon={Shield}
          />
        </div>
      </section>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <UpgradeModal onClose={() => setShowUpgradeModal(false)} />
      )}
    </div>
  );
}

// Course Card
function CourseCard({ title, description, isFree, isPaid, link, onUpgrade }) {
  const canAccess = isFree || isPaid;

  if (isFree && link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 hover:shadow-md active:shadow-lg transition block"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded">
            STANDARD
          </span>
          <ExternalLink className="w-4 h-4 text-gray-400" />
        </div>
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
        <div className="flex items-center text-sm text-blue-600 font-medium">
          View Course
          <ChevronRight className="w-4 h-4 ml-1" />
        </div>
      </a>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold bg-green-50 text-green-700 px-2 py-1 rounded">
          PREMIUM
        </span>
        {!canAccess && <Lock className="w-4 h-4 text-gray-400" />}
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <button
        onClick={canAccess ? undefined : onUpgrade}
        className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition ${
          canAccess
            ? "bg-accent text-gray-900 hover:bg-yellow-400 active:bg-yellow-400"
            : "bg-gray-100 text-gray-500 cursor-not-allowed"
        }`}
        disabled={!canAccess}
      >
        {canAccess ? "Start Course" : "Upgrade to Access"}
      </button>
    </div>
  );
}

// Quick Link
function QuickLink({ title, description, link, icon: Icon, external }) {
  const Component = external ? "a" : Link;
  const linkProps = external
    ? { href: link, target: "_blank", rel: "noopener noreferrer" }
    : { to: link };

  return (
    <Component
      {...linkProps}
      className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md active:shadow-lg transition block group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-gray-600" />
          </div>
          <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 group-hover:text-gray-600 transition-colors" />
      </div>
      <p className="text-xs text-gray-600 leading-relaxed">{description}</p>
    </Component>
  );
}
