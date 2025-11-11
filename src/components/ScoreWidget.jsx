export default function ScoreWidget({ title, score, description }) {
  const percentage = (score / 10) * 100
  const getColor = (score) => {
    if (score >= 8) return 'text-nonclinical'
    if (score >= 6) return 'text-secondary'
    return 'text-clinical'
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 cursor-pointer">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{title}</h3>
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="#E5E7EB"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${percentage * 2.51} 251`}
              className={getColor(score)}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-3xl font-bold ${getColor(score)}`}>{score}</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 text-center">{description}</p>
    </div>
  )
}
