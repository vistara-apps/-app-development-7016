import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  Settings, 
  Users,
  MessageCircle,
  Share,
  Heart,
  Calendar
} from 'lucide-react'

const VirtualMeetup = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isConnected, setIsConnected] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState('connecting')
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [showChat, setShowChat] = useState(false)

  // Simulate connection process
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnected(true)
      setConnectionStatus('connected')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-2xl font-semibold text-text mb-4">Sign In Required</h1>
          <p className="text-muted">Please sign in to join virtual meetups.</p>
        </div>
      </div>
    )
  }

  const handleEndCall = () => {
    navigate('/applications')
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        sender: user.firstName,
        text: newMessage,
        timestamp: new Date().toLocaleTimeString()
      }
      setMessages(prev => [...prev, message])
      setNewMessage('')
    }
  }

  const toggleVideo = () => setIsVideoOn(!isVideoOn)
  const toggleAudio = () => setIsAudioOn(!isAudioOn)

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
            <span className="text-white text-sm">
              {connectionStatus === 'connecting' ? 'Connecting...' : 'Virtual Meetup - Buddy'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-gray-300 text-sm">Meeting ID: {id}</span>
            <button className="p-2 text-gray-300 hover:text-white transition-colors duration-150">
              <Share className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Video Area */}
        <div className="flex-1 relative">
          {connectionStatus === 'connecting' ? (
            <div className="flex items-center justify-center h-full bg-gray-800">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-white text-lg mb-2">Connecting to virtual meetup...</p>
                <p className="text-gray-400 text-sm">Please wait while we establish the connection</p>
              </div>
            </div>
          ) : (
            <div className="h-full bg-gray-800 relative">
              {/* Main Video */}
              <div className="h-full flex items-center justify-center">
                {isVideoOn ? (
                  <div className="relative w-full h-full max-w-4xl max-h-[600px] bg-gray-700 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Video className="h-16 w-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg">Shelter Representative Video</p>
                        <p className="text-sm text-gray-400 mt-2">
                          You're now connected with the shelter to meet Buddy
                        </p>
                      </div>
                    </div>
                    
                    {/* Overlay Info */}
                    <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-2 rounded-lg">
                      <p className="text-sm font-medium">Happy Paws Rescue</p>
                      <p className="text-xs text-gray-300">Sarah - Adoption Coordinator</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full max-w-4xl max-h-[600px] bg-gray-700 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <VideoOff className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Video is off</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Self Video (Picture-in-Picture) */}
              <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-600 rounded-lg overflow-hidden border-2 border-gray-500">
                <div className="h-full flex items-center justify-center">
                  {isVideoOn ? (
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-lg mb-2">
                        {user.firstName[0]}
                      </div>
                      <p className="text-sm">{user.firstName}</p>
                    </div>
                  ) : (
                    <div className="text-center text-gray-400">
                      <VideoOff className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-xs">Video off</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Pet Info Overlay */}
              <div className="absolute top-4 right-4 bg-white/95 rounded-lg p-4 max-w-xs">
                <div className="flex items-start space-x-3">
                  <img
                    src="/api/placeholder/60/60"
                    alt="Buddy"
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-text">Buddy</h3>
                    <p className="text-sm text-muted">Golden Retriever • 3 years</p>
                    <div className="flex items-center mt-2">
                      <Heart className="h-4 w-4 text-red-500 mr-1" />
                      <span className="text-xs text-muted">95% Match</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-80 bg-surface border-l border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-text">Chat</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="text-center">
                <p className="text-xs text-muted">Meetup started at {new Date().toLocaleTimeString()}</p>
              </div>
              
              {messages.map((message) => (
                <div key={message.id} className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-medium text-text">{message.sender}</span>
                    <span className="text-xs text-muted">{message.timestamp}</span>
                  </div>
                  <p className="text-sm text-text">{message.text}</p>
                </div>
              ))}
            </div>
            
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <button
                  type="submit"
                  className="btn-primary px-4 py-2 text-sm"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex items-center space-x-4 bg-white/90 backdrop-blur-sm rounded-xl px-6 py-3 shadow-lg">
          <button
            onClick={toggleVideo}
            className={`p-3 rounded-full transition-colors duration-150 ${
              isVideoOn 
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                : 'bg-red-100 text-red-600 hover:bg-red-200'
            }`}
          >
            {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
          </button>
          
          <button
            onClick={toggleAudio}
            className={`p-3 rounded-full transition-colors duration-150 ${
              isAudioOn 
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                : 'bg-red-100 text-red-600 hover:bg-red-200'
            }`}
          >
            {isAudioOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </button>
          
          <button
            onClick={() => setShowChat(!showChat)}
            className="p-3 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors duration-150"
          >
            <MessageCircle className="h-5 w-5" />
          </button>
          
          <button className="p-3 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors duration-150">
            <Settings className="h-5 w-5" />
          </button>
          
          <div className="w-px h-8 bg-gray-300"></div>
          
          <button
            onClick={handleEndCall}
            className="p-3 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors duration-150"
          >
            <Phone className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="absolute top-20 left-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
          <button className="flex items-center w-full px-3 py-2 text-sm text-text hover:bg-gray-100 rounded-lg transition-colors duration-150">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Follow-up
          </button>
          <button className="flex items-center w-full px-3 py-2 text-sm text-text hover:bg-gray-100 rounded-lg transition-colors duration-150">
            <Heart className="h-4 w-4 mr-2" />
            Add to Favorites
          </button>
        </div>
      </div>
    </div>
  )
}

export default VirtualMeetup