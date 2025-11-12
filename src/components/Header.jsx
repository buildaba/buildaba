import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import NavItem from './NavItem'
import RevenueTracksDropdown from './RevenueTracksDropdown'
import BusinessIdeasDropdown from './BusinessIdeasDropdown'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-gray-900 font-bold text-xl">BA</span>
              </div>
              <span className="font-bold text-xl text-gray-900">Build ABA</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            <NavItem 
              label="Revenue Tracks" 
              dropdown={<RevenueTracksDropdown />}
            />
            
            <NavItem 
              label="Business Ideas" 
              dropdown={<BusinessIdeasDropdown />}
            />

            <Link 
              to="/templates" 
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all"
            >
              Templates
            </Link>

            <Link 
              to="/tools" 
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all"
            >
              Tools
            </Link>

            <Link 
              to="/quiz" 
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all"
            >
              Track Finder
            </Link>

            <Link 
              to="/pricing" 
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all"
            >
              Pricing
            </Link>

            <button className="ml-4 bg-accent text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-accent-dark transition shadow-sm hover:shadow-md hover:-translate-y-0.5">
              Sign In
            </button>
          </div>

          <button 
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-gray-100">
            <Link 
              to="/tracks" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Revenue Tracks
            </Link>
            <Link 
              to="/templates" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Templates
            </Link>
            <Link 
              to="/tools" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tools
            </Link>
            <Link 
              to="/quiz" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Track Finder
            </Link>
            <Link 
              to="/pricing" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <button className="w-full bg-accent text-gray-900 px-4 py-2.5 rounded-lg font-semibold hover:bg-accent-dark transition">
              Sign In
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
