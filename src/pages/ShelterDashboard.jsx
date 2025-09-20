import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { 
  Plus, 
  Users, 
  Heart, 
  Clock, 
  TrendingUp, 
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'

const ShelterDashboard = () => {
  const { user } = useAuth()
  const { pets, applications, updateApplicationStatus } = useApp()
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')

  if (!user || user.userType !== 'shelter') {
    return (
      <div className="min-h-screen bg-bg py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl font-semibold text-text mb-4">Access Denied</h1>
          <p className="text-muted">This page is only accessible to shelter staff.</p>
        </div>
      </div>
    )
  }

  const shelterPets = pets.filter(pet => pet.shelterId === user.shelterId)
  const shelterApplications = applications.filter(app => 
    shelterPets.some(pet => pet.petId === app.petId)
  )

  const stats = [
    {
      label: 'Total Pets',
      value: shelterPets.length,
      icon: Heart,
      color: 'bg-blue-500'
    },
    {
      label: 'Available',
      value: shelterPets.filter(pet => pet.availabilityStatus === 'Available').length,
      icon: Clock,
      color: 'bg-green-500'
    },
    {
      label: 'Applications',
      value: shelterApplications.length,
      icon: Users,
      color: 'bg-orange-500'
    },
    {
      label: 'This Month',
      value: shelterApplications.filter(app => 
        new Date(app.applicationDate).getMonth() === new Date().getMonth()
      ).length,
      icon: TrendingUp,
      color: 'bg-purple-500'
    }
  ]

  const handleStatusUpdate = (applicationId, newStatus) => {
    updateApplicationStatus(applicationId, newStatus)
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
    { id: 'overview', label: 'Overview' },
    { id: 'pets', label: 'Pets' },
    { id: 'applications', label: 'Applications' },
    { id: 'analytics', label: 'Analytics' }
  ]

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text mb-2">Shelter Dashboard</h1>
          <p className="text-muted">
            Welcome back! Here's what's happening at your shelter.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-text">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="card">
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
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Recent Applications */}
                  <div>
                    <h3 className="text-lg font-semibold text-text mb-4">Recent Applications</h3>
                    <div className="space-y-3">
                      {shelterApplications.slice(0, 5).map((application) => {
                        const pet = shelterPets.find(p => p.petId === application.petId)
                        return (
                          <div key={application.applicationId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium text-text">{pet?.name}</p>
                              <p className="text-sm text-muted">
                                Applied {new Date(application.applicationDate).toLocaleDateString()}
                              </p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                              {application.status}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Available Pets */}
                  <div>
                    <h3 className="text-lg font-semibold text-text mb-4">Available Pets</h3>
                    <div className="space-y-3">
                      {shelterPets.filter(pet => pet.availabilityStatus === 'Available').slice(0, 5).map((pet) => (
                        <div key={pet.petId} className="flex items-center p-3 bg-gray-50 rounded-lg">
                          <img
                            src={pet.photos[0] || '/api/placeholder/60/60'}
                            alt={pet.name}
                            className="w-12 h-12 rounded-lg object-cover mr-3"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-text">{pet.name}</p>
                            <p className="text-sm text-muted">{pet.breed} • {pet.age} years</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pets' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-text">Manage Pets</h3>
                  <button className="btn-primary flex items-center">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Pet
                  </button>
                </div>

                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Search pets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-3 px-4 font-medium text-text">Pet</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Species</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Age</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Applications</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shelterPets.map((pet) => {
                        const petApplications = applications.filter(app => app.petId === pet.petId)
                        return (
                          <tr key={pet.petId} className="border-b border-gray-50 hover:bg-gray-25">
                            <td className="py-4 px-4">
                              <div className="flex items-center">
                                <img
                                  src={pet.photos[0] || '/api/placeholder/60/60'}
                                  alt={pet.name}
                                  className="w-10 h-10 rounded-lg object-cover mr-3"
                                />
                                <div>
                                  <p className="font-medium text-text">{pet.name}</p>
                                  <p className="text-sm text-muted">{pet.breed}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-text">{pet.species}</td>
                            <td className="py-4 px-4 text-text">{pet.age} years</td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                pet.availabilityStatus === 'Available' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {pet.availabilityStatus}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-text">{petApplications.length}</td>
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-2">
                                <button className="p-1 text-muted hover:text-text">
                                  <Eye className="h-4 w-4" />
                                </button>
                                <button className="p-1 text-muted hover:text-text">
                                  <Edit className="h-4 w-4" />
                                </button>
                                <button className="p-1 text-muted hover:text-red-600">
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div>
                <h3 className="text-lg font-semibold text-text mb-6">Adoption Applications</h3>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-3 px-4 font-medium text-text">Pet</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Applicant</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Date</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-text">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shelterApplications.map((application) => {
                        const pet = shelterPets.find(p => p.petId === application.petId)
                        return (
                          <tr key={application.applicationId} className="border-b border-gray-50 hover:bg-gray-25">
                            <td className="py-4 px-4">
                              <div className="flex items-center">
                                <img
                                  src={pet?.photos[0] || '/api/placeholder/60/60'}
                                  alt={pet?.name}
                                  className="w-10 h-10 rounded-lg object-cover mr-3"
                                />
                                <p className="font-medium text-text">{pet?.name}</p>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-text">Applicant #{application.userId}</td>
                            <td className="py-4 px-4 text-text">
                              {new Date(application.applicationDate).toLocaleDateString()}
                            </td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                                {application.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-2">
                                {application.status === 'Submitted' && (
                                  <>
                                    <button
                                      onClick={() => handleStatusUpdate(application.applicationId, 'Approved')}
                                      className="px-3 py-1 bg-green-100 text-green-800 rounded text-xs font-medium hover:bg-green-200"
                                    >
                                      Approve
                                    </button>
                                    <button
                                      onClick={() => handleStatusUpdate(application.applicationId, 'Rejected')}
                                      className="px-3 py-1 bg-red-100 text-red-800 rounded text-xs font-medium hover:bg-red-200"
                                    >
                                      Reject
                                    </button>
                                  </>
                                )}
                                <button className="p-1 text-muted hover:text-text">
                                  <MoreHorizontal className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <h3 className="text-lg font-semibold text-text mb-6">Analytics & Insights</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-text mb-2">Adoption Success Rate</h4>
                    <div className="text-3xl font-bold text-primary mb-1">87%</div>
                    <p className="text-sm text-muted">Last 30 days</p>
                  </div>
                  
                  <div className="p-6 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-text mb-2">Average Days to Adoption</h4>
                    <div className="text-3xl font-bold text-primary mb-1">12</div>
                    <p className="text-sm text-muted">Days on average</p>
                  </div>
                  
                  <div className="p-6 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-text mb-2">Most Popular Breed</h4>
                    <div className="text-xl font-bold text-text mb-1">Golden Retriever</div>
                    <p className="text-sm text-muted">15 applications this month</p>
                  </div>
                  
                  <div className="p-6 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-text mb-2">Return Rate</h4>
                    <div className="text-3xl font-bold text-green-600 mb-1">2%</div>
                    <p className="text-sm text-muted">Very low return rate</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShelterDashboard