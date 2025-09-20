import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import PetBrowser from './pages/PetBrowser'
import PetDetails from './pages/PetDetails'
import Profile from './pages/Profile'
import ShelterDashboard from './pages/ShelterDashboard'
import Applications from './pages/Applications'
import VirtualMeetup from './pages/VirtualMeetup'
import TrialFoster from './pages/TrialFoster'

function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={user ? <Dashboard /> : <Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="pets" element={<PetBrowser />} />
        <Route path="pets/:id" element={<PetDetails />} />
        <Route path="profile" element={<Profile />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="shelter" element={<ShelterDashboard />} />
        <Route path="applications" element={<Applications />} />
        <Route path="meetup/:id" element={<VirtualMeetup />} />
        <Route path="trial-foster/:id" element={<TrialFoster />} />
      </Route>
    </Routes>
  )
}

export default App