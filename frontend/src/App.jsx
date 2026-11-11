import { Routes, Route } from 'react-router-dom'

import { useEffect } from 'react'

import { useAuth } from '@clerk/react'
import api from './lib/axios'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'

export default function App() {
  const { isLoaded, isSignedIn } = useAuth()

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return
    api
      .post('/api/auth/login')
      .then((res) => console.log('User synced:', res.data))
      .catch((err) => console.error(err.response?.data?.error || err.message))
  }, [isLoaded, isSignedIn])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}