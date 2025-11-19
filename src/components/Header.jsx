import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  User,
  LogOut,
  Crown,
  ExternalLink,
  Settings,
  CreditCard,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import SignupModal from "./SignupModal";
import SignInModal from "./SignInModal";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showSigninModal, setShowSigninModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, profile, userTier, signOut } = useAuth();
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
    setShowUserMenu(false);
  };

  const isActive = (path) => location.pathname === path;

  // Navigation links based on user state
  const getNavLinks = () => {
    if (!user) {
      // Anonymous users see marketing/content pages
      return [
        { label: "Features", path: "/features" },
        { label: "Tools", path: "/tools" },
        { label: "Templates", path: "/templates" },
        { label: "Pricing", path: "/pricing" },
      ];
    } else if (userTier === "paid") {
      // Paid users get Community access
      return [
        { label: "Dashboard", path: "/dashboard" },
        {
          label: "Community",
          path: "https://skool.com/aba",
          external: true,
        },
        { label: "Tools", path: "/tools" },
        { label: "Templates", path: "/templates" },
      ];
    } else {
      // Free users see app pages
      return [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Tools", path: "/tools" },
        { label: "Templates", path: "/templates" },
      ];
    }
  };

  const navLinks = getNavLinks();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/assets/build-aba-logo.png"
                alt="Build ABA"
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
            {navLinks.map((link) => {
              if (link.external) {
                return (
                  <a
                    key={link.label}
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative px-4 py-5 text-[15px] font-medium text-gray-700 hover:text-gray-900 transition-colors group"
                  >
                    <span className="flex items-center gap-1.5">
                      {link.label}
                      <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                );
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-5 text-[15px] font-medium text-gray-700 hover:text-gray-900 transition-colors group"
                >
                  {link.label}
                  {isActive(link.path) && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900" />
                  )}
                  {!isActive(link.path) && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Side - Auth & CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {/* Upgrade Button (Free Users Only) */}
                {userTier === "free" && (
                  <Link
                    to="/pricing"
                    className="flex items-center gap-2 px-4 py-2 text-[15px] font-semibold bg-accent text-gray-900 rounded-lg hover:bg-yellow-500 transition"
                  >
                    <Sparkles className="w-4 h-4" />
                    Join Program
                  </Link>
                )}

                {/* Premium Badge (Paid Users Only) */}
                {userTier === "paid" && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <Crown className="w-4 h-4 text-yellow-600" />
                    <span className="text-[14px] font-semibold text-yellow-800">
                      Premium
                    </span>
                  </div>
                )}

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 rounded-lg transition"
                  >
                    <User className="w-5 h-5 text-gray-600" />
                    <span className="text-[15px] font-medium text-gray-900">
                      {profile?.full_name ||
                        user.email?.split("@")[0] ||
                        "Account"}
                    </span>
                  </button>

                  {showUserMenu && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowUserMenu(false)}
                      />
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-medium text-gray-900">
                            {profile?.full_name || "User"}
                          </p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                          <div className="mt-2">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                userTier === "paid"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {userTier === "paid" ? (
                                <>
                                  <Crown className="w-3 h-3 mr-1" />
                                  Premium Member
                                </>
                              ) : (
                                "Free Tier"
                              )}
                            </span>
                          </div>
                        </div>

                        <Link
                          to="/settings"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <Settings className="w-4 h-4 mr-2" />
                          Account Settings
                        </Link>

                        {userTier === "paid" && (
                          <a
                            href="https://skool.com/aba"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <CreditCard className="w-4 h-4 mr-2" />
                            Billing & Membership
                          </a>
                        )}

                        <button
                          onClick={handleSignOut}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 flex items-center"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Sign Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-[15px] font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/quiz/start"
                  className="px-4 py-2 text-[15px] font-semibold bg-[#f8d481] text-gray-900 rounded-lg hover:bg-[#f5c961] transition shadow-lg hover:shadow-xl"
                >
                  Start Free Assessment
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 p-2 -mr-2 hover:bg-gray-50 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-gray-100 animate-fade-in">
            {/* Navigation Links */}
            {navLinks.map((link) => {
              if (link.external) {
                return (
                  <a
                    key={link.label}
                    href={link.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3.5 text-base text-gray-700 hover:bg-gray-50 active:bg-gray-100 rounded-lg font-medium transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-4 h-4 opacity-60" />
                  </a>
                );
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block px-4 py-3.5 text-base text-gray-700 hover:bg-gray-50 active:bg-gray-100 rounded-lg font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}

            {user ? (
              <div className="space-y-2 pt-3 border-t border-gray-100 mt-3">
                {userTier === "free" && (
                  <Link
                    to="/pricing"
                    className="flex items-center justify-center gap-2 px-4 py-3.5 bg-accent text-gray-900 hover:bg-yellow-500 active:bg-yellow-600 rounded-lg font-semibold transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Sparkles className="w-5 h-5" />
                    Join 90-Day Program
                  </Link>
                )}

                {userTier === "paid" && (
                  <div className="flex items-center justify-center gap-2 px-4 py-3.5 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <Crown className="w-5 h-5 text-yellow-600" />
                    <span className="text-base font-semibold text-yellow-800">
                      Premium Member
                    </span>
                  </div>
                )}

                <Link
                  to="/settings"
                  className="block px-4 py-3.5 text-base text-gray-700 hover:bg-gray-50 active:bg-gray-100 rounded-lg font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Account Settings
                </Link>

                {userTier === "paid" && (
                  <a
                    href="https://skool.com/aba"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3.5 text-base text-gray-700 hover:bg-gray-50 active:bg-gray-100 rounded-lg font-medium transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Billing & Membership
                  </a>
                )}

                <button
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-3.5 text-base text-red-600 hover:bg-red-50 active:bg-red-100 rounded-lg font-medium transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-2 pt-3 border-t border-gray-100 mt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full px-4 py-3.5 text-base text-gray-700 hover:bg-gray-50 active:bg-gray-100 rounded-lg font-medium text-center transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/quiz/start"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full bg-[#f8d481] text-gray-900 px-4 py-3.5 rounded-lg font-semibold hover:bg-[#f5c961] active:bg-[#f5c961] transition-colors text-center shadow-lg"
                >
                  Start Free Assessment
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        featureName="Build ABA"
        onSignInClick={() => {
          setShowSignupModal(false);
          setShowSigninModal(true);
        }}
      />

      <SignInModal
        isOpen={showSigninModal}
        onClose={() => setShowSigninModal(false)}
        onSignUpClick={() => {
          setShowSigninModal(false);
          setShowSignupModal(true);
        }}
      />
    </header>
  );
}
