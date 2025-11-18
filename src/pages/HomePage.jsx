import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { tracks } from '../data/tracks'
import { templatesManifest } from '../data/templates/manifest'
import { TOOLKIT_CATEGORIES } from '../data/practiceToolkitData'
import { CheckCircle2, Clock, Zap, Lock, ChevronRight, ArrowRight } from 'lucide-react'
import ExitIntentPopup from '../components/ExitIntentPopup'
import SignupModal from '../components/SignupModal'
import heroImage from '@assets/images/hero-roadmap.png'

export default function HomePage() {
  const navigate = useNavigate()
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [signupContext, setSignupContext] = useState('') // 'models', 'toolkit', or ''

  const parentCoachingTrack = tracks.find(t => t.slug === 'parent-coaching')
  const otherTracks = tracks.filter(t => t.slug !== 'parent-coaching')
  const featuredTemplates = templatesManifest.slice(0, 6)

  const handleModelCardClick = (trackSlug) => {
    if (trackSlug === 'parent-coaching') {
      // Parent coaching is public
      navigate(`/track/${trackSlug}`)
    } else {
      // Other models require signup
      setSignupContext('models')
      setShowSignupModal(true)
    }
  }

  const handleToolkitClick = () => {
    setSignupContext('toolkit')
    setShowSignupModal(true)
  }

  return (
    <div className="min-h-screen">
      <ExitIntentPopup />
      
      {/* Hero Section */}
      <section className="bg-white py-16 md:py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 leading-tight">
                Find Your Path to Independent BCBA Practice
              </h1>
              
              <p className="text-lg text-gray-600 mb-6">
                Take our 3-minute assessment to discover which practice model fits your goals, timeline, and budget.
              </p>
              
              <div className="space-y-2 mb-8 text-base text-gray-700">
                <p className="flex items-start gap-2">
                  <span className="font-medium text-gray-900">Unsure if private practice is right for you?</span>
                  <span className="text-gray-400">→</span>
                  <span>This helps you <strong>decide</strong>.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="font-medium text-gray-900">Have a practice model in mind?</span>
                  <span className="text-gray-400">→</span>
                  <span>This helps you <strong>launch</strong>.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="font-medium text-gray-900">Already running a business?</span>
                  <span className="text-gray-400">→</span>
                  <span>This helps you <strong>scale</strong>.</span>
                </p>
              </div>

              <div className="mb-6">
                <Link 
                  to="/quiz/start" 
                  className="inline-block bg-[#f8d481] text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#f5c961] transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200"
                >
                  Get My Personalized Practice Roadmap
                </Link>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="font-medium">Free</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Zap className="w-4 h-4 text-yellow-600" />
                  <span className="font-medium">Instant Results</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-purple-600" />
                  <span className="font-medium">Takes 3 Minutes</span>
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

      {/* Featured Demo: Parent Coaching Dashboard */}
      {parentCoachingTrack && (
        <section className="py-16 bg-gray-50 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <div className="inline-block px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full mb-4">
                Free Access
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Explore a Complete Practice Model Dashboard
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                See exactly what you'll get for each practice model. This Parent Coaching dashboard shows revenue projections, market demand, and everything you need to launch.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
              <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-200">
                <span className="text-4xl">{parentCoachingTrack.iconEmoji}</span>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{parentCoachingTrack.name}</h3>
                  <p className="text-gray-700">{parentCoachingTrack.heroDescription}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className={`inline-block px-3 py-1 rounded text-sm font-medium ${
                      parentCoachingTrack.isClinical 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {parentCoachingTrack.isClinical ? 'Clinical' : 'Non-Clinical'}
                    </span>
                    <span className="text-sm text-gray-600">
                      Revenue: <strong>{parentCoachingTrack.revenueRangeDisplay}</strong>
                    </span>
                    <span className="text-sm text-gray-600">
                      Time to Revenue: <strong>{parentCoachingTrack.timeToRevenue}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to="/track/parent-coaching"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition"
              >
                View Full Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Want to compare all 6 practice models?</strong> Sign up free to see personalized recommendations based on your goals and constraints.
                </p>
                <button
                  onClick={() => {
                    setSignupContext('models')
                    setShowSignupModal(true)
                  }}
                  className="mt-2 text-sm font-semibold text-blue-800 hover:underline"
                >
                  Compare All Models →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Practice Model Database */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Six Proven Practice Models
            </h2>
            <p className="text-lg text-gray-600">
              Each model comes with detailed revenue projections, market analysis, and implementation roadmaps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherTracks.map(track => (
              <button
                key={track.id}
                onClick={() => handleModelCardClick(track.slug)}
                className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition text-left"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-3xl">{track.iconEmoji}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{track.name}</h3>
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      track.isClinical 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {track.isClinical ? 'Clinical' : 'Non-Clinical'}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{track.description}</p>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Overall Fit</span>
                    <span className="font-semibold text-gray-900">{track.overallFitScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Revenue Range</span>
                    <span className="font-medium text-gray-900">{track.revenueRangeDisplay}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time to Revenue</span>
                    <span className="font-medium text-gray-900">{track.timeToRevenue}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-accent text-sm font-medium">
                    Find Out More
                  </span>
                  <ChevronRight className="w-4 h-4 text-accent" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Launch Toolkit Teaser */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Practice Launch Toolkit
            </h2>
            <p className="text-lg text-gray-600">
              22 actionable steps across 5 essential categories to launch your practice
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4 mb-8">
            {TOOLKIT_CATEGORIES.map(category => (
              <div
                key={category.id}
                className="bg-white border border-gray-200 rounded-lg p-4 text-center"
              >
                <div className="text-3xl mb-2">
                  {category.icon === 'building' && '🏢'}
                  {category.icon === 'credit-card' && '💳'}
                  {category.icon === 'shield' && '🛡️'}
                  {category.icon === 'user-check' && '✅'}
                  {category.icon === 'monitor' && '💻'}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 text-sm">{category.title}</h3>
                <p className="text-xs text-gray-600">{category.steps.length} steps</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-gray-700 mb-4">
              Get state-specific compliance checklists, recommended vendors, and step-by-step implementation guides
            </p>
            <button
              onClick={handleToolkitClick}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition"
            >
              Sign Up to Access Toolkit
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Template Library Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Professional Templates
              </h2>
              <p className="text-lg text-gray-600">
                Browse {templatesManifest.length}+ templates to launch and grow your practice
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTemplates.map(template => (
              <div
                key={template.id}
                className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">📄</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    Premium
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {template.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {template.previewContent}
                </p>

                <Link
                  to="/pricing"
                  className="inline-block px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded hover:bg-gray-50 transition"
                >
                  Upgrade to Download
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Premium Features
            </h2>
            <p className="text-lg text-gray-600">
              Advanced tools for compliance, audit defense, and professional development
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🗂️</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
                  Members Only
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Compliance Operating System
              </h3>
              <p className="text-gray-600 mb-4">
                Hierarchical compliance framework with state-specific requirements, audit checklists, and risk assessments
              </p>
              <Link
                to="/pricing"
                className="text-accent font-semibold hover:underline flex items-center gap-1"
              >
                Learn More
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🛡️</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
                  Members Only
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Audit Defense Toolkit
              </h3>
              <p className="text-gray-600 mb-4">
                Prepare for BACB ethics complaints with evidence checklists, documentation guides, and response templates
              </p>
              <Link
                to="/pricing"
                className="text-accent font-semibold hover:underline flex items-center gap-1"
              >
                Learn More
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🎓</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
                  Members Only
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Advanced CEU Features
              </h3>
              <p className="text-gray-600 mb-4">
                Certificate vault, automatic audit packet generation, and compliance tracking for BACB recertification
              </p>
              <Link
                to="/pricing"
                className="text-accent font-semibold hover:underline flex items-center gap-1"
              >
                Learn More
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SignupModal 
        isOpen={showSignupModal}
        onClose={() => {
          setShowSignupModal(false)
          setSignupContext('')
        }}
        featureName={signupContext === 'models' ? 'Practice Model Comparison' : signupContext === 'toolkit' ? 'Practice Launch Toolkit' : 'Build ABA'}
      />
    </div>
  )
}
