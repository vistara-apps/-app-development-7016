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
  const [applications, setApplications] = useState([])
  const [trialFosters, setTrialFosters] = useState([])
  const [shelters, setShelters] = useState([])

  useEffect(() => {
    // Initialize with sample data
    initializeSampleData()
  }, [])

  const initializeSampleData = () => {
    const samplePets = [
      {
        petId: '1',
        shelterId: '1',
        name: 'Buddy',
        species: 'Dog',
        breed: 'Golden Retriever',
        age: 3,
        gender: 'Male',
        temperament: 'Friendly, Energetic, Loyal',
        behaviorNotes: 'Great with children and other dogs. Loves to play fetch.',
        medicalHistory: 'Up to date on vaccinations, neutered',
        photos: ['https://images.unsplash.com/photo-1552053831-71594a27632d?w=400'],
        videos: [],
        compatibilityScore: 95,
        availabilityStatus: 'Available',
        createdAt: new Date().toISOString()
      },
      {
        petId: '2',
        shelterId: '1',
        name: 'Whiskers',
        species: 'Cat',
        breed: 'Domestic Shorthair',
        age: 2,
        gender: 'Female',
        temperament: 'Calm, Affectionate, Independent',
        behaviorNotes: 'Prefers quiet environments. Loves to cuddle.',
        medicalHistory: 'Spayed, vaccinated, microchipped',
        photos: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'],
        videos: [],
        compatibilityScore: 88,
        availabilityStatus: 'Available',
        createdAt: new Date().toISOString()
      },
      {
        petId: '3',
        shelterId: '2',
        name: 'Max',
        species: 'Dog',
        breed: 'Labrador Mix',
        age: 5,
        gender: 'Male',
        temperament: 'Gentle, Patient, Protective',
        behaviorNotes: 'Excellent with children. House trained.',
        medicalHistory: 'Recent dental cleaning, all vaccinations current',
        photos: ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400'],
        videos: [],
        compatibilityScore: 92,
        availabilityStatus: 'Available',
        createdAt: new Date().toISOString()
      }
    ]

    const sampleShelters = [
      {
        shelterId: '1',
        name: 'Happy Paws Rescue',
        address: '123 Main St, Anytown, USA',
        contactEmail: 'info@happypaws.org',
        contactPhone: '(555) 123-4567',
        website: 'https://happypaws.org',
        description: 'Dedicated to finding loving homes for abandoned pets.',
        mission: 'Every pet deserves a loving home.',
        subscriptionTier: 'Pro',
        createdAt: new Date().toISOString()
      },
      {
        shelterId: '2',
        name: 'City Animal Shelter',
        address: '456 Oak Ave, Downtown, USA',
        contactEmail: 'contact@cityanimals.gov',
        contactPhone: '(555) 987-6543',
        website: 'https://cityanimals.gov',
        description: 'Municipal animal shelter serving the community.',
        mission: 'Protecting and caring for our community\'s animals.',
        subscriptionTier: 'Enterprise',
        createdAt: new Date().toISOString()
      }
    ]

    setPets(samplePets)
    setShelters(sampleShelters)
  }

  const calculateCompatibility = (userProfile, pet) => {
    // Simple AI matching algorithm simulation
    let score = 70 // Base score

    // Lifestyle compatibility
    if (userProfile.lifestyle === 'Active' && pet.temperament.includes('Energetic')) {
      score += 15
    }
    if (userProfile.lifestyle === 'Calm' && pet.temperament.includes('Calm')) {
      score += 15
    }

    // Home type compatibility
    if (userProfile.homeType === 'House' && pet.species === 'Dog') {
      score += 10
    }
    if (userProfile.homeType === 'Apartment' && pet.species === 'Cat') {
      score += 10
    }

    // Children compatibility
    if (userProfile.children && pet.behaviorNotes.includes('children')) {
      score += 10
    }

    return Math.min(score, 100)
  }

  const applyForPet = (userId, petId) => {
    const newApplication = {
      applicationId: Date.now().toString(),
      userId,
      petId,
      applicationDate: new Date().toISOString(),
      status: 'Submitted',
      notes: '',
      createdAt: new Date().toISOString()
    }

    setApplications(prev => [...prev, newApplication])
    return newApplication
  }

  const requestTrialFoster = (applicationId, startDate, endDate) => {
    const newTrialFoster = {
      trialFosterId: Date.now().toString(),
      applicationId,
      startDate,
      endDate,
      status: 'Scheduled',
      notes: '',
      createdAt: new Date().toISOString()
    }

    setTrialFosters(prev => [...prev, newTrialFoster])
    return newTrialFoster
  }

  const value = {
    pets,
    setPets,
    applications,
    setApplications,
    trialFosters,
    setTrialFosters,
    shelters,
    setShelters,
    calculateCompatibility,
    applyForPet,
    requestTrialFoster
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}