import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getQuizResponses, getTrackScores } from '../lib/db/quiz'
import { generateTrackJustifications } from '../utils/trackScoring'
import { 
  Target, 
  ChevronRight,
  Lock,
  Shield,
  Rocket,
  DollarSign,
  GraduationCap,
  FileText,
  ExternalLink,
  TrendingUp,
  Users
} from 'lucide-react'
import MRRCalculator from '../components/MRRCalculator'
import CEUProgressWidget from '../components/CEUProgressWidget'
import ComplianceSystem from '../components/ComplianceSystem'
import AuditDefenseToolkit from '../components/AuditDefenseToolkit'
import PracticeLaunchWidget from '../components/PracticeLaunchWidget'
import UpgradeModal from '../components/UpgradeModal'

export default function DashboardHome() {
  const { user, userTier } = useAuth()
  const [loading, setLoading] = useState(true)
  const [trackScores, setTrackScores] = useState(null)
  const [quizSummary, setQuizSummary] = useState(null)
  const [trackJustifications, setTrackJustifications] = useState({})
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
      const [storedScores, storedResponses] = await Promise.all([
        getTrackScores(user.id),
        getQuizResponses(user.id)
      ])

      if (storedScores) {
        setTrackScores({
          topTrack: storedScores.top_track,
          secondTrack: storedScores.second_track,
          thirdTrack: storedScores.third_track,
          allTracks: storedScores.scores?.allTracks || []
        })
      }

      if (storedResponses) {
        const summary = {
          businessStage: storedResponses.business_stage,
          hoursPerWeek: storedResponses.hours_per_week,
          budget: storedResponses.budget,
          incomeGoal: storedResponses.income_goal,
          experienceLevel: storedResponses.experience_level,
          constraints: storedResponses.constraints || []
        }
        setQuizSummary(summary)
        
        // Generate personalized justifications for why each track was recommended
        if (storedScores?.scores?.allTracks) {
          const justifications = generateTrackJustifications(storedScores.scores.allTracks, summary)
          setTrackJustifications(justifications)
        }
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

      {/* Your Practice Toolkit */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Your Practice Toolkit</h2>
        <p className="text-sm text-gray-600 mb-6">
          Tools for research, validation, and building your next startup idea
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trackScores.allTracks.slice(0, 3).filter(track => track && track.slug).map((track, index) => (
            <PracticeModelCard
              key={track.slug}
              track={track}
              rank={index + 1}
              isPaid={isPaid}
              justification={trackJustifications[track.code] || trackJustifications[track.slug]}
              onUpgradeClick={() => setShowUpgradeModal(true)}
            />
          ))}
        </div>
      </section>

      {/* Your Workspace */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Your Workspace</h2>
        <p className="text-sm text-gray-600 mb-6">
          Your ideas, charts, assessments, and saved content
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MRRCalculator 
            userTier={userTier}
            onUpgradeClick={() => setShowUpgradeModal(true)}
          />

          {isPaid && <CEUProgressWidget />}

          <PracticeLaunchWidget />

          <ComplianceSystem />

          <AuditDefenseToolkit />
        </div>
      </section>

      {/* Learning Path */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Learning Path</h2>
        <p className="text-sm text-gray-600 mb-6">
          Launch your independent practice in 6 months
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </section>

      {/* Quick Links */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

      <section className="mb-10">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Free Toolkit Resources</h2>
        <p className="text-sm text-gray-600 mb-6">
          Explore essential business setup guides and calculators
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PracticeLaunchWidget />
          
          <MRRCalculator userTier="free" />

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Free BCBA Community</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Join 630+ independent BCBAs for peer support, networking, and shared insights.
            </p>
            <Link
              to="/community"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Learn More
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Practice Model Card
function PracticeModelCard({ track, rank, isPaid, justification, onUpgradeClick }) {
  const canView = isPaid || rank === 1

  const Component = canView ? Link : 'div'
  const componentProps = canView ? { to: `/track/${track.slug}` } : { onClick: onUpgradeClick, role: "button", tabIndex: 0 }

  // Parse justification into individual reasons
  const reasons = justification ? justification.split(' • ').filter(r => r.trim()) : []

  return (
    <Component
      {...componentProps}
      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition block cursor-pointer"
    >
      {!canView && (
        <div className="flex items-center justify-end mb-2">
          <span className="text-xs font-semibold text-yellow-600 bg-yellow-100 px-2 py-1 rounded">
            PAID
          </span>
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl font-bold text-gray-300">#{rank}</span>
        <TrendingUp className="w-5 h-5 text-green-500" />
      </div>

      <h3 className="font-semibold text-gray-900 mb-2">{track.name}</h3>
      <p className="text-sm text-gray-600 mb-3">
        {track.description}
      </p>

      {/* Personalized Justifications */}
      {reasons.length > 0 && (
        <div className="mb-4 space-y-1.5 border-t border-gray-100 pt-3">
          {reasons.slice(0, 3).map((reason, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>{reason}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center text-sm text-blue-600 font-medium">
        {canView ? 'View Details' : 'Unlock with Paid'}
        <ChevronRight className="w-4 h-4 ml-1" />
      </div>
    </Component>
  )
}

// Workspace Card
function WorkspaceCard({ icon: Icon, title, description, buttonText, buttonVariant, link, onUpgrade, isPaid, locked, children }) {
  const baseClasses = "bg-white border border-gray-200 rounded-xl p-6"

  if (children) {
    return (
      <div className={baseClasses}>
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
        {children}
      </div>
    )
  }

  const buttonClasses = {
    primary: "w-full px-4 py-2 bg-accent text-gray-900 font-medium rounded-lg hover:bg-yellow-400 transition text-sm",
    secondary: "w-full px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition text-sm",
    upgrade: "w-full px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition text-sm"
  }

  return (
    <div className={baseClasses}>
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-blue-600" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">{title}</h3>
            {locked && <Lock className="w-4 h-4 text-gray-400" />}
          </div>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        </div>
      </div>

      {link ? (
        <Link to={link} className={buttonClasses[buttonVariant]}>
          {buttonText}
        </Link>
      ) : onUpgrade ? (
        <button onClick={onUpgrade} className={buttonClasses[buttonVariant]}>
          {buttonText}
        </button>
      ) : null}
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
      className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition flex items-center gap-4"
    >
      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-gray-600" />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 text-sm mb-1">{title}</h3>
        <p className="text-xs text-gray-600">{description}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
    </Component>
  )
}
