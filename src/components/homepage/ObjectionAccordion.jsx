import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const objections = [
  {
    question: "What if I hate selling?",
    answer: "You don't need to cold call anyone. We teach warm referral scripts, partnership strategies with schools/clinics, and content marketing that brings clients to you. Most BCBAs get their first 3 clients through existing professional relationships."
  },
  {
    question: "Do I need an LLC and insurance first?",
    answer: "No. You can start with your existing BCBA credentials and professional liability insurance. We walk you through business setup step-by-step only when you're ready to formalize. Many BCBAs start as sole proprietors and upgrade later."
  },
  {
    question: "Will I have to quit my job?",
    answer: "Absolutely not. Most BCBAs start part-time with just 5-10 hours per week. Keep your W-2 stability while building your practice. Only transition full-time once you consistently hit your income replacement target."
  },
  {
    question: "What about BACB compliance and ethics?",
    answer: "Every template, script, and workflow is reviewed for BACB ethics alignment. We include supervision documentation, informed consent forms, and billing guardrails. Your certification safety is our top priority."
  }
]

export default function ObjectionAccordion() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="space-y-3">
      {objections.map((item, index) => (
        <div 
          key={index}
          className="border border-gray-200 rounded-lg overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition"
          >
            <span className="font-semibold text-gray-900">{item.question}</span>
            <ChevronDown 
              className={`w-5 h-5 text-gray-500 transition-transform ${
                openIndex === index ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="px-5 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-gray-700">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
