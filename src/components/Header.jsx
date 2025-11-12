import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, User, LogOut, Crown } from 'lucide-react'
import NavItem from './NavItem'
import RevenueTracksDropdown from './RevenueTracksDropdown'
import BusinessIdeasDropdown from './BusinessIdeasDropdown'
import { useAuth } from '../contexts/AuthContext'
import SignupModal from './SignupModal'
import SignInModal from './SignInModal'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [showSigninModal, setShowSigninModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { user, profile, userTier, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    setShowUserMenu(false)
  }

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

            {user ? (
              <div className="relative ml-4">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition"
                >
                  <User className="w-5 h-5 text-gray-700" />
                  <span className="text-sm font-medium text-gray-900">
                    {profile?.full_name || user.email?.split('@')[0] || 'Account'}
                  </span>
                  {userTier === 'paid' && (
                    <Crown className="w-4 h-4 text-yellow-600" />
                  )}
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{profile?.full_name || 'User'}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                      <div className="mt-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          userTier === 'paid' 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {userTier === 'paid' ? (
                            <>
                              <Crown className="w-3 h-3 mr-1" />
                              Premium Member
                            </>
                          ) : (
                            'Free Tier'
                          )}
                        </span>
                      </div>
                    </div>
                    
                    <Link
                      to="/dashboard"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Dashboard
                    </Link>
                    
                    {userTier === 'free' && (
                      <Link
                        to="/pricing"
                        className="block px-4 py-2 text-sm text-accent hover:bg-gray-50 font-medium"
                        onClick={() => setShowUserMenu(false)}
                      >
                        Upgrade to Premium
                      </Link>
                    )}
                    
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 flex items-center"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-4">
                <button 
                  onClick={() => setShowSigninModal(true)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => setShowSignupModal(true)}
                  className="bg-accent text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-accent-dark transition shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  Sign Up
                </button>
              </div>
            )}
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
            
            {user ? (
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <Link
                  to="/dashboard"
                  className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleSignOut()
                    setMobileMenuOpen(false)
                  }}
                  className="w-full text-left px-4 py-2.5 text-red-600 hover:bg-gray-50 rounded-lg"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <button 
                  onClick={() => {
                    setShowSigninModal(true)
                    setMobileMenuOpen(false)
                  }}
                  className="w-full px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => {
                    setShowSignupModal(true)
                    setMobileMenuOpen(false)
                  }}
                  className="w-full bg-accent text-gray-900 px-4 py-2.5 rounded-lg font-semibold hover:bg-accent-dark transition"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </nav>
      
      <SignupModal 
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        featureName="Build ABA"
        onSignInClick={() => setShowSigninModal(true)}
      />
      
      <SignInModal 
        isOpen={showSigninModal}
        onClose={() => setShowSigninModal(false)}
        onSignUpClick={() => setShowSignupModal(true)}
      />
    </header>
  )
}
