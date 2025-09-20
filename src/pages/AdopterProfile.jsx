import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { User, Home, Heart, Users, Calendar, MapPin, Save } from 'lucide-react'

const AdopterProfile = () => {
  const { user, updateProfile } = useAuth()
  const [activeTab, setActiveTab] = useState('personal')
  const [formData, setFormData] = useState({
    ...user,
    profile: {
      lifestyle: '',
      homeType: '',
      allergies: [],
      children: false,
      pets: [],
      workSchedule: '',
      neighborhood: '',
      experience: '',
      preferences: {
        species: '',
        age: '',
        size: '',
        activityLevel: ''
      },
      ...user?.profile
    }
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (section, field, value) => {
    if (section === 'profile') {
      setFormData(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          [field]: value
        }
      }))
    } else if (section === 'preferences') {
      setFormData(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          preferences: {
            ...prev.profile.preferences,
            [field]: value
          }
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      await updateProfile(formData.profile)
      alert('Profile updated successfully!')
    } catch (error) {
      alert('Failed to update profile. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'lifestyle', label: 'Lifestyle', icon: Home },
    { id: 'preferences', label: 'Pet Preferences', icon: Heart }
  ]

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text mb-4">Your Profile</h1>
          <p className="text-muted">
            Help us find the perfect pet match by completing your profile information.
          </p>
        </div>

        <div className="card">
          {/* Tabs */}
          <div className="border-b border-gray-100">
            <nav className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 transition-colors duration-150 ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted hover:text-text'
                  }`}
                >
                  <tab.icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {activeTab === 'personal' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-text mb-4">Personal Information</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('', 'firstName', e.target.value)}
                      className="input"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('', 'lastName', e.target.value)}
                      className="input"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('', 'email', e.target.value)}
                    className="input"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Neighborhood/City
                  </label>
                  <input
                    type="text"
                    value={formData.profile.neighborhood}
                    onChange={(e) => handleInputChange('profile', 'neighborhood', e.target.value)}
                    className="input"
                    placeholder="e.g., Downtown San Francisco, CA"
                  />
                </div>
              </div>
            )}

            {activeTab === 'lifestyle' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-text mb-4">Lifestyle & Living Situation</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Home Type
                    </label>
                    <select
                      value={formData.profile.homeType}
                      onChange={(e) => handleInputChange('profile', 'homeType', e.target.value)}
                      className="input"
                    >
                      <option value="">Select home type</option>
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="condo">Condo</option>
                      <option value="townhouse">Townhouse</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Lifestyle
                    </label>
                    <select
                      value={formData.profile.lifestyle}
                      onChange={(e) => handleInputChange('profile', 'lifestyle', e.target.value)}
                      className="input"
                    >
                      <option value="">Select lifestyle</option>
                      <option value="very-active">Very Active</option>
                      <option value="active">Active</option>
                      <option value="moderate">Moderate</option>
                      <option value="calm">Calm</option>
                      <option value="sedentary">Sedentary</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Work Schedule
                  </label>
                  <select
                    value={formData.profile.workSchedule}
                    onChange={(e) => handleInputChange('profile', 'workSchedule', e.target.value)}
                    className="input"
                  >
                    <option value="">Select work schedule</option>
                    <option value="work-from-home">Work from Home</option>
                    <option value="part-time">Part-time (20-30 hours)</option>
                    <option value="full-time">Full-time (40+ hours)</option>
                    <option value="irregular">Irregular Schedule</option>
                    <option value="retired">Retired</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="children"
                      checked={formData.profile.children}
                      onChange={(e) => handleInputChange('profile', 'children', e.target.checked)}
                      className="mr-3"
                    />
                    <label htmlFor="children" className="text-sm text-text">
                      I have children living in my home
                    </label>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Current Pets
                  </label>
                  <textarea
                    value={formData.profile.pets.join(', ')}
                    onChange={(e) => handleInputChange('profile', 'pets', e.target.value.split(', ').filter(Boolean))}
                    className="input resize-none"
                    rows={3}
                    placeholder="List any current pets (e.g., 1 cat, 2 dogs)"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Pet Experience
                  </label>
                  <textarea
                    value={formData.profile.experience}
                    onChange={(e) => handleInputChange('profile', 'experience', e.target.value)}
                    className="input resize-none"
                    rows={4}
                    placeholder="Describe your experience with pets..."
                  />
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-text mb-4">Pet Preferences</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Preferred Species
                    </label>
                    <select
                      value={formData.profile.preferences.species}
                      onChange={(e) => handleInputChange('preferences', 'species', e.target.value)}
                      className="input"
                    >
                      <option value="">No preference</option>
                      <option value="dog">Dog</option>
                      <option value="cat">Cat</option>
                      <option value="both">Both Dogs and Cats</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Preferred Age
                    </label>
                    <select
                      value={formData.profile.preferences.age}
                      onChange={(e) => handleInputChange('preferences', 'age', e.target.value)}
                      className="input"
                    >
                      <option value="">No preference</option>
                      <option value="puppy-kitten">Puppy/Kitten (0-1 year)</option>
                      <option value="young">Young (1-3 years)</option>
                      <option value="adult">Adult (3-7 years)</option>
                      <option value="senior">Senior (7+ years)</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Preferred Size
                    </label>
                    <select
                      value={formData.profile.preferences.size}
                      onChange={(e) => handleInputChange('preferences', 'size', e.target.value)}
                      className="input"
                    >
                      <option value="">No preference</option>
                      <option value="small">Small (under 25 lbs)</option>
                      <option value="medium">Medium (25-60 lbs)</option>
                      <option value="large">Large (60-100 lbs)</option>
                      <option value="extra-large">Extra Large (100+ lbs)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Activity Level
                    </label>
                    <select
                      value={formData.profile.preferences.activityLevel}
                      onChange={(e) => handleInputChange('preferences', 'activityLevel', e.target.value)}
                      className="input"
                    >
                      <option value="">No preference</option>
                      <option value="low">Low - Prefers calm activities</option>
                      <option value="moderate">Moderate - Enjoys walks and play</option>
                      <option value="high">High - Needs lots of exercise</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Allergies
                  </label>
                  <input
                    type="text"
                    value={formData.profile.allergies.join(', ')}
                    onChange={(e) => handleInputChange('profile', 'allergies', e.target.value.split(', ').filter(Boolean))}
                    className="input"
                    placeholder="List any allergies (e.g., dog hair, cat dander)"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end mt-8">
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-4 w-4 mr-2" />
                {isLoading ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdopterProfile