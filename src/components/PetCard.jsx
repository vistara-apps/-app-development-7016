import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, MapPin, Calendar } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useApp } from '../contexts/AppContext'

const PetCard = ({ pet, variant = 'default' }) => {
  const { user } = useAuth()
  const { calculateCompatibility } = useApp()
  
  const compatibilityScore = user ? calculateCompatibility(user.profile, pet) : pet.compatibilityScore

  const isCompact = variant === 'compact'

  return (
    <div className={`card overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in ${isCompact ? 'max-w-sm' : ''}`}>
      <div className="relative">
        <img
          src={pet.photos[0] || '/api/placeholder/400/300'}
          alt={pet.name}
          className={`w-full object-cover ${isCompact ? 'h-48' : 'h-64'}`}
        />
        <div className="absolute top-2 right-2 bg-surface/90 backdrop-blur-sm rounded-full px-2 py-1">
          <span className="text-xs font-medium text-foreground">
            {compatibilityScore}% match
          </span>
        </div>
        <button className="absolute top-2 left-2 p-2 bg-surface/90 backdrop-blur-sm rounded-full hover:bg-surface transition-colors">
          <Heart className="h-4 w-4 text-muted-foreground hover:text-accent transition-colors" />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className={`font-semibold text-foreground ${isCompact ? 'text-lg' : 'text-xl'}`}>
            {pet.name}
          </h3>
          <span className={`text-muted-foreground ${isCompact ? 'text-sm' : 'text-base'}`}>
            {pet.age} {pet.age === 1 ? 'year' : 'years'}
          </span>
        </div>
        
        <p className="text-muted-foreground text-sm mb-3">
          {pet.breed} • {pet.gender}
        </p>
        
        <div className="flex items-center text-muted-foreground text-xs mb-3">
          <MapPin className="h-3 w-3 mr-1" />
          <span>Happy Paws Rescue</span>
        </div>
        
        <p className={`text-muted-foreground ${isCompact ? 'text-xs' : 'text-sm'} mb-4 line-clamp-2`}>
          {pet.behaviorNotes}
        </p>
        
        <div className="flex gap-2">
          <Link
            to={`/pets/${pet.petId}`}
            className="btn-primary flex-1 text-center"
          >
            View Details
          </Link>
          <Link
            to={`/meetup/${pet.petId}`}
            className="btn-outline px-3"
            title="Virtual Meetup"
          >
            📹
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PetCard