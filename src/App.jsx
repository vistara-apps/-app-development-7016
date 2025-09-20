import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { AppProvider } from './contexts/AppContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import BrowsePets from './pages/BrowsePets'
import PetProfile from './pages/PetProfile'
import AdopterProfile from './pages/AdopterProfile'
import ShelterDashboard from './pages/ShelterDashboard'
import Applications from './pages/Applications'
import TrialFosters from './pages/TrialFosters'
import VirtualMeetup from './pages/VirtualMeetup'

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowsePets />} />
            <Route path="/pet/:id" element={<PetProfile />} />
            <Route path="/profile" element={<AdopterProfile />} />
            <Route path="/shelter/dashboard" element={<ShelterDashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/trial-fosters" element={<TrialFosters />} />
            <Route path="/meetup/:id" element={<VirtualMeetup />} />
          </Routes>
        </Layout>
      </AppProvider>
    </AuthProvider>
  )
}

export default App