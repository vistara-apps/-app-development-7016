import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { Search, Heart, Users, Award, ArrowRight, PawPrint, Shield, Star } from 'lucide-react'
import PetCard from '../components/PetCard'
import AuthModal from '../components/AuthModal'

const HomePage = () => {
  const { isAuthenticated, user } = useAuth()
  const { pets } = useApp()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState('register')

  const featuredPets = pets.slice(0, 3)

  const stats = [
    { icon: Heart, label: 'Successful Matches', value: '2,847' },
    { icon: Users, label: 'Happy Families', value: '1,923' },
    { icon: Award, label: 'Partner Shelters', value: '156' },
    { icon: Star, label: 'Average Rating', value: '4.9' }
  ]

  const features = [
    {
      icon: PawPrint,
      title: 'AI-Powered Matching',
      description: 'Our smart algorithm analyzes your lifestyle and preferences to find the perfect pet companion.'
    },
    {
      icon: Shield,
      title: 'Trial Foster Program',
      description: 'Try fostering a pet for a trial period to ensure compatibility before making a commitment.'
    },
    {
      icon: Users,
      title: 'Virtual Meetups',
      description: 'Meet pets and shelters through secure video calls before scheduling in-person visits.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-text mb-6 leading-tight">
              Find Your Perfect<br />
              <span className="text-primary">Pet Companion</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
              Use AI-powered matching to discover pets that perfectly fit your lifestyle. 
              Connect with trusted shelters and enjoy trial foster programs for confident adoptions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {isAuthenticated ? (
                <Link to="/browse" className="btn-primary text-lg px-8 py-4">
                  Browse Pets <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              ) : (
                <button
                  onClick={() => {
                    setAuthMode('register')
                    setShowAuthModal(true)
                  }}
                  className="btn-primary text-lg px-8 py-4"
                >
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              )}
              
              <Link to="/browse" className="btn-outline text-lg px-8 py-4">
                Browse Available Pets
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-text mb-2">{stat.value}</div>
                <div className="text-muted text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-text mb-4">
              Why Choose HomeTailor Pets?
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Our platform combines cutting-edge technology with compassionate pet care 
              to create the best adoption experience for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text mb-4">{feature.title}</h3>
                <p className="text-muted leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Pets */}
      {featuredPets.length > 0 && (
        <section className="py-20 bg-surface">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold text-text mb-4">
                Meet Some Amazing Pets
              </h2>
              <p className="text-muted text-lg">
                These wonderful companions are looking for their forever homes
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {featuredPets.map((pet) => (
                <PetCard key={pet.petId} pet={pet} showCompatibility={isAuthenticated} />
              ))}
            </div>

            <div className="text-center">
              <Link to="/browse" className="btn-outline">
                View All Available Pets
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Find Your Perfect Match?
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Join thousands of happy families who found their perfect pet companion through our platform.
          </p>
          
          {isAuthenticated ? (
            <Link to="/browse" className="btn-secondary bg-white text-primary hover:bg-gray-50">
              Start Browsing Pets
            </Link>
          ) : (
            <button
              onClick={() => {
                setAuthMode('register')
                setShowAuthModal(true)
              }}
              className="btn-secondary bg-white text-primary hover:bg-gray-50"
            >
              Get Started Today
            </button>
          )}
        </div>
      </section>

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

export default HomePage