import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { User, Home, Heart, Calendar, Save } from 'lucide-react'

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    profile: {
      lifestyle: user?.profile?.lifestyle || 'Active',
      allergies: user?.profile?.allergies || '',
      homeType: user?.profile?.homeType || 'Apartment',
      children: user?.profile?.children || false,
      pets: user?.profile?.pets || [],
      workSchedule: user?.profile?.workSchedule || 'Full-time',
      neighborhood: user?.profile?.neighborhood || ''
    }
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (name.startsWith('profile.')) {
      const profileField = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          [profileField]: type === 'checkbox' ? checked : value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      updateProfile(formData)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Failed to update profile:', error)
    } finally {
      setSaving(false)
    }
  }

  const completionScore = () => {
    const fields = [
      formData.firstName,
      formData.lastName,
      formData.email,
      formData.profile.lifestyle,
      formData.profile.homeType,
      formData.profile.workSchedule
    ]
    const filledFields = fields.filter(field => field && field.length > 0).length
    return Math.round((filledFields / fields.length) * 100)
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Profile Settings
          </h1>
          <p className="text-muted-foreground">
            Update your information to get better pet matches
          </p>
        </div>

        {/* Profile Completion */}
        <div className="card p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Profile Completion</h2>
            <span className="text-2xl font-bold text-primary">{completionScore()}%</span>
          </div>
          <div className="w-full bg-border rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionScore()}%` }}
            ></div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Complete your profile to get more accurate pet matches
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="h-6 w-6 text-accent" />
              <h2 className="text-xl font-semibold text-foreground">Basic Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
            </div>
          </div>

          {/* Lifestyle Preferences */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="h-6 w-6 text-accent" />
              <h2 className="text-xl font-semibold text-foreground">Lifestyle & Preferences</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Lifestyle
                </label>
                <select
                  name="profile.lifestyle"
                  value={formData.profile.lifestyle}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="Active">Active</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Calm">Calm</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Work Schedule
                </label>
                <select
                  name="profile.workSchedule"
                  value={formData.profile.workSchedule}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Remote">Remote Work</option>
                  <option value="Retired">Retired</option>
                  <option value="Student">Student</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Allergies (optional)
                </label>
                <input
                  type="text"
                  name="profile.allergies"
                  value={formData.profile.allergies}
                  onChange={handleChange}
                  className="input"
                  placeholder="e.g., cat dander, specific breeds"
                />
              </div>
            </div>
          </div>

          {/* Living Situation */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Home className="h-6 w-6 text-accent" />
              <h2 className="text-xl font-semibold text-foreground">Living Situation</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Home Type
                </label>
                <select
                  name="profile.homeType"
                  value={formData.profile.homeType}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Condo">Condo</option>
                  <option value="Farm">Farm</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Neighborhood (optional)
                </label>
                <input
                  type="text"
                  name="profile.neighborhood"
                  value={formData.profile.neighborhood}
                  onChange={handleChange}
                  className="input"
                  placeholder="e.g., Downtown, Suburbs"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="profile.children"
                  checked={formData.profile.children}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary focus:ring-primary border-border rounded"
                />
                <span className="text-sm text-foreground">I have children at home</span>
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>

          {/* Success Message */}
          {saved && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
              Profile updated successfully! Your pet matches will be updated based on your new preferences.
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default Profile