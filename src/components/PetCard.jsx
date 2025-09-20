import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, MapPin, Clock } from 'lucide-react'
import { clsx } from 'clsx'

const PetCard = ({ pet, variant = 'default', showCompatibility = false }) => {
  const isCompact = variant === 'compact'
  
  return (
    <div className={clsx(
      'card overflow-hidden hover:shadow-lg transition-all duration-300 group',
      isCompact ? 'p-4' : 'p-0'
    )}>
      <Link to={`/pet/${pet.petId}`} className="block">
        {/* Pet Image */}
        <div className={clsx(
          'relative overflow-hidden',
          isCompact ? 'h-32 rounded-lg' : 'h-48'
        )}>
          <img
            src={pet.photos[0] || '/api/placeholder/400/300'}
            alt={pet.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {showCompatibility && pet.compatibilityScore && (
            <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-lg text-xs font-medium">
              {Math.round(pet.compatibilityScore * 100)}% Match
            </div>
          )}
          
          <button className="absolute top-2 left-2 p-2 bg-white/90 rounded-full hover:bg-white transition-colors duration-150 opacity-0 group-hover:opacity-100">
            <Heart className="h-4 w-4 text-muted hover:text-red-500" />
          </button>
        </div>

        {/* Pet Info */}
        <div className={clsx('p-4', isCompact && 'p-0 pt-3')}>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-text text-lg">{pet.name}</h3>
            <span className="text-muted text-sm">{pet.age} {pet.age === 1 ? 'year' : 'years'}</span>
          </div>
          
          <p className="text-muted text-sm mb-2">{pet.breed} • {pet.gender}</p>
          
          <div className="flex items-center text-muted text-xs mb-3">
            <MapPin className="h-3 w-3 mr-1" />
            <span>{pet.location}</span>
          </div>
          
          {/* Temperament Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {pet.temperament.slice(0, isCompact ? 2 : 3).map((trait, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
              >
                {trait}
              </span>
            ))}
            {pet.temperament.length > (isCompact ? 2 : 3) && (
              <span className="text-muted text-xs px-2 py-1">
                +{pet.temperament.length - (isCompact ? 2 : 3)} more
              </span>
            )}
          </div>
          
          {/* Shelter Info */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted">{pet.shelterName}</span>
            <div className="flex items-center text-green-600">
              <Clock className="h-3 w-3 mr-1" />
              <span>{pet.availabilityStatus}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default PetCard