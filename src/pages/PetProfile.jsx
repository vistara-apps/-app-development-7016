import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'
import { 
  ArrowLeft, 
  Heart, 
  Share, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  Mail,
  Video,
  Clock,
  Shield,
  Check
} from 'lucide-react'

const PetProfile = () => {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const { pets, submitApplication, requestTrialFoster, calculateCompatibilityScore } = useApp()
  const [activeTab, setActiveTab] = useState('about')
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [applicationData, setApplicationData] = useState({
    message: '',
    availableDate: '',
    interestedInTrialFoster: false
  })

  const pet = pets.find(p => p.petId === id)

  if (!pet) {
    return (
      <div className="min-h-screen bg-bg py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl font-semibold text-text mb-4">Pet Not Found</h1>
          <Link to="/browse" className="btn-primary">
            Browse Other Pets
          </Link>
        </div>
      </div>
    )
  }

  const compatibilityScore = isAuthenticated && user?.profile 
    ? calculateCompatibilityScore(user.profile, pet)
    : null

  const handleApplication = async () => {
    if (!isAuthenticated) {
      alert('Please sign in to apply for adoption')
      return
    }

    try {
      const application = await submitApplication(pet.petId, user)
      
      if (applicationData.interestedInTrialFoster) {
        const startDate = new Date(applicationData.availableDate)
        const endDate = new Date(startDate)
        endDate.setDate(endDate.getDate() + 14) // 2 week trial
        
        await requestTrialFoster(
          application.applicationId,
          startDate.toISOString(),
          endDate.toISOString()
        )
      }
      
      setShowApplicationModal(false)
      alert('Application submitted successfully!')
    } catch (error) {
      alert('Failed to submit application. Please try again.')
    }
  }

  const tabs = [
    { id: 'about', label: 'About' },
    { id: 'behavior', label: 'Behavior' },
    { id: 'medical', label: 'Medical' },
    { id: 'shelter', label: 'Shelter Info' }
  ]

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/browse"
            className="inline-flex items-center text-muted hover:text-text transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Browse
          </Link>
        </div>

        {/* Pet Header */}
        <div className="card p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pet Image */}
            <div className="relative">
              <img
                src={pet.photos[0] || '/api/placeholder/400/300'}
                alt={pet.name}
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
              
              {compatibilityScore && (
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-2 rounded-lg font-medium">
                  {Math.round(compatibilityScore * 100)}% Match
                </div>
              )}
            </div>

            {/* Pet Info */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-text">{pet.name}</h1>
                <div className="flex gap-2">
                  <button className="p-2 text-muted hover:text-red-500 transition-colors duration-150">
                    <Heart className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-muted hover:text-text transition-colors duration-150">
                    <Share className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-muted">
                  <User className="h-4 w-4 mr-2" />
                  <span>{pet.breed} • {pet.gender} • {pet.age} years old</span>
                </div>
                
                <div className="flex items-center text-muted">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{pet.location}</span>
                </div>
                
                <div className="flex items-center text-green-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{pet.availabilityStatus}</span>
                </div>
              </div>

              {/* Temperament Tags */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-text mb-2">Temperament</h3>
                <div className="flex flex-wrap gap-2">
                  {pet.temperament.map((trait, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowApplicationModal(true)}
                  className="btn-primary flex-1"
                  disabled={!isAuthenticated}
                >
                  Apply for Adoption
                </button>
                
                <button className="btn-outline flex items-center justify-center">
                  <Video className="h-4 w-4 mr-2" />
                  Virtual Meetup
                </button>
              </div>

              {!isAuthenticated && (
                <p className="text-muted text-sm mt-3">
                  Please sign in to apply for adoption or schedule a virtual meetup.
                </p>
              )}
            </div>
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
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'about' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-text mb-3">About {pet.name}</h3>
                  <p className="text-muted leading-relaxed">
                    {pet.behaviorNotes}
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-text mb-2">Basic Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted">Species:</span>
                        <span className="text-text">{pet.species}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted">Breed:</span>
                        <span className="text-text">{pet.breed}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted">Age:</span>
                        <span className="text-text">{pet.age} years</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted">Gender:</span>
                        <span className="text-text">{pet.gender}</span>
                      </div>
                    </div>
                  </div>
                  
                  {compatibilityScore && (
                    <div>
                      <h4 className="font-medium text-text mb-2">Compatibility Score</h4>
                      <div className="bg-primary/10 rounded-lg p-4">
                        <div className="text-2xl font-bold text-primary mb-1">
                          {Math.round(compatibilityScore * 100)}%
                        </div>
                        <p className="text-sm text-muted">
                          Based on your lifestyle preferences
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'behavior' && (
              <div>
                <h3 className="text-lg font-semibold text-text mb-3">Behavior & Personality</h3>
                <p className="text-muted leading-relaxed mb-4">
                  {pet.behaviorNotes}
                </p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {pet.temperament.map((trait, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Check className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-text">{trait}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'medical' && (
              <div>
                <h3 className="text-lg font-semibold text-text mb-3">Medical History</h3>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-green-800 mb-1">Health Status</h4>
                      <p className="text-green-700 text-sm">{pet.medicalHistory}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'shelter' && (
              <div>
                <h3 className="text-lg font-semibold text-text mb-3">Shelter Information</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-text mb-2">{pet.shelterName}</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-muted">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{pet.location}</span>
                      </div>
                      <div className="flex items-center text-muted">
                        <Phone className="h-4 w-4 mr-2" />
                        <span>(555) 123-4567</span>
                      </div>
                      <div className="flex items-center text-muted">
                        <Mail className="h-4 w-4 mr-2" />
                        <span>info@shelter.org</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Application Modal */}
        {showApplicationModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-xl max-w-md w-full p-6 animate-fade-in">
              <h2 className="text-xl font-semibold text-text mb-4">
                Apply to Adopt {pet.name}
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Message to Shelter
                  </label>
                  <textarea
                    value={applicationData.message}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell the shelter why you'd be a great match for this pet..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Available Date
                  </label>
                  <input
                    type="date"
                    value={applicationData.availableDate}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, availableDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="trialFoster"
                    checked={applicationData.interestedInTrialFoster}
                    onChange={(e) => setApplicationData(prev => ({ ...prev, interestedInTrialFoster: e.target.checked }))}
                    className="mt-1 mr-3"
                  />
                  <label htmlFor="trialFoster" className="text-sm text-text">
                    I'm interested in a trial foster period before finalizing the adoption
                  </label>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowApplicationModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApplication}
                  className="flex-1 btn-primary"
                >
                  Submit Application
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PetProfile