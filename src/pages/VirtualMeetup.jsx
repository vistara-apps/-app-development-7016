import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { useAuth } from '../contexts/AuthContext'
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  Camera,
  Settings,
  Users,
  Clock,
  ArrowLeft
} from 'lucide-react'

const VirtualMeetup = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, shelters } = useApp()
  const { user } = useAuth()
  
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isConnected, setIsConnected] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [shelterConnected, setShelterConnected] = useState(false)

  const pet = pets.find(p => p.petId === id)
  const shelter = shelters.find(s => s.shelterId === pet?.shelterId)

  useEffect(() => {
    // Simulate connection process
    const connectTimer = setTimeout(() => {
      setIsConnected(true)
      setShelterConnected(true)
    }, 3000)

    return () => clearTimeout(connectTimer)
  }, [])

  useEffect(() => {
    // Call duration timer
    let interval
    if (isConnected) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isConnected])

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleEndCall = () => {
    navigate(`/pets/${pet.petId}`)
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

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(`/pets/${pet.petId}`)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-semibold">Virtual Meetup with {pet.name}</h1>
              <p className="text-gray-400 text-sm">{shelter?.name}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {isConnected && (
              <div className="flex items-center gap-2 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">{formatDuration(callDuration)}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-400">
              <Users className="h-4 w-4" />
              <span className="text-sm">{shelterConnected ? '2' : '1'} participants</span>
            </div>
          </div>
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-1 p-4">
        <div className="max-w-6xl mx-auto h-[calc(100vh-200px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
            {/* Main Video (Shelter/Pet) */}
            <div className="relative bg-gray-800 rounded-lg overflow-hidden">
              {isConnected ? (
                <div className="relative w-full h-full">
                  <img
                    src={pet.photos[0]}
                    alt="Shelter representative showing pet"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
                    <p className="font-medium">{shelter?.name}</p>
                    <p className="text-sm text-gray-300">Showing {pet.name}</p>
                  </div>
                  {!shelterConnected && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                        <p>Waiting for shelter to join...</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
                    <p className="text-lg font-medium mb-2">Connecting...</p>
                    <p className="text-gray-400">Setting up your virtual meetup</p>
                  </div>
                </div>
              )}
            </div>

            {/* Your Video */}
            <div className="relative bg-gray-800 rounded-lg overflow-hidden">
              {isVideoOn ? (
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </div>
                    <p className="font-medium">{user?.firstName} {user?.lastName}</p>
                    <p className="text-sm text-gray-300">You</p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                  <div className="text-center">
                    <VideoOff className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-400">Camera is off</p>
                  </div>
                </div>
              )}
              
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
                <p className="font-medium">You</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-800 border-t border-gray-700 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-4">
          <button
            onClick={() => setIsAudioOn(!isAudioOn)}
            className={`p-4 rounded-full transition-colors ${
              isAudioOn 
                ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {isAudioOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
          </button>

          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`p-4 rounded-full transition-colors ${
              isVideoOn 
                ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {isVideoOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
          </button>

          <button className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 text-white transition-colors">
            <Camera className="h-6 w-6" />
          </button>

          <button className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 text-white transition-colors">
            <Settings className="h-6 w-6" />
          </button>

          <button
            onClick={handleEndCall}
            className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition-colors"
          >
            <Phone className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Side Panel (if needed) */}
      {isConnected && (
        <div className="fixed top-20 right-4 w-80 max-h-[calc(100vh-120px)] bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-4 overflow-y-auto">
          <h3 className="font-semibold mb-4">About {pet.name}</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Breed</p>
              <p className="text-white">{pet.breed}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Age</p>
              <p className="text-white">{pet.age} years old</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Temperament</p>
              <p className="text-white">{pet.temperament}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">About</p>
              <p className="text-white text-sm">{pet.behaviorNotes}</p>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-700">
            <h4 className="font-medium mb-3">Quick Actions</h4>
            <div className="space-y-2">
              <button className="w-full btn-primary text-sm py-2">
                Schedule In-Person Visit
              </button>
              <button className="w-full btn-outline text-sm py-2">
                Request Trial Foster
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VirtualMeetup