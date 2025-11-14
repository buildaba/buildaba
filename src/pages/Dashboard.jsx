import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getQuizResponses, getTrackScores, getProgress } from '../lib/db/quiz'
import { calculateTrackScores, getQuizSummary, getHoursPerWeekLabel, getBudgetLabel, getIncomeGoalLabel, convertHoursToNumber, generateTrackJustifications } from '../utils/trackScoring'
import { 
  Target, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  ChevronRight,
  CheckCircle2,
  Lock,
  Edit2,
  BookOpen,
  Shield,
  FileText
} from 'lucide-react'
import MRRCalculator from '../components/MRRCalculator'
import ComplianceSystem from '../components/ComplianceSystem'
import AuditDefenseToolkit from '../components/AuditDefenseToolkit'
import UpgradeModal from '../components/UpgradeModal'
import CEUProgressWidget from '../components/CEUProgressWidget'

export default function Dashboard() {
  const { user, userTier } = useAuth()
  const [loading, setLoading] = useState(true)
  const [trackScores, setTrackScores] = useState(null)
  const [quizSummary, setQuizSummary] = useState(null)
  const [progress, setProgress] = useState({ progressPercentage: 0, completedMilestones: [] })
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [justifications, setJustifications] = useState({})
  const [activeTab, setActiveTab] = useState('ceu')

  useEffect(() => {
    loadDashboardData()
  }, [user])

  useEffect(() => {
    if (trackScores?.allTracks && quizSummary) {
      const newJustifications = generateTrackJustifications(trackScores.allTracks, quizSummary)
      setJustifications(newJustifications)
    }
  }, [trackScores, quizSummary])

  async function loadDashboardData() {
    if (!user) {
      setLoading(false)
      return
    }

    try {
      const storedScores = await getTrackScores(user.id)
      const storedResponses = await getQuizResponses(user.id)
      
      if (storedScores) {
        setTrackScores({
          topTrack: storedScores.top_track,
          secondTrack: storedScores.second_track,
          thirdTrack: storedScores.third_track,
          allTracks: storedScores.scores?.allTracks || [],
          scores: storedScores.scores?.scores || {}
        })
      } else {
        const quizDataJson = localStorage.getItem('quizAnswers')
        if (quizDataJson) {
          try {
            const quizData = JSON.parse(quizDataJson)
            const quizAnswers = quizData.answers || quizData
            const cachedUserId = quizData.userId
            
            if (cachedUserId === user.id && Object.keys(quizAnswers).length > 0) {
              const calculatedScores = calculateTrackScores(quizAnswers)
              setTrackScores(calculatedScores)
            }
          } catch (e) {
            console.error('Error parsing quiz data:', e)
          }
        }
      }
      
      if (storedResponses) {
        setQuizSummary({
          businessStage: storedResponses.business_stage,
          hoursPerWeek: storedResponses.hours_per_week,
          budget: storedResponses.budget,
          incomeGoal: storedResponses.income_goal,
          experienceLevel: storedResponses.experience_level,
          constraints: storedResponses.constraints || [],
          challenges: storedResponses.challenges || []
        })
      } else {
        const quizDataJson = localStorage.getItem('quizAnswers')
        if (quizDataJson) {
          try {
            const quizData = JSON.parse(quizDataJson)
            const quizAnswers = quizData.answers || quizData
            const cachedUserId = quizData.userId
            
            if (cachedUserId === user.id && Object.keys(quizAnswers).length > 0) {
              const summary = getQuizSummary(quizAnswers)
              setQuizSummary(summary)
            }
          } catch (e) {
            console.error('Error parsing quiz data:', e)
          }
        }
      }

      const storedProgress = await getProgress(user.id)
      if (storedProgress) {
        setProgress({
          progressPercentage: storedProgress.progress_percentage || 0,
          completedMilestones: storedProgress.completed_milestones || []
        })
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your Blueprint...</p>
        </div>
      </div>
    )
  }

  const hasQuizData = trackScores && trackScores.allTracks && trackScores.allTracks.length > 0
  const topThreeTracks = hasQuizData ? trackScores.allTracks.slice(0, 3) : []

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Enhanced with more breathing room */}
      <div className="bg-gradient-to-b from-white to-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Your BCBA Blueprint
            </h1>
            {hasQuizData && trackScores.topTrack && (
              <>
                <p className="text-xl text-gray-600 mb-6">
                  You're on the <span className="font-semibold text-gray-900">{trackScores.topTrack.name}</span> path
                </p>
                <Link
                  to={`/track/${trackScores.topTrack.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition shadow-sm hover:shadow-md"
                >
                  View Your Roadmap
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </>
            )}
            {!hasQuizData && (
              <>
                <p className="text-xl text-gray-600 mb-6">
                  Take the quiz to get your personalized business roadmap
                </p>
                <Link
                  to="/quiz"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition shadow-sm hover:shadow-md"
                >
                  Start Quiz
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        {!hasQuizData ? (
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Get Your Personalized Blueprint</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Take our 3-minute quiz to discover your ideal BCBA business track and get a custom 90-day action plan
            </p>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-gray-900 font-medium rounded-lg hover:bg-yellow-400 transition"
            >
              Start Quiz
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Main Content - Left 2 columns */}
              <div className="lg:col-span-2 space-y-10">
                {/* Track Recommendations */}
                <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Top Track Matches</h2>
                  <div className="space-y-4">
                  {topThreeTracks.map((track, index) => (
                    <Link
                      key={track.code}
                      to={`/track/${track.slug}`}
                      className="block border border-gray-200 rounded-xl p-5 hover:border-gray-300 hover:shadow-sm transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
                            index === 0 ? 'bg-accent text-gray-900' : 
                            index === 1 ? 'bg-green-100 text-green-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            #{index + 1}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-gray-900">
                              {track.name}
                            </h3>
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                          </div>
                          {justifications[track.code] && (
                            <p className="text-sm text-gray-600 mb-2">{justifications[track.code]}</p>
                          )}
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className="h-full bg-green-500 rounded-full transition-all"
                                style={{ width: `${track.percentage}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-gray-600">{track.percentage}%</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* MRR Calculator */}
              <MRRCalculator 
                defaultTrackSlug={trackScores?.topTrack?.slug}
                defaultHours={convertHoursToNumber(quizSummary?.hoursPerWeek)}
                onUpgradeClick={() => setShowUpgradeModal(true)}
                userTier={userTier}
              />

              {/* 90-Day Action Plan */}
              <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your 90-Day Action Plan</h2>
                <div className="space-y-5">
                  <ActionPhase 
                    phase="Days 1-30: Foundation"
                    items={[
                      'Complete market research for your top track',
                      'Set up basic business infrastructure',
                      'Download starter templates'
                    ]}
                    completed={progress.progressPercentage >= 33}
                  />
                  <ActionPhase 
                    phase="Days 31-60: Launch Prep"
                    items={[
                      'Develop your service offering',
                      'Create marketing materials',
                      'Set up client intake process'
                    ]}
                    completed={progress.progressPercentage >= 66}
                    locked={userTier !== 'paid'}
                    previewBullets={[
                      'Access 15+ done-for-you client agreement templates',
                      'Download BACB-compliant informed consent forms',
                      'Get proven pricing calculators for your track'
                    ]}
                  />
                  <ActionPhase 
                    phase="Days 61-90: Go Live"
                    items={[
                      'Launch outreach campaign',
                      'Land your first 3 clients',
                      'Establish recurring revenue'
                    ]}
                    completed={progress.progressPercentage >= 100}
                    locked={userTier !== 'paid'}
                    previewBullets={[
                      'Unlock 8 proven client acquisition channels analyzed',
                      'Access outreach email templates with 40%+ open rates',
                      'Get pricing negotiation scripts to avoid undercharging'
                    ]}
                  />
                </div>
              </div>
            </div>

            {/* Sidebar - Right column - Simplified to 3 essential widgets */}
            <div className="space-y-8">
              {/* Your Profile */}
              {quizSummary && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-5">Your Profile</h3>
                  <div className="space-y-4">
                    {quizSummary.hoursPerWeek && (
                      <QuickStat icon={Clock} label="Time Available" value={getHoursPerWeekLabel(quizSummary.hoursPerWeek)} />
                    )}
                    {quizSummary.budget && (
                      <QuickStat icon={DollarSign} label="Budget" value={getBudgetLabel(quizSummary.budget)} />
                    )}
                    {quizSummary.incomeGoal && (
                      <QuickStat icon={TrendingUp} label="Income Goal" value={getIncomeGoalLabel(quizSummary.incomeGoal)} />
                    )}
                  </div>
                  <Link
                    to="/dashboard/profile"
                    className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                    Update Preferences
                  </Link>
                </div>
              )}

              {/* Your Progress */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-5">Your Progress</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Overall Completion</span>
                      <span className="text-sm font-bold text-gray-900">{progress.progressPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-500"
                        style={{ width: `${progress.progressPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-2">Milestones Completed</p>
                    <p className="text-2xl font-bold text-gray-900">{progress.completedMilestones?.length || 0} <span className="text-sm font-normal text-gray-500">/ 10</span></p>
                  </div>
                </div>
              </div>

              {/* Quick Action - Primary CTA */}
              <div className="bg-accent rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Ready to Build?</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Access templates, tools, and resources to launch your practice.
                </p>
                <Link
                  to="/templates"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition shadow-sm"
                >
                  Browse Templates
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Secondary Features - Tabbed Interface Below Fold */}
          <div className="mt-12 bg-white rounded-xl shadow-sm p-8">
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex gap-8">
                <button
                  onClick={() => setActiveTab('ceu')}
                  className={`pb-3 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'ceu'
                      ? 'border-accent text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    CEU Tracker
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('compliance')}
                  className={`pb-3 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'compliance'
                      ? 'border-accent text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Compliance System
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('audit')}
                  className={`pb-3 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'audit'
                      ? 'border-accent text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Audit Defense
                  </div>
                </button>
              </nav>
            </div>

            <div className="min-h-[300px]">
              {activeTab === 'ceu' && <CEUProgressWidget />}
              {activeTab === 'compliance' && <ComplianceSystem />}
              {activeTab === 'audit' && <AuditDefenseToolkit />}
            </div>
          </div>
          </>
        )}
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <UpgradeModal onClose={() => setShowUpgradeModal(false)} />
      )}
    </div>
  )
}

function ActionPhase({ phase, items, completed, locked, previewBullets = [] }) {
  return (
    <div className={`border rounded-lg overflow-hidden ${
      locked ? 'border-gray-200' : 'border-gray-200'
    }`}>
      <div className="p-4 bg-white">
        <div className="flex items-center gap-3 mb-3">
          {completed ? (
            <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
          ) : (
            <div className="w-6 h-6 border-2 border-gray-300 rounded-full flex-shrink-0" />
          )}
          <h3 className="font-semibold text-gray-900">
            {phase}
          </h3>
        </div>
        
        {/* Preview Bullets - Show value BEFORE lock */}
        {locked && previewBullets.length > 0 && (
          <ul className="space-y-2 ml-9 mb-3">
            {previewBullets.map((bullet, index) => (
              <li key={index} className="text-sm flex items-start gap-2 text-gray-700 font-medium">
                <span className="text-green-600">✓</span>
                {bullet}
              </li>
            ))}
          </ul>
        )}
        
        {/* Actual Items - Only shown if not locked */}
        {!locked && (
          <ul className="space-y-2 ml-9">
            {items.map((item, index) => (
              <li key={index} className="text-sm flex items-start gap-2 text-gray-600">
                <span className="text-xs mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      
      {/* Lock Footer Banner */}
      {locked && (
        <div className="bg-accent-light border-t border-accent-dark px-4 py-3 flex items-center justify-between">
          <p className="text-sm font-medium text-gray-900">
            Join 200+ BCBAs to unlock this phase
          </p>
          <Lock className="w-5 h-5 text-gray-600" />
        </div>
      )}
    </div>
  )
}

function QuickStat({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-gray-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-gray-900 truncate">{value}</p>
      </div>
    </div>
  )
}

function QuickTool({ label, to }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition group"
    >
      <span className="text-sm text-gray-700 group-hover:text-gray-900">{label}</span>
      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
    </Link>
  )
}
