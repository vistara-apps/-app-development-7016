import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { Calendar, Clock, CheckCircle, AlertCircle, Heart, Home } from 'lucide-react'

const TrialFosters = () => {
  const { user, isAuthenticated } = useAuth()
  const { applications, pets, trialFosters } = useApp()
  const [activeTab, setActiveTab] = useState('active')

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl font-semibold text-text mb-4">Sign In Required</h1>
          <p className="text-muted">Please sign in to view your trial foster information.</p>
        </div>
      </div>
    )
  }

  // Get user's applications and their trial fosters
  const userApplications = applications.filter(app => app.userId === user.userId)
  const userTrialFosters = trialFosters.filter(tf => 
    userApplications.some(app => app.applicationId === tf.applicationId)
  )

  const getTrialFostersByStatus = (status) => {
    if (status === 'active') {
      return userTrialFosters.filter(tf => tf.status === 'Active' || tf.status === 'Scheduled')
    } else if (status === 'completed') {
      return userTrialFosters.filter(tf => tf.status === 'Completed')
    }
    return userTrialFosters
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Scheduled': return <Calendar className="h-4 w-4" />
      case 'Active': return <Heart className="h-4 w-4" />
      case 'Completed': return <CheckCircle className="h-4 w-4" />
      case 'Cancelled': return <AlertCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-800'
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Completed': return 'bg-purple-100 text-purple-800'
      case 'Cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDaysRemaining = (endDate) => {
    const today = new Date()
    const end = new Date(endDate)
    const timeDiff = end.getTime() - today.getTime()
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))
    return daysDiff
  }

  const tabs = [
    { 
      id: 'active', 
      label: 'Active & Scheduled', 
      count: getTrialFostersByStatus('active').length 
    },
    { 
      id: 'completed', 
      label: 'Completed', 
      count: getTrialFostersByStatus('completed').length 
    }
  ]

  const filteredTrialFosters = getTrialFostersByStatus(activeTab)

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text mb-4">Trial Foster Program</h1>
          <p className="text-muted">
            Experience pet ownership with our trial foster program. Get to know your potential companion 
            before making the final adoption decision.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-text mb-2">14-Day Trials</h3>
            <p className="text-muted text-sm">Standard trial period to ensure compatibility</p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mb-4">
              <Home className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-semibold text-text mb-2">Home Environment</h3>
            <p className="text-muted text-sm">Experience life with your pet in your own space</p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/10 rounded-lg mb-4">
              <Heart className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-text mb-2">Secure Process</h3>
            <p className="text-muted text-sm">Protected by insurance and shelter support</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="card">
          <div className="border-b border-gray-100">
            <nav className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors duration-150 ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted hover:text-text'
                  }`}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {filteredTrialFosters.length > 0 ? (
              <div className="space-y-6">
                {filteredTrialFosters.map((trialFoster) => {
                  const application = userApplications.find(app => app.applicationId === trialFoster.applicationId)
                  const pet = pets.find(p => p.petId === application?.petId)
                  
                  if (!pet || !application) return null

                  const daysRemaining = getDaysRemaining(trialFoster.endDate)
                  const isActive = trialFoster.status === 'Active'

                  return (
                    <div key={trialFoster.trialFosterId} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Pet Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={pet.photos[0] || '/api/placeholder/150/150'}
                            alt={pet.name}
                            className="w-32 h-32 rounded-lg object-cover"
                          />
                        </div>

                        {/* Trial Foster Info */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-semibold text-text mb-2">{pet.name}</h3>
                              <p className="text-muted">{pet.breed} • {pet.gender} • {pet.age} years old</p>
                            </div>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(trialFoster.status)}`}>
                              {getStatusIcon(trialFoster.status)}
                              <span className="ml-1">{trialFoster.status}</span>
                            </span>
                          </div>

                          {/* Timeline */}
                          <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <h4 className="text-sm font-medium text-text mb-1">Start Date</h4>
                              <p className="text-sm text-muted">
                                {new Date(trialFoster.startDate).toLocaleDateString()}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-text mb-1">End Date</h4>
                              <p className="text-sm text-muted">
                                {new Date(trialFoster.endDate).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          {/* Active Trial Info */}
                          {isActive && (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium text-green-800 mb-1">Trial in Progress</h4>
                                  <p className="text-sm text-green-700">
                                    {daysRemaining > 0 
                                      ? `${daysRemaining} days remaining`
                                      : 'Trial period has ended'
                                    }
                                  </p>
                                </div>
                                <div className="text-right">
                                  <div className="text-2xl font-bold text-green-800">{Math.max(0, daysRemaining)}</div>
                                  <div className="text-xs text-green-600">days left</div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-3">
                            <Link
                              to={`/pet/${pet.petId}`}
                              className="btn-outline text-sm"
                            >
                              View Pet Profile
                            </Link>
                            
                            {isActive && (
                              <>
                                <button className="btn-primary text-sm">
                                  Finalize Adoption
                                </button>
                                <button className="btn-secondary text-sm">
                                  Contact Shelter
                                </button>
                              </>
                            )}
                            
                            {trialFoster.status === 'Completed' && (
                              <span className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-lg text-sm font-medium">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Trial Completed
                              </span>
                            )}
                          </div>

                          {/* Notes */}
                          {trialFoster.notes && (
                            <div className="mt-4 pt-4 border-t border-gray-100">
                              <h4 className="text-sm font-medium text-text mb-2">Notes:</h4>
                              <p className="text-sm text-muted">{trialFoster.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="mb-4">
                  <Calendar className="h-12 w-12 text-muted mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-text mb-2">
                  {activeTab === 'active' ? 'No Active Trial Fosters' : 'No Completed Trial Fosters'}
                </h3>
                <p className="text-muted mb-4">
                  {activeTab === 'active' 
                    ? "You don't have any active trial foster arrangements. Apply for pets and request a trial foster to get started!"
                    : "You haven't completed any trial foster periods yet."
                  }
                </p>
                {activeTab === 'active' && (
                  <Link to="/browse" className="btn-primary">
                    Browse Available Pets
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrialFosters