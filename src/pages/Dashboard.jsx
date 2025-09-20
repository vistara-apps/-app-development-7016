import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import PetCard from '../components/PetCard'
import CompatibilityMeter from '../components/CompatibilityMeter'
import { Heart, Search, Calendar, Award, ArrowRight } from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()
  const { pets, applications, calculateCompatibility } = useApp()

  // Get user's applications
  const userApplications = applications.filter(app => app.userId === user?.userId)
  
  // Get recommended pets (top 3 matches)
  const recommendedPets = pets
    .map(pet => ({
      ...pet,
      compatibilityScore: calculateCompatibility(user?.profile || {}, pet)
    }))
    .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
    .slice(0, 3)

  const stats = [
    { 
      label: 'Applications Submitted', 
      value: userApplications.length,
      icon: <Calendar className="h-5 w-5" />
    },
    { 
      label: 'Saved Pets', 
      value: user?.savedPets?.length || 0,
      icon: <Heart className="h-5 w-5" />
    },
    { 
      label: 'Profile Completeness', 
      value: '85%',
      icon: <Award className="h-5 w-5" />
    }
  ]

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {user?.firstName}! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your pet adoption journey
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Recommendations */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Perfect Matches for You
              </h2>
              <p className="text-muted-foreground">
                AI-curated pets based on your lifestyle and preferences
              </p>
            </div>
            <Link to="/pets" className="btn-outline flex items-center gap-2">
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedPets.map(pet => (
              <PetCard key={pet.petId} pet={pet} />
            ))}
          </div>
        </section>

        {/* Recent Applications */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-foreground">
              Recent Applications
            </h2>
            <Link to="/applications" className="btn-outline flex items-center gap-2">
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {userApplications.length > 0 ? (
            <div className="space-y-4">
              {userApplications.slice(0, 3).map(application => {
                const pet = pets.find(p => p.petId === application.petId)
                if (!pet) return null

                return (
                  <div key={application.applicationId} className="card p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img
                          src={pet.photos[0]}
                          alt={pet.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-foreground">{pet.name}</h3>
                          <p className="text-muted-foreground text-sm">
                            {pet.breed} • Applied {new Date(application.applicationDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          application.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          application.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {application.status}
                        </span>
                        <Link
                          to={`/pets/${pet.petId}`}
                          className="btn-outline btn-sm"
                        >
                          View Pet
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="card p-8 text-center">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No applications yet
              </h3>
              <p className="text-muted-foreground mb-4">
                Start browsing pets to find your perfect companion
              </p>
              <Link to="/pets" className="btn-primary">
                Browse Pets
              </Link>
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/pets" className="card p-6 hover:shadow-lg transition-shadow">
              <Search className="h-8 w-8 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Browse Pets</h3>
              <p className="text-muted-foreground text-sm">
                Discover available pets
              </p>
            </Link>
            <Link to="/profile" className="card p-6 hover:shadow-lg transition-shadow">
              <Award className="h-8 w-8 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Update Profile</h3>
              <p className="text-muted-foreground text-sm">
                Improve your matches
              </p>
            </Link>
            <Link to="/applications" className="card p-6 hover:shadow-lg transition-shadow">
              <Calendar className="h-8 w-8 text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">My Applications</h3>
              <p className="text-muted-foreground text-sm">
                Track your progress
              </p>
            </Link>
            <div className="card p-6 opacity-75">
              <Heart className="h-8 w-8 text-muted-foreground mb-3" />
              <h3 className="font-semibold text-muted-foreground mb-2">Trial Foster</h3>
              <p className="text-muted-foreground text-sm">
                Coming soon
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Dashboard