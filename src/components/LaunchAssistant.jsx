import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  ChevronDown, 
  ChevronRight, 
  Lock,
  Building2, 
  CreditCard, 
  Shield, 
  FileCheck, 
  Video
} from 'lucide-react'
import { getPracticeSetupProfile, getComplianceContent } from '../lib/db/launchAssistant'
import { useAuth } from '../contexts/AuthContext'

const CATEGORY_ICONS = {
  llc_formation: Building2,
  banking: CreditCard,
  insurance: Shield,
  licensing: FileCheck,
  telehealth: Video
}

const CATEGORY_TITLES = {
  llc_formation: 'LLC Formation',
  banking: 'Business Banking',
  insurance: 'Insurance Coverage',
  licensing: 'BCBA Licensing',
  telehealth: 'Telehealth Setup'
}

export default function LaunchAssistant() {
  const { user, profile } = useAuth()
  const [setupProfile, setSetupProfile] = useState(null)
  const [complianceData, setComplianceData] = useState({})
  const [expandedCategory, setExpandedCategory] = useState(null)
  const [loading, setLoading] = useState(true)

  const userState = profile?.quiz_responses?.state || profile?.state || 'FL'
  const userTier = profile?.membership?.tier || 'free'

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        if (user) {
          const data = await getPracticeSetupProfile(user.id)
          setSetupProfile(data)
        }

        const categories = ['llc_formation', 'banking', 'insurance', 'licensing', 'telehealth']
        const contentPromises = categories.map(cat => getComplianceContent(userState, cat))
        const results = await Promise.allSettled(contentPromises)
        
        const dataMap = {}
        results.forEach((result, idx) => {
          if (result.status === 'fulfilled' && result.value) {
            dataMap[categories[idx]] = result.value
          } else if (result.status === 'rejected') {
            console.warn(`Could not load ${categories[idx]} content for ${userState}:`, result.reason?.message || result.reason)
          }
        })
        
        setComplianceData(dataMap)
      } catch (error) {
        console.error('Error loading launch assistant data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user, userState])

  const getCategoryProgress = (category) => {
    const categoryData = complianceData[category]
    if (!categoryData?.content_json?.steps) return { completed: 0, total: 0, percent: 0 }
    
    const total = categoryData.content_json.steps.length
    const completed = categoryData.content_json.steps.filter(step => 
      setupProfile?.completed_steps?.includes(step.id)
    ).length
    
    return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 }
  }

  const getTotalProgress = () => {
    let totalSteps = 0
    let completedSteps = 0

    Object.values(complianceData).forEach(category => {
      if (category?.content_json?.steps) {
        const steps = category.content_json.steps
        totalSteps += steps.length
        completedSteps += steps.filter(step => 
          setupProfile?.completed_steps?.includes(step.id)
        ).length
      }
    })

    return { 
      completed: completedSteps, 
      total: totalSteps, 
      percent: totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0 
    }
  }

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category)
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
          <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
        </div>
      </div>
    )
  }

  const totalProgress = getTotalProgress()
  const categories = ['llc_formation', 'banking', 'insurance', 'licensing', 'telehealth']

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-1">Practice Launch Assistant</h3>
        <p className="text-xs text-gray-500 mb-3">{userState} Setup Checklist</p>
        
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">Your Progress</span>
            <span className="font-semibold text-yellow-600">{totalProgress.percent}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-yellow-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${totalProgress.percent}%` }}
            />
          </div>
          <p className="text-xs text-gray-500">
            {totalProgress.completed} of {totalProgress.total} steps completed
          </p>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {categories.map(category => {
          const Icon = CATEGORY_ICONS[category]
          const progress = getCategoryProgress(category)
          const isExpanded = expandedCategory === category
          const hasAffiliateLinks = complianceData[category]?.affiliate_links && 
                                     Object.keys(complianceData[category].affiliate_links).length > 0

          return (
            <div key={category}>
              <button
                onClick={() => toggleCategory(category)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="text-sm font-medium text-gray-900 mb-0.5">
                      {CATEGORY_TITLES[category]}
                    </div>
                    <div className="text-xs text-gray-500">
                      {progress.completed} of {progress.total} completed
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-600">{progress.percent}%</span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-3 bg-gray-50">
                  {hasAffiliateLinks && userTier !== 'paid' && (
                    <div className="flex items-start gap-2 p-2.5 bg-white border border-gray-200 rounded-lg mb-2">
                      <Lock className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-600 leading-relaxed">
                          Upgrade to access curated partner recommendations with exclusive discounts
                        </p>
                      </div>
                    </div>
                  )}
                  <Link
                    to="/launch-assistant"
                    className="block w-full px-3 py-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 text-xs font-medium rounded-lg transition-colors text-center"
                  >
                    View Full Checklist
                  </Link>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
