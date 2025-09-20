import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Heart, Menu, X, User, LogOut, Settings, PawPrint } from 'lucide-react'
import AuthModal from './AuthModal'

const Layout = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth()
  const location = useLocation()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const navigation = [
    { name: 'Browse Pets', href: '/browse' },
    { name: 'My Applications', href: '/applications', requiresAuth: true },
    { name: 'Trial Fosters', href: '/trial-fosters', requiresAuth: true },
  ]

  const shelterNavigation = [
    { name: 'Dashboard', href: '/shelter/dashboard' },
    { name: 'Manage Pets', href: '/shelter/pets' },
    { name: 'Applications', href: '/shelter/applications' },
  ]

  const openAuthModal = (mode) => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <PawPrint className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text">HomeTailor Pets</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                (!item.requiresAuth || isAuthenticated) && (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                      location.pathname === item.href
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-muted hover:text-text'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              ))}
              
              {user?.userType === 'shelter' && (
                <>
                  <div className="h-6 w-px bg-gray-200" />
                  {shelterNavigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                        location.pathname === item.href
                          ? 'text-primary border-b-2 border-primary'
                          : 'text-muted hover:text-text'
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </>
              )}
            </nav>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 text-sm text-muted hover:text-text transition-colors duration-150"
                  >
                    <User className="h-5 w-5" />
                    <span>{user.firstName}</span>
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-surface rounded-lg shadow-card border border-gray-100 py-1 z-50">
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-sm text-text hover:bg-gray-50"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        Profile Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center px-4 py-2 text-sm text-text hover:bg-gray-50"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => openAuthModal('login')}
                    className="text-sm font-medium text-muted hover:text-text transition-colors duration-150"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => openAuthModal('register')}
                    className="btn-primary text-sm"
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-muted hover:text-text transition-colors duration-150"
            >
              {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-100 bg-surface">
            <div className="px-4 py-3 space-y-3">
              {navigation.map((item) => (
                (!item.requiresAuth || isAuthenticated) && (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block px-3 py-2 text-base font-medium transition-colors duration-150 ${
                      location.pathname === item.href
                        ? 'text-primary bg-primary/5 rounded-lg'
                        : 'text-muted hover:text-text'
                    }`}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    {item.name}
                  </Link>
                )
              ))}
              
              {!isAuthenticated && (
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <button
                    onClick={() => {
                      openAuthModal('login')
                      setShowMobileMenu(false)
                    }}
                    className="w-full text-left px-3 py-2 text-base font-medium text-muted hover:text-text transition-colors duration-150"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      openAuthModal('register')
                      setShowMobileMenu(false)
                    }}
                    className="w-full btn-primary text-base"
                  >
                    Get Started
                  </button>
                </div>
              )}
              
              {isAuthenticated && (
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <Link
                    to="/profile"
                    className="block px-3 py-2 text-base font-medium text-muted hover:text-text transition-colors duration-150"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Profile Settings
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout()
                      setShowMobileMenu(false)
                    }}
                    className="w-full text-left px-3 py-2 text-base font-medium text-muted hover:text-text transition-colors duration-150"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSwitchMode={setAuthMode}
        />
      )}
    </div>
  )
}

export default Layout