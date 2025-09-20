import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { Calendar, Clock, CheckCircle, XCircle, Eye, MessageSquare } from 'lucide-react'

const Applications = () => {
  const { user } = useAuth()
  const { pets, applications } = useApp()
  const [filter, setFilter] = useState('all')

  // Get user's applications
  const userApplications = applications.filter(app => app.userId === user?.userId)

  // Filter applications
  const filteredApplications = userApplications.filter(app => {
    if (filter === 'all') return true
    return app.status.toLowerCase() === filter
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'Rejected':
        return <XCircle className="h-5 w-5 text-red-600" />
      case 'Reviewed':
        return <Eye className="h-5 w-5 text-blue-600" />
      default:
        return <Clock className="h-5 w-5 text-yellow-600" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'Rejected':
        return 'bg-red-100 text-red-700 border-red-200'
      case 'Reviewed':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      default:
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
    }
  }

  const stats = [
    {
      label: 'Total Applications',
      value: userApplications.length,
      color: 'text-primary'
    },
    {
      label: 'Pending',
      value: userApplications.filter(app => app.status === 'Submitted' || app.status === 'Pending').length,
      color: 'text-yellow-600'
    },
    {
      label: 'Approved',
      value: userApplications.filter(app => app.status === 'Approved').length,
      color: 'text-green-600'
    },
    {
      label: 'Under Review',
      value: userApplications.filter(app => app.status === 'Reviewed').length,
      color: 'text-blue-600'
    }
  ]

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            My Applications
          </h1>
          <p className="text-muted-foreground">
            Track the status of your pet adoption applications
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card p-6">
              <div className="text-center">
                <p className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="card p-1 mb-6 inline-flex">
          {[
            { key: 'all', label: 'All' },
            { key: 'submitted', label: 'Pending' },
            { key: 'reviewed', label: 'Reviewed' },
            { key: 'approved', label: 'Approved' },
            { key: 'rejected', label: 'Rejected' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                filter === tab.key
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Applications List */}
        {filteredApplications.length > 0 ? (
          <div className="space-y-4">
            {filteredApplications.map(application => {
              const pet = pets.find(p => p.petId === application.petId)
              if (!pet) return null

              return (
                <div key={application.applicationId} className="card p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    {/* Pet Image and Basic Info */}
                    <div className="flex items-center gap-4">
                      <img
                        src={pet.photos[0]}
                        alt={pet.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{pet.name}</h3>
                        <p className="text-muted-foreground">{pet.breed} • {pet.gender}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          Applied {new Date(application.applicationDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    {/* Status and Actions */}
                    <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(application.status)}
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(application.status)}`}>
                          {application.status}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <Link
                          to={`/pets/${pet.petId}`}
                          className="btn-outline btn-sm"
                        >
                          View Pet
                        </Link>
                        
                        {application.status === 'Approved' && (
                          <>
                            <Link
                              to={`/meetup/${pet.petId}`}
                              className="btn-primary btn-sm"
                            >
                              Schedule Meetup
                            </Link>
                            <Link
                              to={`/trial-foster/${pet.petId}`}
                              className="btn-secondary btn-sm"
                            >
                              Trial Foster
                            </Link>
                          </>
                        )}
                        
                        <button className="btn-outline btn-sm">
                          <MessageSquare className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Additional Details */}
                  {application.notes && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">
                        <strong>Notes:</strong> {application.notes}
                      </p>
                    </div>
                  )}

                  {/* Timeline */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>Submitted: {new Date(application.applicationDate).toLocaleDateString()}</span>
                      </div>
                      {application.status !== 'Submitted' && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <span>Updated: {new Date(application.updatedAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="card p-8 text-center">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {filter === 'all' ? 'No applications yet' : `No ${filter} applications`}
            </h3>
            <p className="text-muted-foreground mb-4">
              {filter === 'all' 
                ? "You haven't applied for any pets yet. Start browsing to find your perfect companion!"
                : `You don't have any ${filter} applications at the moment.`
              }
            </p>
            <Link to="/pets" className="btn-primary">
              Browse Pets
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Applications