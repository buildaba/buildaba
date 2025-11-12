import { Link } from 'react-router-dom'
import { Clock, DollarSign, Zap } from 'lucide-react'

const trackPreviews = [
  {
    name: 'Parent/Caregiver Coaching',
    slug: 'parent-coaching',
    clientFee: '$150-300/session',
    startToRevenue: '2-4 weeks',
    idealFor: '5-10 hours/week',
    emoji: '👨‍👩‍👧'
  },
  {
    name: 'Educator Professional Development',
    slug: 'educator-development',
    clientFee: '$200-500/workshop',
    startToRevenue: '3-6 weeks',
    idealFor: '5-15 hours/week',
    emoji: '🎓'
  },
  {
    name: 'OBM/Clinic Consulting',
    slug: 'obm-consulting',
    clientFee: '$2,000-5,000/month',
    startToRevenue: '6-12 weeks',
    idealFor: '15-25 hours/week',
    emoji: '📊'
  },
  {
    name: 'Clinical Therapy',
    slug: 'clinical-therapy',
    clientFee: '$100-180/hour',
    startToRevenue: '4-8 weeks',
    idealFor: '10-30 hours/week',
    emoji: '🧩'
  },
  {
    name: 'Clinical Supervision',
    slug: 'supervision',
    clientFee: '$75-150/hour',
    startToRevenue: '2-6 weeks',
    idealFor: '5-20 hours/week',
    emoji: '👥'
  },
  {
    name: 'Assessment Services',
    slug: 'assessment-services',
    clientFee: '$800-2,000/assessment',
    startToRevenue: '6-10 weeks',
    idealFor: '10-25 hours/week',
    emoji: '📋'
  }
]

export default function TrackPreviewTiles() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {trackPreviews.map(track => (
        <Link
          key={track.slug}
          to={`/track/${track.slug}`}
          className="bg-white border border-gray-200 rounded-xl p-5 hover:border-accent hover:shadow-md transition group"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{track.emoji}</span>
            <h3 className="font-semibold text-gray-900 group-hover:text-accent transition">
              {track.name}
            </h3>
          </div>
          
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-green-600" />
              <span className="text-gray-600">Avg client fee:</span>
              <span className="font-semibold text-gray-900">{track.clientFee}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-gray-600">Start-to-revenue:</span>
              <span className="font-semibold text-gray-900">{track.startToRevenue}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-purple-600" />
              <span className="text-gray-600">Ideal for:</span>
              <span className="font-semibold text-gray-900">{track.idealFor}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
