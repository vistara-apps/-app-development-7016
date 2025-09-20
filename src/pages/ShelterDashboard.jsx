import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { 
  Plus, 
  Users, 
  Heart, 
  Calendar, 
  TrendingUp,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'

const ShelterDashboard = () => {
  const { user } = useAuth()
  const { pets, applications } = useApp()
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock shelter data - in real app this would come from API
  const shelterPets = pets.filter(pet => pet.shelterId === '1') // Assuming user is from shelter 1
  const shelterApplications = applications.filter(app => 
    shelterPets.some(pet => pet.petId === app.petId)
  )

  const stats = [
    {
      label: 'Total Pets',
      value: shelterPets.length,
      icon: <Heart className="h-6 w-6" />,
      color: 'text-primary'
    },
    {
      label: 'Applications',
      value: shelterApplications.length,
      icon: <Users className="h-6 w-6" />,
      color: 'text-accent'
    },
    {
      label: 'Adoptions This Month',
      value: shelterApplications.filter(app => app.status === 'Approved').length,
      icon: <Calendar className="h-6 w-6" />,
      color: 'text-green-600'
    },
    {
      label: 'Success Rate',
      value: '92%',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'text-blue-600'
    }
  ]

  const recentApplications = shelterApplications
    .sort((a, b) => new Date(b.applicationDate) - new Date(a.applicationDate))
    .slice(0, 5)

  const filteredPets = shelterPets.filter(pet =>
    pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'pets', label: 'Manage Pets' },
    { id: 'applications', label: 'Applications' },
    { id: 'analytics', label: 'Analytics' }
  ]

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full bg-primary/10 ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Applications */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Applications</h3>
        <div className="space-y-4">
          {recentApplications.map(application => {
            const pet = pets.find(p => p.petId === application.petId)
            if (!pet) return null

            return (
              <div key={application.applicationId} className="flex items-center justify-between p-4 bg-background rounded-lg">
                <div className="flex items-center gap-4">
                  <img
                    src={pet.photos[0]}
                    alt={pet.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-medium text-foreground">{pet.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Applied {new Date(application.applicationDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    application.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    application.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {application.status}
                  </span>
                  <button className="btn-outline btn-sm">
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )

  const renderPets = () => (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Manage Pets</h3>
          <p className="text-muted-foreground">Add, edit, and manage your shelter's pets</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add New Pet
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search pets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          <button className="btn-outline flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      {/* Pets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPets.map(pet => (
          <div key={pet.petId} className="card overflow-hidden">
            <img
              src={pet.photos[0]}
              alt={pet.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-foreground">{pet.name}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  pet.availabilityStatus === 'Available' ? 'bg-green-100 text-green-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {pet.availabilityStatus}
                </span>
              </div>
              <p className="text-muted-foreground text-sm mb-3">
                {pet.breed} • {pet.age} years • {pet.gender}
              </p>
              <div className="flex gap-2">
                <button className="btn-outline btn-sm flex-1">
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </button>
                <button className="btn-outline btn-sm">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="btn-outline btn-sm text-red-600 hover:bg-red-50">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderApplications = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Applications</h3>
        <p className="text-muted-foreground">Review and manage adoption applications</p>
      </div>

      <div className="space-y-4">
        {shelterApplications.map(application => {
          const pet = pets.find(p => p.petId === application.petId)
          if (!pet) return null

          return (
            <div key={application.applicationId} className="card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={pet.photos[0]}
                    alt={pet.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{pet.name}</h4>
                    <p className="text-muted-foreground">
                      Application ID: {application.applicationId}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Submitted {new Date(application.applicationDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    application.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    application.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {application.status}
                  </span>
                  <button className="btn-primary btn-sm">
                    Review
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Analytics</h3>
        <p className="text-muted-foreground">Track your shelter's performance and adoption trends</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h4 className="font-semibold text-foreground mb-4">Monthly Adoptions</h4>
          <div className="h-40 bg-background rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Chart placeholder</p>
          </div>
        </div>

        <div className="card p-6">
          <h4 className="font-semibold text-foreground mb-4">Pet Categories</h4>
          <div className="h-40 bg-background rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Chart placeholder</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Shelter Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Manage your pets and track adoptions.
          </p>
        </div>

        {/* Tabs */}
        <div className="card p-1 mb-8 inline-flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'pets' && renderPets()}
          {activeTab === 'applications' && renderApplications()}
          {activeTab === 'analytics' && renderAnalytics()}
        </div>
      </div>
    </div>
  )
}

export default ShelterDashboard