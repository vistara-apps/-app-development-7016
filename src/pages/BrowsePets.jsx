import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { Search, Filter, SlidersHorizontal, MapPin } from 'lucide-react'
import PetCard from '../components/PetCard'

const BrowsePets = () => {
  const { user, isAuthenticated } = useAuth()
  const { pets, calculateCompatibilityScore } = useApp()
  const [filteredPets, setFilteredPets] = useState(pets)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    species: '',
    age: '',
    gender: '',
    temperament: '',
    location: ''
  })
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('compatibility')

  useEffect(() => {
    let filtered = pets

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(pet =>
        pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.temperament.some(trait => trait.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Apply other filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        if (key === 'temperament') {
          filtered = filtered.filter(pet =>
            pet.temperament.some(trait => trait.toLowerCase().includes(value.toLowerCase()))
          )
        } else if (key === 'age') {
          const [min, max] = value.split('-').map(Number)
          filtered = filtered.filter(pet => {
            if (max) {
              return pet.age >= min && pet.age <= max
            } else {
              return pet.age >= min
            }
          })
        } else if (key === 'location') {
          filtered = filtered.filter(pet =>
            pet.location.toLowerCase().includes(value.toLowerCase())
          )
        } else {
          filtered = filtered.filter(pet =>
            pet[key].toLowerCase() === value.toLowerCase()
          )
        }
      }
    })

    // Calculate compatibility scores for authenticated users
    if (isAuthenticated && user?.profile) {
      filtered = filtered.map(pet => ({
        ...pet,
        compatibilityScore: calculateCompatibilityScore(user.profile, pet)
      }))
    }

    // Sort pets
    if (sortBy === 'compatibility' && isAuthenticated) {
      filtered.sort((a, b) => (b.compatibilityScore || 0) - (a.compatibilityScore || 0))
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'age') {
      filtered.sort((a, b) => a.age - b.age)
    }

    setFilteredPets(filtered)
  }, [pets, searchTerm, filters, sortBy, isAuthenticated, user, calculateCompatibilityScore])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      species: '',
      age: '',
      gender: '',
      temperament: '',
      location: ''
    })
    setSearchTerm('')
  }

  const getUniqueValues = (key) => {
    const values = pets.map(pet => pet[key]).filter(Boolean)
    return [...new Set(values)]
  }

  const getUniqueTemperaments = () => {
    const temperaments = pets.flatMap(pet => pet.temperament).filter(Boolean)
    return [...new Set(temperaments)]
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text mb-4">Browse Available Pets</h1>
          <p className="text-muted">
            {isAuthenticated 
              ? 'Discover your perfect pet companion with AI-powered compatibility matching'
              : 'Explore available pets from trusted shelters and rescues'
            }
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-surface rounded-xl p-6 mb-8 shadow-card">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted h-5 w-5" />
            <input
              type="text"
              placeholder="Search by name, breed, or temperament..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Filter Toggle and Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
              
              {Object.values(filters).some(Boolean) || searchTerm ? (
                <button
                  onClick={clearFilters}
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                >
                  Clear All
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                {isAuthenticated && <option value="compatibility">Best Match</option>}
                <option value="name">Name</option>
                <option value="age">Age</option>
              </select>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Species</label>
                  <select
                    value={filters.species}
                    onChange={(e) => handleFilterChange('species', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="">All Species</option>
                    {getUniqueValues('species').map(species => (
                      <option key={species} value={species}>{species}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Age</label>
                  <select
                    value={filters.age}
                    onChange={(e) => handleFilterChange('age', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="">All Ages</option>
                    <option value="0-1">0-1 years</option>
                    <option value="2-5">2-5 years</option>
                    <option value="6-10">6-10 years</option>
                    <option value="11">11+ years</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Gender</label>
                  <select
                    value={filters.gender}
                    onChange={(e) => handleFilterChange('gender', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="">All Genders</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Temperament</label>
                  <select
                    value={filters.temperament}
                    onChange={(e) => handleFilterChange('temperament', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="">All Temperaments</option>
                    {getUniqueTemperaments().map(temperament => (
                      <option key={temperament} value={temperament}>{temperament}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="City, State"
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-muted">
            Showing {filteredPets.length} of {pets.length} pets
          </p>
        </div>

        {/* Pet Grid */}
        {filteredPets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPets.map((pet) => (
              <PetCard 
                key={pet.petId} 
                pet={pet} 
                showCompatibility={isAuthenticated && user?.profile}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mb-4">
              <Search className="h-12 w-12 text-muted mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">No pets found</h3>
            <p className="text-muted mb-4">
              Try adjusting your search criteria or filters to find more pets.
            </p>
            <button
              onClick={clearFilters}
              className="btn-outline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default BrowsePets