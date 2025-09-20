import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { useAuth } from '../contexts/AuthContext'
import CompatibilityMeter from '../components/CompatibilityMeter'
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Shield, 
  User, 
  Phone, 
  Mail,
  Video,
  ArrowLeft,
  CheckCircle
} from 'lucide-react'

const PetDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, shelters, calculateCompatibility, applyForPet } = useApp()
  const { user } = useAuth()
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)

  const pet = pets.find(p => p.petId === id)
  const shelter = shelters.find(s => s.shelterId === pet?.shelterId)

  if (!pet) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Pet not found</h2>
          <p className="text-muted-foreground mb-4">The pet you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/pets')} className="btn-primary">
            Browse Pets
          </button>
        </div>
      </div>
    )
  }

  const compatibilityScore = user ? calculateCompatibility(user.profile, pet) : null

  const handleApply = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    setApplying(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      applyForPet(user.userId, pet.petId)
      setApplied(true)
    } catch (error) {
      console.error('Application failed:', error)
    } finally {
      setApplying(false)
    }
  }

  const handleVirtualMeetup = () => {
    navigate(`/meetup/${pet.petId}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4">
          <button
            onClick={() => navigate('/pets')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Browse
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pet Images */}
            <div className="card overflow-hidden">
              <img
                src={pet.photos[0]}
                alt={pet.name}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Pet Information */}
            <div className="card p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{pet.name}</h1>
                  <p className="text-xl text-muted-foreground">
                    {pet.breed} • {pet.gender} • {pet.age} {pet.age === 1 ? 'year' : 'years'} old
                  </p>
                </div>
                {compatibilityScore && (
                  <CompatibilityMeter score={compatibilityScore} size="lg" />
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-background rounded-lg">
                  <User className="h-6 w-6 text-accent mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">{pet.gender}</p>
                  <p className="text-xs text-muted-foreground">Gender</p>
                </div>
                <div className="text-center p-4 bg-background rounded-lg">
                  <Calendar className="h-6 w-6 text-accent mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">{pet.age} years</p>
                  <p className="text-xs text-muted-foreground">Age</p>
                </div>
                <div className="text-center p-4 bg-background rounded-lg">
                  <Shield className="h-6 w-6 text-accent mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Vaccinated</p>
                  <p className="text-xs text-muted-foreground">Health</p>
                </div>
                <div className="text-center p-4 bg-background rounded-lg">
                  <Heart className="h-6 w-6 text-accent mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Available</p>
                  <p className="text-xs text-muted-foreground">Status</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Temperament</h3>
                  <p className="text-muted-foreground">{pet.temperament}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">About {pet.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{pet.behaviorNotes}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Medical History</h3>
                  <p className="text-muted-foreground">{pet.medicalHistory}</p>
                </div>
              </div>
            </div>

            {/* Compatibility Analysis */}
            {user && compatibilityScore && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Why {pet.name} is a great match for you
                </h3>
                <div className="space-y-3">
                  {user.profile.lifestyle === 'Active' && pet.temperament.includes('Energetic') && (
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-muted-foreground">
                        Your active lifestyle matches {pet.name}'s energetic temperament
                      </span>
                    </div>
                  )}
                  {user.profile.homeType === 'House' && pet.species === 'Dog' && (
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-muted-foreground">
                        Your house provides excellent space for a dog
                      </span>
                    </div>
                  )}
                  {user.profile.children && pet.behaviorNotes.includes('children') && (
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-muted-foreground">
                        {pet.name} is great with children
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Application Card */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Interested in {pet.name}?
              </h3>
              
              {applied ? (
                <div className="text-center py-4">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Application Submitted!</h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    The shelter will review your application and get back to you soon.
                  </p>
                  <button
                    onClick={() => navigate('/applications')}
                    className="btn-outline w-full"
                  >
                    View My Applications
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={handleApply}
                    disabled={applying}
                    className="btn-primary w-full"
                  >
                    {applying ? 'Submitting...' : 'Apply to Adopt'}
                  </button>
                  
                  <button
                    onClick={handleVirtualMeetup}
                    className="btn-outline w-full flex items-center justify-center gap-2"
                  >
                    <Video className="h-4 w-4" />
                    Virtual Meetup
                  </button>
                  
                  <button className="btn-outline w-full">
                    <Heart className="h-4 w-4 mr-2" />
                    Save Pet
                  </button>
                </div>
              )}
            </div>

            {/* Shelter Information */}
            {shelter && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Shelter Information</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-foreground">{shelter.name}</p>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin className="h-4 w-4" />
                      {shelter.address}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Phone className="h-4 w-4" />
                      {shelter.contactPhone}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Mail className="h-4 w-4" />
                      {shelter.contactEmail}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm">
                    {shelter.description}
                  </p>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Facts</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Species</span>
                  <span className="font-medium text-foreground">{pet.species}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Breed</span>
                  <span className="font-medium text-foreground">{pet.breed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Age</span>
                  <span className="font-medium text-foreground">{pet.age} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gender</span>
                  <span className="font-medium text-foreground">{pet.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="font-medium text-green-600">{pet.availabilityStatus}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PetDetails