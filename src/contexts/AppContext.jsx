import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [pets, setPets] = useState([])
  const [shelters, setShelters] = useState([])
  const [applications, setApplications] = useState([])
  const [trialFosters, setTrialFosters] = useState([])

  useEffect(() => {
    // Initialize with sample data
    const samplePets = [
      {
        petId: '1',
        shelterId: 'shelter1',
        name: 'Buddy',
        species: 'Dog',
        breed: 'Golden Retriever',
        age: 3,
        gender: 'Male',
        temperament: ['Friendly', 'Active', 'Good with Kids'],
        behaviorNotes: 'Loves to play fetch and is great with children. House trained and knows basic commands.',
        medicalHistory: 'Up to date on vaccinations, neutered',
        photos: ['/api/placeholder/400/300'],
        videos: [],
        compatibilityScore: 0.95,
        availabilityStatus: 'Available',
        shelterName: 'Happy Paws Rescue',
        location: 'San Francisco, CA'
      },
      {
        petId: '2',
        shelterId: 'shelter1',
        name: 'Luna',
        species: 'Cat',
        breed: 'Persian',
        age: 2,
        gender: 'Female',
        temperament: ['Calm', 'Affectionate', 'Indoor Cat'],
        behaviorNotes: 'Very gentle and loves to cuddle. Prefers quiet environments.',
        medicalHistory: 'Up to date on vaccinations, spayed',
        photos: ['/api/placeholder/400/300'],
        videos: [],
        compatibilityScore: 0.88,
        availabilityStatus: 'Available',
        shelterName: 'Feline Friends Sanctuary',
        location: 'Berkeley, CA'
      },
      {
        petId: '3',
        shelterId: 'shelter2',
        name: 'Max',
        species: 'Dog',
        breed: 'German Shepherd Mix',
        age: 5,
        gender: 'Male',
        temperament: ['Loyal', 'Protective', 'Intelligent'],
        behaviorNotes: 'Well-trained and protective. Best suited for experienced dog owners.',
        medicalHistory: 'Recent dental cleaning, neutered, all vaccinations current',
        photos: ['/api/placeholder/400/300'],
        videos: [],
        compatibilityScore: 0.82,
        availabilityStatus: 'Available',
        shelterName: 'Bay Area Animal Shelter',
        location: 'Oakland, CA'
      }
    ]

    const sampleShelters = [
      {
        shelterId: 'shelter1',
        name: 'Happy Paws Rescue',
        address: '123 Pet Street, San Francisco, CA 94102',
        contactEmail: 'info@happypaws.org',
        contactPhone: '(415) 555-0123',
        website: 'www.happypaws.org',
        description: 'Dedicated to finding loving homes for abandoned pets',
        subscriptionTier: 'Pro'
      },
      {
        shelterId: 'shelter2',
        name: 'Bay Area Animal Shelter',
        address: '456 Animal Ave, Oakland, CA 94601',
        contactEmail: 'contact@bayareaanimals.org',
        contactPhone: '(510) 555-0456',
        website: 'www.bayareaanimals.org',
        description: 'Serving the Bay Area community for over 20 years',
        subscriptionTier: 'Enterprise'
      }
    ]

    setPets(samplePets)
    setShelters(sampleShelters)
  }, [])

  const calculateCompatibilityScore = (adopter, pet) => {
    // Simple compatibility algorithm
    let score = 0.5 // Base score

    // Activity level matching
    if (adopter.lifestyle === 'active' && pet.temperament.includes('Active')) {
      score += 0.3
    } else if (adopter.lifestyle === 'calm' && pet.temperament.includes('Calm')) {
      score += 0.3
    }

    // Home type matching
    if (adopter.homeType === 'house' && pet.species === 'Dog') {
      score += 0.1
    } else if (adopter.homeType === 'apartment' && pet.species === 'Cat') {
      score += 0.1
    }

    // Children compatibility
    if (adopter.children && pet.temperament.includes('Good with Kids')) {
      score += 0.1
    }

    return Math.min(score, 1.0)
  }

  const submitApplication = (petId, adopter) => {
    const application = {
      applicationId: Date.now().toString(),
      userId: adopter.userId,
      petId,
      applicationDate: new Date().toISOString(),
      status: 'Submitted',
      notes: '',
      createdAt: new Date().toISOString()
    }
    
    setApplications(prev => [...prev, application])
    return application
  }

  const updateApplicationStatus = (applicationId, status, notes = '') => {
    setApplications(prev => 
      prev.map(app => 
        app.applicationId === applicationId 
          ? { ...app, status, notes, updatedAt: new Date().toISOString() }
          : app
      )
    )
  }

  const requestTrialFoster = (applicationId, startDate, endDate) => {
    const trialFoster = {
      trialFosterId: Date.now().toString(),
      applicationId,
      startDate,
      endDate,
      status: 'Scheduled',
      notes: '',
      createdAt: new Date().toISOString()
    }
    
    setTrialFosters(prev => [...prev, trialFoster])
    return trialFoster
  }

  const value = {
    pets,
    shelters,
    applications,
    trialFosters,
    setPets,
    calculateCompatibilityScore,
    submitApplication,
    updateApplicationStatus,
    requestTrialFoster
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}