import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">BA</span>
              </div>
              <span className="font-bold text-xl text-gray-900">Build ABA</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/tracks" className="text-gray-700 hover:text-primary transition">
              Revenue Tracks
            </Link>
            <Link to="/quiz" className="text-gray-700 hover:text-primary transition">
              Track Finder
            </Link>
            <Link to="/pricing" className="text-gray-700 hover:text-primary transition">
              Pricing
            </Link>
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition">
              Sign In
            </button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link to="/tracks" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
              Revenue Tracks
            </Link>
            <Link to="/quiz" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
              Track Finder
            </Link>
            <Link to="/pricing" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
              Pricing
            </Link>
            <button className="w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition">
              Sign In
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
