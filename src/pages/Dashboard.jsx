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
  Shield,
  Rocket,
  BarChart3,
  GraduationCap,
  FileText,
  BookOpen,
  AlertCircle,
  ExternalLink
} from 'lucide-react'
import MRRCalculator from '../components/MRRCalculator'
import ComplianceSystem from '../components/ComplianceSystem'
import AuditDefenseToolkit from '../components/AuditDefenseToolkit'
import CEUProgressWidget from '../components/CEUProgressWidget'
import UpgradeModal from '../components/UpgradeModal'

export default function Dashboard() {
  const { user, userTier } = useAuth()
  const [loading, setLoading] = useState(true)
  const [trackScores, setTrackScores] = useState(null)
  const [quizSummary, setQuizSummary] = useState(null)
  const [progress, setProgress] = useState({ progressPercentage: 0, completedMilestones: [] })
  const [justifications, setJustifications] = useState({})
  const [activeTab, setActiveTab] = useState('overview')
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  useEffect(() => {
    let isMounted = true
    let timeoutId = null

    async function loadData() {
      if (!user) {
        if (isMounted) setLoading(false)
        return
      }

      if (isMounted) setLoading(true)
      
      // Set a timeout to prevent infinite loading (10 seconds max)
      timeoutId = setTimeout(() => {
        if (isMounted) {
          console.warn('Dashboard loading timeout - forcing completion')
          setLoading(false)
        }
      }, 10000)
      
      try {
        await loadDashboardData()
      } catch (error) {
        console.error('Error in useEffect loading dashboard:', error)
      } finally {
        if (timeoutId) clearTimeout(timeoutId)
        if (isMounted) setLoading(false)
      }
    }
    
    loadData()

    return () => {
      isMounted = false
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [user])

  useEffect(() => {
    if (trackScores?.allTracks && quizSummary) {
      const newJustifications = generateTrackJustifications(trackScores.allTracks, quizSummary)
      setJustifications(newJustifications)
    }
  }, [trackScores, quizSummary])

  async function loadDashboardData() {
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
      throw error
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your command center...</p>
        </div>
      </div>
    )
  }

  const hasQuizData = trackScores && trackScores.allTracks && trackScores.allTracks.length > 0
  const isPaid = userTier === 'paid'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-white to-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Your Practice Command Center
          </h1>
          <p className="text-lg text-gray-600">
            {hasQuizData && trackScores.topTrack
              ? `Building your ${trackScores.topTrack.name} practice`
              : 'Start by taking the 3-minute practice model assessment'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
        {!hasQuizData ? (
          <NoQuizState />
        ) : (
          <>
            {/* KPI Metrics Row - Proper 12-column grid */}
            <div className="grid grid-cols-12 gap-6 mb-8">
              <div className="col-span-12 sm:col-span-6 lg:col-span-3">
                <ComplianceRiskCard quizSummary={quizSummary} />
              </div>
              <div className="col-span-12 sm:col-span-6 lg:col-span-3">
                <RevenuePotentialCard trackScores={trackScores} quizSummary={quizSummary} />
              </div>
              <div className="col-span-12 sm:col-span-6 lg:col-span-3">
                <LaunchReadinessCard progress={progress} />
              </div>
              <div className="col-span-12 sm:col-span-6 lg:col-span-3">
                <AssessmentStatusCard hasQuizData={hasQuizData} trackScores={trackScores} />
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm mb-8">
              <div className="border-b border-gray-200 px-6">
                <nav className="flex gap-1 -mb-px overflow-x-auto">
                  <TabButton
                    active={activeTab === 'overview'}
                    onClick={() => setActiveTab('overview')}
                    icon={BarChart3}
                    label="Overview"
                  />
                  <TabButton
                    active={activeTab === 'practice-models'}
                    onClick={() => setActiveTab('practice-models')}
                    icon={Target}
                    label="Practice Models"
                  />
                  <TabButton
                    active={activeTab === 'learning-path'}
                    onClick={() => setActiveTab('learning-path')}
                    icon={GraduationCap}
                    label="Learning Path"
                  />
                  <TabButton
                    active={activeTab === 'revenue-lab'}
                    onClick={() => setActiveTab('revenue-lab')}
                    icon={DollarSign}
                    label="Revenue Lab"
                  />
                  <TabButton
                    active={activeTab === 'compliance'}
                    onClick={() => setActiveTab('compliance')}
                    icon={Shield}
                    label="Compliance Hub"
                  />
                  <TabButton
                    active={activeTab === 'templates'}
                    onClick={() => setActiveTab('templates')}
                    icon={FileText}
                    label="Templates"
                  />
                </nav>
              </div>

              <div className="p-6 min-h-[500px]">
                {/* Lazy load tabs - only render active tab to prevent unnecessary DB calls */}
                {activeTab === 'overview' && (
                  <OverviewTab
                    trackScores={trackScores}
                    quizSummary={quizSummary}
                    progress={progress}
                    justifications={justifications}
                    isPaid={isPaid}
                  />
                )}
                {activeTab === 'practice-models' && (
                  <PracticeModelsTab
                    trackScores={trackScores}
                    justifications={justifications}
                    isPaid={isPaid}
                  />
                )}
                {activeTab === 'learning-path' && (
                  <LearningPathTab 
                    isPaid={isPaid} 
                    progress={progress}
                    onUpgradeClick={() => setShowUpgradeModal(true)}
                  />
                )}
                {activeTab === 'revenue-lab' && (
                  <RevenueLabTab
                    trackScores={trackScores}
                    quizSummary={quizSummary}
                    isPaid={isPaid}
                    onUpgradeClick={() => setShowUpgradeModal(true)}
                  />
                )}
                {activeTab === 'compliance' && (
                  <ComplianceTab isPaid={isPaid} />
                )}
                {activeTab === 'templates' && (
                  <TemplatesTab isPaid={isPaid} />
                )}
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

// No Quiz State
function NoQuizState() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
      <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Get Your Personalized Blueprint</h2>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Take our 3-minute quiz to discover your ideal BCBA business track and unlock your personalized command center
      </p>
      <Link
        to="/quiz"
        className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition shadow-sm hover:shadow-md"
      >
        Start Assessment
        <ChevronRight className="w-5 h-5" />
      </Link>
    </div>
  )
}

// KPI Cards
function ComplianceRiskCard({ quizSummary }) {
  const riskLevel = 'medium'
  const riskColor = riskLevel === 'low' ? 'text-green-600 bg-green-100' : riskLevel === 'medium' ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'
  
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <Shield className="w-8 h-8 text-gray-400" />
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${riskColor}`}>
          {riskLevel.toUpperCase()}
        </div>
      </div>
      <h3 className="text-sm font-medium text-gray-600 mb-1">Compliance Risk</h3>
      <p className="text-2xl font-bold text-gray-900 mb-2">Medium Risk</p>
      <p className="text-xs text-gray-500">
        Complete Month 1 checklist to secure your practice
      </p>
    </div>
  )
}

function RevenuePotentialCard({ trackScores, quizSummary }) {
  const estimatedRevenue = trackScores?.topTrack?.name?.includes('Insurance') ? '$12,000' : '$8,500'
  
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
      <DollarSign className="w-8 h-8 text-gray-400 mb-3" />
      <h3 className="text-sm font-medium text-gray-600 mb-1">Revenue Potential</h3>
      <p className="text-2xl font-bold text-gray-900 mb-2">{estimatedRevenue}<span className="text-sm font-normal text-gray-500">/mo</span></p>
      <p className="text-xs text-gray-500">
        Based on your {trackScores?.topTrack?.name || 'selected'} model
      </p>
    </div>
  )
}

function LaunchReadinessCard({ progress }) {
  const readinessScore = progress.progressPercentage || 0
  
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
      <Rocket className="w-8 h-8 text-gray-400 mb-3" />
      <h3 className="text-sm font-medium text-gray-600 mb-1">Launch Readiness</h3>
      <p className="text-2xl font-bold text-gray-900 mb-2">{readinessScore}%</p>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all"
          style={{ width: `${readinessScore}%` }}
        />
      </div>
    </div>
  )
}

function AssessmentStatusCard({ hasQuizData, trackScores }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
      <CheckCircle2 className="w-8 h-8 text-green-500 mb-3" />
      <h3 className="text-sm font-medium text-gray-600 mb-1">Assessment Status</h3>
      <p className="text-2xl font-bold text-gray-900 mb-2">Complete</p>
      <Link
        to={trackScores?.topTrack ? `/track/${trackScores.topTrack.slug}` : '/quiz'}
        className="text-xs text-blue-600 hover:text-blue-700 font-medium"
      >
        View roadmap →
      </Link>
    </div>
  )
}

// Tab Button
function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
        active
          ? 'border-accent text-gray-900'
          : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  )
}

// Tab Content Components
function OverviewTab({ trackScores, quizSummary, progress, justifications, isPaid }) {
  const topThreeTracks = trackScores?.allTracks?.slice(0, 3) || []
  
  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Main content - 8 columns */}
      <div className="col-span-12 lg:col-span-8 space-y-8">
        {/* Next Best Action */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Your Next Best Step</h2>
          <div className="bg-accent bg-opacity-20 border border-accent rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-gray-900" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">Start the Foundations Course</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Learn the fundamentals of all 6 practice models and how to use Skool as your operating system (FREE)
                </p>
                <a
                  href="https://skool.com/aba/classroom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition text-sm"
                >
                  Start Course
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Top Track Matches */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Your Top Practice Models</h2>
          <div className="space-y-3">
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
                      <h3 className="font-semibold text-gray-900">{track.name}</h3>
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
      </div>

      {/* Sidebar - 4 columns */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        {/* Profile Summary */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Your Profile</h3>
          <div className="space-y-3">
            {quizSummary?.hoursPerWeek && (
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Time Available</p>
                  <p className="text-sm font-medium text-gray-900">{getHoursPerWeekLabel(quizSummary.hoursPerWeek)}</p>
                </div>
              </div>
            )}
            {quizSummary?.incomeGoal && (
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Income Goal</p>
                  <p className="text-sm font-medium text-gray-900">{getIncomeGoalLabel(quizSummary.incomeGoal)}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Progress */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Your Progress</h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Completion</span>
                <span className="text-lg font-bold text-gray-900">{progress.progressPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all"
                  style={{ width: `${progress.progressPercentage}%` }}
                />
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Milestones</p>
              <p className="text-2xl font-bold text-gray-900">{progress.completedMilestones?.length || 0}<span className="text-sm font-normal text-gray-500"> / 10</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PracticeModelsTab({ trackScores, justifications, isPaid }) {
  const allTracks = trackScores?.allTracks || []
  
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">All Practice Models</h2>
        <p className="text-gray-600">Compare all 6 BCBA practice models ranked by fit for your situation</p>
      </div>
      
      <div className="grid grid-cols-12 gap-4">
        {allTracks.map((track, index) => (
          <Link
            key={track.code}
            to={`/track/${track.slug}`}
            className="col-span-12 md:col-span-6 block border border-gray-200 rounded-xl p-6 hover:border-gray-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${
                index === 0 ? 'bg-accent text-gray-900' : 
                index === 1 ? 'bg-green-100 text-green-700' :
                index === 2 ? 'bg-blue-100 text-blue-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                #{index + 1}
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{track.name}</h3>
            {justifications[track.code] && (
              <p className="text-sm text-gray-600 mb-4">{justifications[track.code]}</p>
            )}
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                <div 
                  className="h-full bg-green-500 rounded-full transition-all"
                  style={{ width: `${track.percentage}%` }}
                />
              </div>
              <span className="text-sm font-bold text-gray-900">{track.percentage}%</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function LearningPathTab({ isPaid, progress, onUpgradeClick }) {
  const courses = [
    {
      id: 'foundations',
      title: 'ABA Monetization Foundations',
      description: 'Still need to brush up on ABA monetization? These tutorials show you everything you...',
      locked: false,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'FREE'
    },
    {
      id: 'pre-program',
      title: 'Pre-Program: Before You Start',
      description: 'How Build ABA works & what to expect.',
      locked: false,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'FREE'
    },
    {
      id: 'resource-library',
      title: 'Resource Library',
      description: 'Everything you need to build a successful BCBA-led business in half the time.',
      locked: !isPaid,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'PAID'
    },
    {
      id: 'month-1',
      title: 'Month 1',
      description: 'In-depth, thirty day roadmap + accountability to build your BCBA-led business.',
      locked: !isPaid,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'PAID'
    },
    {
      id: 'month-2',
      title: 'Month 2',
      description: 'Productizing systems, doubling down, and scaling. Only accessible after Month 1.',
      locked: !isPaid,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'PAID'
    },
    {
      id: 'month-3',
      title: 'Month 3',
      description: 'Hiring, automating sales, SOPs, and inbound funnels. Only accessible after Month 2.',
      locked: !isPaid,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'PAID'
    },
    {
      id: 'month-4',
      title: 'Month 4',
      description: 'Advanced scaling strategies and team building for established practices.',
      locked: !isPaid,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'PAID'
    },
    {
      id: 'month-5',
      title: 'Month 5',
      description: 'Revenue optimization and systematic growth for scaling BCBAs.',
      locked: !isPaid,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'PAID'
    },
    {
      id: 'month-6',
      title: 'Month 6',
      description: 'Long-term sustainability, leadership development, and practice management mastery.',
      locked: !isPaid,
      progress: 0,
      url: 'https://skool.com/aba/classroom',
      badge: 'PAID'
    }
  ]

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Learning Path</h2>
        <p className="text-gray-600">Complete courses in the Build ABA Skool classroom to master your practice model</p>
      </div>
      
      <div className="grid grid-cols-12 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="col-span-12 md:col-span-6 lg:col-span-4">
            <CourseCard course={course} onUpgradeClick={onUpgradeClick} />
          </div>
        ))}
      </div>
    </div>
  )
}

function CourseCard({ course, onUpgradeClick }) {
  const isLocked = course.locked
  
  if (isLocked) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden relative h-full flex flex-col">
        <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white text-2xl font-bold">
          {course.title.split(' ')[0]}
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-bold text-gray-900 text-lg">{course.title}</h3>
            <Lock className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" />
          </div>
          <p className="text-sm text-gray-600 mb-4">{course.description}</p>
          <div className="bg-gray-200 rounded-full h-2 mb-4">
            <div className="h-full bg-gray-400 rounded-full" style={{ width: '0%' }} />
          </div>
          <div className="mt-auto">
            <button 
              onClick={onUpgradeClick}
              className="w-full px-4 py-2 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Unlock with Membership
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <a
      href={course.url}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all group h-full flex flex-col"
    >
      <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white text-2xl font-bold relative">
        {course.title.split(' ')[0]}
        {course.badge && (
          <div className="absolute top-3 right-3 px-2 py-1 bg-accent text-gray-900 text-xs font-bold rounded">
            {course.badge}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-gray-900 text-lg">{course.title}</h3>
          <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-gray-600 flex-shrink-0 ml-2" />
        </div>
        <p className="text-sm text-gray-600 mb-4">{course.description}</p>
        <div className="bg-gray-200 rounded-full h-2 mb-4">
          <div className="h-full bg-green-500 rounded-full" style={{ width: `${course.progress}%` }} />
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">{course.progress}% Complete</span>
          <span className="text-blue-600 font-medium group-hover:text-blue-700">Continue →</span>
        </div>
      </div>
    </a>
  )
}

function RevenueLabTab({ trackScores, quizSummary, isPaid, onUpgradeClick }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Revenue Lab</h2>
        <p className="text-gray-600">Calculate your revenue potential and explore pricing strategies</p>
      </div>
      
      {/* Restore MRR Calculator */}
      <MRRCalculator 
        defaultTrackSlug={trackScores?.topTrack?.slug}
        defaultHours={convertHoursToNumber(quizSummary?.hoursPerWeek)}
        onUpgradeClick={onUpgradeClick}
        userTier={isPaid ? 'paid' : 'free'}
      />
    </div>
  )
}

function ComplianceTab({ isPaid }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Compliance Hub</h2>
        <p className="text-gray-600">Manage CEU tracking, compliance requirements, and audit defense</p>
      </div>
      
      {/* Restore functional compliance components in 12-column grid */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <CEUProgressWidget />
        </div>
        
        <div className="col-span-12 lg:col-span-4">
          <ComplianceSystem />
        </div>
        
        <div className="col-span-12 lg:col-span-4">
          <AuditDefenseToolkit />
        </div>
      </div>
    </div>
  )
}

function TemplatesTab({ isPaid }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Templates & Resources</h2>
        <p className="text-gray-600">Access done-for-you templates and business systems</p>
      </div>
      
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-900 mb-2">Template Library</h3>
        <p className="text-gray-600 mb-4">
          {isPaid 
            ? 'Browse 67+ BCBA-compliant templates for client agreements, marketing, and operations'
            : 'Unlock 67+ BCBA-compliant templates with paid membership'
          }
        </p>
        {isPaid ? (
          <Link
            to="/templates"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition"
          >
            Browse Templates
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-500 font-medium rounded-lg cursor-not-allowed">
            <Lock className="w-4 h-4" />
            Unlock with Membership
          </button>
        )}
      </div>
    </div>
  )
}
