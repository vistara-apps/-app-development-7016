import React, { useState, useMemo } from 'react'
import { useApp } from '../contexts/AppContext'
import { useAuth } from '../contexts/AuthContext'
import PetCard from '../components/PetCard'
import { Search, Filter, SlidersHorizontal } from 'lucide-react'

const PetBrowser = () => {
  const { pets, calculateCompatibility } = useApp()
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    species: '',
    age: '',
    gender: '',
    temperament: '',
    sortBy: 'compatibility'
  })
  const [showFilters, setShowFilters] = useState(false)

  const filteredAndSortedPets = useMemo(() => {
    let filtered = pets.filter(pet => {
      // Search filter
      if (searchTerm && !pet.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !pet.breed.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false
      }

      // Species filter
      if (filters.species && pet.species !== filters.species) {
        return false
      }

      // Age filter
      if (filters.age) {
        const age = pet.age
        switch (filters.age) {
          case 'young':
            if (age > 2) return false
            break
          case 'adult':
            if (age <= 2 || age > 7) return false
            break
          case 'senior':
            if (age <= 7) return false
            break
          default:
            break
        }
      }

      // Gender filter
      if (filters.gender && pet.gender !== filters.gender) {
        return false
      }

      // Temperament filter
      if (filters.temperament && !pet.temperament.toLowerCase().includes(filters.temperament.toLowerCase())) {
        return false
      }

      return true
    })

    // Add compatibility scores if user is logged in
    if (user) {
      filtered = filtered.map(pet => ({
        ...pet,
        userCompatibilityScore: calculateCompatibility(user.profile, pet)
      }))
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'compatibility':
          return user ? (b.userCompatibilityScore || 0) - (a.userCompatibilityScore || 0) : 0
        case 'age':
          return a.age - b.age
        case 'name':
          return a.name.localeCompare(b.name)
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt)
        default:
          return 0
      }
    })

    return filtered
  }, [pets, searchTerm, filters, user, calculateCompatibility])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      species: '',
      age: '',
      gender: '',
      temperament: '',
      sortBy: 'compatibility'
    })
    setSearchTerm('')
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Find Your Perfect Pet
          </h1>
          <p className="text-muted-foreground">
            Browse available pets and find your ideal companion
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="card p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name or breed..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-outline flex items-center gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            {/* Sort */}
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="input min-w-[150px]"
            >
              <option value="compatibility">Best Match</option>
              <option value="newest">Newest First</option>
              <option value="age">Age</option>
              <option value="name">Name</option>
            </select>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="border-t border-border pt-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Species
                  </label>
                  <select
                    value={filters.species}
                    onChange={(e) => handleFilterChange('species', e.target.value)}
                    className="input w-full"
                  >
                    <option value="">All Species</option>
                    <option value="Dog">Dogs</option>
                    <option value="Cat">Cats</option>
                    <option value="Rabbit">Rabbits</option>
                    <option value="Bird">Birds</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Age
                  </label>
                  <select
                    value={filters.age}
                    onChange={(e) => handleFilterChange('age', e.target.value)}
                    className="input w-full"
                  >
                    <option value="">All Ages</option>
                    <option value="young">Young (0-2 years)</option>
                    <option value="adult">Adult (3-7 years)</option>
                    <option value="senior">Senior (8+ years)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Gender
                  </label>
                  <select
                    value={filters.gender}
                    onChange={(e) => handleFilterChange('gender', e.target.value)}
                    className="input w-full"
                  >
                    <option value="">All Genders</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Temperament
                  </label>
                  <select
                    value={filters.temperament}
                    onChange={(e) => handleFilterChange('temperament', e.target.value)}
                    className="input w-full"
                  >
                    <option value="">All Temperaments</option>
                    <option value="friendly">Friendly</option>
                    <option value="energetic">Energetic</option>
                    <option value="calm">Calm</option>
                    <option value="protective">Protective</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  {filteredAndSortedPets.length} pets found
                </span>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary hover:text-primary/80"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {filteredAndSortedPets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedPets.map(pet => (
              <PetCard key={pet.petId} pet={pet} />
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center">
            <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No pets found
            </h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <button
              onClick={clearFilters}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default PetBrowser