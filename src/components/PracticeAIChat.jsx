import { useState, useEffect } from 'react'
import { Lock, Send, Sparkles } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { sendChatMessage, getChatHistory } from '../lib/db/practiceAIChat'

const POPULAR_QUESTIONS = [
  'What are the LLC formation requirements in my state?',
  'How do I get business insurance as a BCBA?',
  'What banking setup do I need for my practice?',
  'Which licenses do I need to start?',
  'How long does the setup process take?',
  'What compliance steps are most critical?',
]

export default function PracticeAIChat() {
  const { user, userTier } = useAuth()
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [chatId, setChatId] = useState(null)
  const isPremium = userTier === 'paid'

  // Load chat history for premium users
  useEffect(() => {
    if (isPremium && user) {
      loadChatHistory()
    }
  }, [isPremium, user])

  const loadChatHistory = async () => {
    try {
      const history = await getChatHistory(user.id)
      if (history && history.messages) {
        setMessages(history.messages)
        setChatId(history.id)
      }
    } catch (error) {
      console.error('Failed to load chat history:', error)
    }
  }

  const handleSendMessage = async (messageText = inputValue) => {
    if (!messageText.trim() || isLoading) return

    const userMessage = { role: 'user', content: messageText }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const response = await sendChatMessage(messageText, chatId)
      
      const assistantMessage = { role: 'assistant', content: response.message }
      setMessages(prev => [...prev, assistantMessage])
      
      if (!chatId) {
        setChatId(response.chatId)
      }
    } catch (error) {
      console.error('Error sending message:', error)
      
      if (error.message === 'PREMIUM_REQUIRED') {
        const errorMessage = {
          role: 'assistant',
          content: 'This feature requires a premium membership. Please upgrade to continue chatting with your Practice Launch AI Assistant.',
        }
        setMessages(prev => [...prev, errorMessage])
      } else {
        const errorMessage = {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        }
        setMessages(prev => [...prev, errorMessage])
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuestionClick = (question) => {
    if (isPremium) {
      handleSendMessage(question)
    }
  }

  // FREE USER VIEW - Locked State
  if (!isPremium) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          {/* Header */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              Practice Launch AI Assistant
            </h2>
          </div>
          
          <p className="text-gray-600 mb-6">
            Get instant, personalized answers about LLC formation, state compliance, insurance, banking, and more
          </p>

          {/* Popular Questions Preview */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-500 mb-3">POPULAR QUESTIONS</p>
            <div className="grid md:grid-cols-2 gap-3">
              {POPULAR_QUESTIONS.slice(0, 4).map((question, index) => (
                <button
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-700 text-left opacity-60 cursor-not-allowed relative"
                >
                  {question}
                  <Lock className="w-3 h-3 absolute top-2 right-2 text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Upgrade CTA */}
          <div className="bg-white rounded-lg border-2 border-blue-200 p-6 mb-4">
            <Lock className="w-12 h-12 mx-auto mb-3 text-blue-600" />
            <p className="text-gray-900 font-semibold mb-2">
              Premium Feature
            </p>
            <p className="text-sm text-gray-600 mb-4">
              Upgrade to get unlimited access to your AI practice advisor with personalized guidance for your state and practice model
            </p>
            <a
              href="https://skool.com/buildaba"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Upgrade to Premium
            </a>
          </div>

          <p className="text-xs text-gray-500">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Powered by Build ABA AI Assistant
            </span>
          </p>
        </div>
      </div>
    )
  }

  // PREMIUM USER VIEW - Full Chat Interface
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-gray-200">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">
              Get Instant Answers
            </h2>
          </div>
          <p className="text-sm text-gray-600">
            Ask anything about your practice launch
          </p>
        </div>

        {/* Chat Messages */}
        {messages.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4 max-h-96 overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}
              >
                <div
                  className={`inline-block max-w-[80%] p-3 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="text-left">
                <div className="inline-block bg-gray-100 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Input Area */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask anything..."
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Popular Questions */}
        {messages.length === 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 mb-3 text-center">
              POPULAR QUESTIONS
            </p>
            <div className="grid md:grid-cols-2 gap-2">
              {POPULAR_QUESTIONS.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuestionClick(question)}
                  className="bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-700 text-left hover:bg-gray-50 hover:border-blue-300 transition"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <p className="text-xs text-gray-500 text-center mt-4">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Powered by Build ABA AI Assistant
          </span>
        </p>
      </div>
    </div>
  )
}
