import { CheckCircle2 } from 'lucide-react'

export default function QuizPreview() {
  const questions = [
    'What stage is your business idea in?',
    'How many hours per week can you commit?',
    'What\'s your starting budget?'
  ]

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
      <p className="text-sm font-semibold text-gray-900 mb-3">Quiz Preview:</p>
      <div className="space-y-2">
        {questions.map((question, index) => (
          <div key={index} className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">{question}</p>
          </div>
        ))}
        <p className="text-sm text-gray-500 italic mt-3">+ 4 more personalized questions</p>
      </div>
    </div>
  )
}
