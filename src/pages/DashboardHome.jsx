import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getTrackScores, getQuizResultId } from '../lib/db/quiz'
import { 
  Target, 
  Shield,
  Rocket,
  DollarSign,
  GraduationCap,
  FileText,
  ExternalLink,
  Users,
  ChevronRight,
  Lock,
  TrendingUp
} from 'lucide-react'
import CEUProgressWidget from '../components/CEUProgressWidget'
import ComplianceSystem from '../components/ComplianceSystem'
import AuditDefenseToolkit from '../components/AuditDefenseToolkit'
import ToolkitPreviewCard from '../components/ToolkitPreviewCard'
import UpgradeModal from '../components/UpgradeModal'
import LockedFeatureCard from '../components/LockedFeatureCard'
import FoundationsCourseCard from '../components/FoundationsCourseCard'

export default function DashboardHome() {
  const { user, userTier } = useAuth()
  const [loading, setLoading] = useState(true)
  const [trackScores, setTrackScores] = useState(null)
  const [quizResultId, setQuizResultId] = useState(null)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  useEffect(() => {
    loadDashboardData()
  }, [user])

  async function loadDashboardData() {
    if (!user) {
      setLoading(false)
      return
    }

    try {
      const [storedScores, resultId] = await Promise.all([
        getTrackScores(user.id),
        getQuizResultId(user.id)
      ])

      if (storedScores) {
        setTrackScores({
          topTrack: storedScores.top_track,
          secondTrack: storedScores.second_track,
          thirdTrack: storedScores.third_track,
          allTracks: storedScores.scores?.allTracks || []
        })
      }

      if (resultId) {
        setQuizResultId(resultId)
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  const hasQuizData = trackScores && trackScores.allTracks && trackScores.allTracks.length > 0
  const isPaid = userTier === 'paid'

  if (!hasQuizData) {
    return <NoQuizState />
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Your Personalized Practice Roadmap
        </h1>
        <p className="text-sm text-gray-600">
          Based on your assessment results — Building your {trackScores.topTrack || 'BCBA'} practice
        </p>
      </div>

      {/* Quiz Results Banner */}
      {quizResultId && (
        <Link
          to={`/quiz/results/${quizResultId}`}
          className="block mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-5 hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  View Your Practice Model Recommendations
                </h3>
                <p className="text-sm text-gray-600">
                  See your personalized top 3 practice models with detailed analysis
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
          </div>
        </Link>
      )}

      {/* Main Section: Toolkit + Learning Path on Left, Premium Cards on Right */}
      <section className="mb-12">
        {!isPaid && (
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-base font-semibold text-gray-900">Skip the Line</h2>
              <span className="text-sm text-gray-600">→ Fast-track with expert guidance</span>
            </div>
            <p className="text-sm text-gray-600">
              Join 200+ BCBAs who are building independent practices with complete systems
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Toolkit + Learning Path (spans 2 columns) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Practice Launch Toolkit */}
            <ToolkitPreviewCard />

            {/* Learning Path */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Learning Path</h3>
              <p className="text-sm text-gray-600 mb-6">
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
                  'Track 32 CEU hours across 4 categories',
                  'Auto-generate BACB audit packets',
                  'Certificate vault with secure storage'
                ]}
                onUpgrade={() => setShowUpgradeModal(true)}
              />

              <LockedFeatureCard
                title="Compliance Operating System"
                description="4 essential frameworks to protect your practice"
                features={[
                  'HIPAA-ready operations kit',
                  'Ethics guardrails with BACB scenarios',
                  'Client agreements & money systems'
                ]}
                onUpgrade={() => setShowUpgradeModal(true)}
              />

              <LockedFeatureCard
                title="Audit Defense Toolkit"
                description="Stay audit-ready with documentation systems"
                features={[
                  'Medicaid audit prep & triggers',
                  'Payer credentialing shortcuts',
                  'Clinical documentation templates'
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
      <section className="mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
  )
}

// No Quiz State
function NoQuizState() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Your Practice Launch Toolkit
        </h1>
        <p className="text-sm text-gray-600">
          Fast-track your independent practice launch with essential guides and calculators — no guesswork
        </p>
      </div>

      <div className="bg-[#f8d481] border border-yellow-300 rounded-lg p-6 mb-8 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
            <Target className="w-6 h-6 text-gray-900" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              Complete Your 3-Minute Practice Model Assessment
            </h2>
            <p className="text-sm text-gray-800 mb-4">
              Get personalized recommendations for your top 3 practice models based on your goals, experience, and constraints.
            </p>
            <Link
              to="/quiz/start"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition shadow-sm hover:shadow-md text-sm"
            >
              Take Assessment Now
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Free Toolkit Resources</h2>
        <p className="text-sm text-gray-600 mb-6">
          Explore essential business setup guides and calculators
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Toolkit + Learning Path (spans 2 columns) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Practice Launch Toolkit */}
            <ToolkitPreviewCard />

            {/* Learning Path */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">Learning Path</h3>
              <p className="text-sm text-gray-600 mb-6">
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
                  isPaid={false}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 2: Compliance"
                  description="HIPAA, liability insurance, client agreements"
                  isFree={false}
                  isPaid={false}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 3: Systems"
                  description="EMR setup, billing systems, workflows"
                  isFree={false}
                  isPaid={false}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 4: Marketing"
                  description="Website, referral sources, outreach"
                  isFree={false}
                  isPaid={false}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
                <CourseCard
                  title="Month 5-6: Launch"
                  description="First clients, service delivery, scaling"
                  isFree={false}
                  isPaid={false}
                  onUpgrade={() => setShowUpgradeModal(true)}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Premium Cards (stacked, spans 1 column) */}
          <div className="space-y-6">
            <LockedFeatureCard
              title="CEU Tracker"
              description="Never miss a BACB recertification deadline"
              features={[
                'Track 32 CEU hours across 4 categories',
                'Auto-generate BACB audit packets',
                'Certificate vault with secure storage'
              ]}
              onUpgrade={() => setShowUpgradeModal(true)}
            />

            <LockedFeatureCard
              title="Compliance Operating System"
              description="4 essential frameworks to protect your practice"
              features={[
                'HIPAA-ready operations kit',
                'Ethics guardrails with BACB scenarios',
                'Client agreements & money systems'
              ]}
              onUpgrade={() => setShowUpgradeModal(true)}
            />

            <LockedFeatureCard
              title="Audit Defense Toolkit"
              description="Stay audit-ready with documentation systems"
              features={[
                'Medicaid audit prep & triggers',
                'Payer credentialing shortcuts',
                'Clinical documentation templates'
              ]}
              onUpgrade={() => setShowUpgradeModal(true)}
            />
          </div>
        </div>
      </section>

      {/* Quick Links - Full Width */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
  )
}

// Course Card
function CourseCard({ title, description, isFree, isPaid, link, onUpgrade }) {
  const canAccess = isFree || isPaid

  if (isFree && link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition block"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">
            FREE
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
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-yellow-600 bg-yellow-100 px-2 py-1 rounded">
          PAID
        </span>
        {!canAccess && <Lock className="w-4 h-4 text-gray-400" />}
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <button
        onClick={canAccess ? undefined : onUpgrade}
        className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition ${
          canAccess
            ? 'bg-accent text-gray-900 hover:bg-yellow-400'
            : 'bg-gray-100 text-gray-500 cursor-not-allowed'
        }`}
        disabled={!canAccess}
      >
        {canAccess ? 'Start Course' : 'Upgrade to Access'}
      </button>
    </div>
  )
}

// Quick Link
function QuickLink({ title, description, link, icon: Icon, external }) {
  const Component = external ? 'a' : Link
  const linkProps = external ? { href: link, target: "_blank", rel: "noopener noreferrer" } : { to: link }

  return (
    <Component
      {...linkProps}
      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition flex items-start justify-between gap-4 group"
    >
      <div className="flex items-start gap-4 flex-1 min-w-0">
        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-gray-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm mb-1">{title}</h3>
          <p className="text-xs text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5 group-hover:text-gray-600 transition-colors" />
    </Component>
  )
}
