import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { useAuth } from '../contexts/AuthContext'
import { 
  Calendar, 
  Clock, 
  Shield, 
  Heart, 
  CheckCircle,
  ArrowLeft,
  Home,
  AlertCircle,
  Phone
} from 'lucide-react'

const TrialFoster = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, shelters, requestTrialFoster } = useApp()
  const { user } = useAuth()
  
  const [selectedDuration, setSelectedDuration] = useState('7')
  const [startDate, setStartDate] = useState('')
  const [agreementAccepted, setAgreementAccepted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const pet = pets.find(p => p.petId === id)
  const shelter = shelters.find(s => s.shelterId === pet?.shelterId)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!agreementAccepted || !startDate) return

    setIsSubmitting(true)
    try {
      // Calculate end date
      const start = new Date(startDate)
      const end = new Date(start)
      end.setDate(start.getDate() + parseInt(selectedDuration))

      // Mock application ID - in real app this would come from user's applications
      const mockApplicationId = 'app_' + Date.now()
      
      await new Promise(resolve => setTimeout(resolve, 2000))
      requestTrialFoster(mockApplicationId, startDate, end.toISOString())
      setSubmitted(true)
    } catch (error) {
      console.error('Failed to submit trial foster request:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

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

  if (submitted) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="max-w-2xl mx-auto px-4 md:px-6">
          <div className="card p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-foreground mb-4">
              Trial Foster Request Submitted!
            </h1>
            <p className="text-muted-foreground mb-6">
              Your trial foster request for {pet.name} has been submitted successfully. 
              The shelter will review your request and contact you within 24-48 hours.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate('/applications')}
                className="btn-primary"
              >
                View My Applications
              </button>
              <button
                onClick={() => navigate(`/pets/${pet.petId}`)}
                className="btn-outline"
              >
                Back to {pet.name}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(`/pets/${pet.petId}`)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {pet.name}
          </button>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Trial Foster Program
          </h1>
          <p className="text-muted-foreground">
            Experience life with {pet.name} before making your final adoption decision
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pet Summary */}
            <div className="card p-6">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={pet.photos[0]}
                  alt={pet.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{pet.name}</h2>
                  <p className="text-muted-foreground">{pet.breed} • {pet.age} years • {pet.gender}</p>
                  <p className="text-sm text-muted-foreground">{shelter?.name}</p>
                </div>
              </div>
            </div>

            {/* Trial Foster Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Trial Foster Details
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Trial Duration
                    </label>
                    <select
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      className="input"
                      required
                    >
                      <option value="3">3 days (Weekend trial)</option>
                      <option value="7">7 days (1 week)</option>
                      <option value="14">14 days (2 weeks)</option>
                    </select>
                    <p className="text-sm text-muted-foreground mt-1">
                      Choose a duration that works best for your schedule
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Start Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="input"
                      required
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Select when you'd like to start the trial foster period
                    </p>
                  </div>
                </div>
              </div>

              {/* Agreement */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Trial Foster Agreement
                </h3>

                <div className="space-y-4 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Full Support Included</p>
                      <p>We provide all necessary supplies, food, and 24/7 support during the trial period.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Heart className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">No Obligation</p>
                      <p>You can return {pet.name} at any time during the trial with no questions asked.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Home className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Insurance Coverage</p>
                      <p>Emergency veterinary care is covered during the trial period.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-yellow-800 mb-1">Important Notes:</p>
                      <ul className="text-yellow-700 space-y-1 list-disc list-inside">
                        <li>Trial fosters are available to approved adopters only</li>
                        <li>A refundable security deposit may be required</li>
                        <li>All pets are spayed/neutered and up to date on vaccinations</li>
                        <li>You'll receive a trial foster kit with everything you need</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={agreementAccepted}
                      onChange={(e) => setAgreementAccepted(e.target.checked)}
                      className="h-4 w-4 text-primary focus:ring-primary border-border rounded mt-1"
                      required
                    />
                    <span className="text-sm text-foreground">
                      I understand and agree to the trial foster terms and conditions. 
                      I commit to providing a safe, loving environment for {pet.name} during the trial period.
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={!agreementAccepted || !startDate || isSubmitting}
                className="btn-primary w-full"
              >
                {isSubmitting ? 'Submitting Request...' : 'Submit Trial Foster Request'}
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* What to Expect */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                What to Expect
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Application Review</p>
                    <p className="text-sm text-muted-foreground">We'll review your request within 24-48 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Preparation</p>
                    <p className="text-sm text-muted-foreground">We'll prepare a trial foster kit for you</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Trial Period</p>
                    <p className="text-sm text-muted-foreground">Enjoy your time with {pet.name}!</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-semibold text-sm">4</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Decision</p>
                    <p className="text-sm text-muted-foreground">Adopt or return - no pressure!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Need Help?
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">{shelter?.contactPhone}</span>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  Our team is available 24/7 during trial foster periods to answer questions 
                  and provide support.
                </p>
                
                <button className="btn-outline w-full text-sm">
                  Contact Shelter
                </button>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Trial Foster Kit Includes
              </h3>
              
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Food and treats for the trial period
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Leash, collar, and ID tag
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Bed and favorite toys
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Medical records and instructions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  24/7 emergency contact info
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrialFoster