import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password, userType = 'adopter') => {
    // Simulate login
    const userData = {
      userId: Date.now().toString(),
      email,
      userType,
      firstName: email.split('@')[0],
      lastName: 'User',
      profile: userType === 'adopter' ? {
        lifestyle: '',
        homeType: '',
        allergies: [],
        children: false,
        pets: [],
        workSchedule: '',
        neighborhood: ''
      } : null
    }
    
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    return userData
  }

  const register = async (userData) => {
    const newUser = {
      userId: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString()
    }
    
    setUser(newUser)
    localStorage.setItem('user', JSON.stringify(newUser))
    return newUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const updateProfile = (profileData) => {
    const updatedUser = { ...user, profile: { ...user.profile, ...profileData } }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}