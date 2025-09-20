import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { Eye, Clock, CheckCircle, XCircle, Calendar, Video } from 'lucide-react'

const Applications = () => {
  const { user, isAuthenticated } = useAuth()
  const { applications, pets, trialFosters } = useApp()
  const [activeTab, setActiveTab] = useState('all')

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl font-semibold text-text mb-4">Sign In Required</h1>
          <p className="text-muted">Please sign in to view your applications.</p>
        </div>
      </div>
    )
  }

  const userApplications = applications.filter(app => app.userId === user.userId)
  
  const getApplicationsByStatus = (status) => {
    if (status === 'all') return userApplications
    return userApplications.filter(app => app.status.toLowerCase() === status.toLowerCase())
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Submitted': return <Clock className="h-4 w-4" />
      case 'Approved': return <CheckCircle className="h-4 w-4" />
      case 'Rejected': return <XCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Submitted': return 'bg-blue-100 text-blue-800'
      case 'Reviewed': return 'bg-yellow-100 text-yellow-800'
      case 'Approved': return 'bg-green-100 text-green-800'
      case 'Rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const tabs = [
    { id: 'all', label: 'All Applications', count: userApplications.length },
    { id: 'submitted', label: 'Pending', count: getApplicationsByStatus('submitted').length },
    { id: 'approved', label: 'Approved', count: getApplicationsByStatus('approved').length },
    { id: 'rejected', label: 'Rejected', count: getApplicationsByStatus('rejected').length }
  ]

  const filteredApplications = getApplicationsByStatus(activeTab)

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text mb-4">My Applications</h1>
          <p className="text-muted">
            Track the status of your pet adoption applications and manage your adoptions.
          </p>
        </div>

        {/* Tabs */}
        <div className="card mb-6">
          <div className="border-b border-gray-100">
            <nav className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors duration-150 ${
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
            {filteredApplications.length > 0 ? (
              <div className="space-y-4">
                {filteredApplications.map((application) => {
                  const pet = pets.find(p => p.petId === application.petId)
                  const relatedTrialFoster = trialFosters.find(tf => tf.applicationId === application.applicationId)
                  
                  if (!pet) return null

                  return (
                    <div key={application.applicationId} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        {/* Pet Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={pet.photos[0] || '/api/placeholder/120/120'}
                            alt={pet.name}
                            className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover"
                          />
                        </div>

                        {/* Application Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-semibold text-text truncate">{pet.name}</h3>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                              {getStatusIcon(application.status)}
                              <span className="ml-1">{application.status}</span>
                            </span>
                          </div>
                          
                          <p className="text-muted text-sm mb-2">
                            {pet.breed} • {pet.gender} • {pet.age} years old
                          </p>
                          
                          <p className="text-muted text-sm mb-3">
                            Applied on {new Date(application.applicationDate).toLocaleDateString()}
                          </p>

                          {/* Trial Foster Info */}
                          {relatedTrialFoster && (
                            <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-3">
                              <div className="flex items-center mb-1">
                                <Calendar className="h-4 w-4 text-accent mr-2" />
                                <span className="text-sm font-medium text-accent">Trial Foster Period</span>
                              </div>
                              <p className="text-sm text-muted">
                                {new Date(relatedTrialFoster.startDate).toLocaleDateString()} - {new Date(relatedTrialFoster.endDate).toLocaleDateString()}
                              </p>
                              <span className={`inline-block mt-1 px-2 py-1 rounded text-xs font-medium ${
                                relatedTrialFoster.status === 'Active' ? 'bg-green-100 text-green-800' :
                                relatedTrialFoster.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {relatedTrialFoster.status}
                              </span>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-2">
                            <Link
                              to={`/pet/${pet.petId}`}
                              className="inline-flex items-center px-3 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-150"
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View Pet
                            </Link>
                            
                            {application.status === 'Approved' && (
                              <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors duration-150">
                                <Video className="h-4 w-4 mr-1" />
                                Schedule Meetup
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Application Notes */}
                      {application.notes && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <h4 className="text-sm font-medium text-text mb-2">Shelter Notes:</h4>
                          <p className="text-sm text-muted">{application.notes}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="mb-4">
                  <Clock className="h-12 w-12 text-muted mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-text mb-2">
                  {activeTab === 'all' ? 'No Applications Yet' : `No ${activeTab} Applications`}
                </h3>
                <p className="text-muted mb-4">
                  {activeTab === 'all' 
                    ? "You haven't applied for any pets yet. Start browsing to find your perfect companion!"
                    : `You don't have any ${activeTab} applications at the moment.`
                  }
                </p>
                {activeTab === 'all' && (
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

export default Applications