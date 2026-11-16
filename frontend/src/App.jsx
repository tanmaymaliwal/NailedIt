import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@clerk/react'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import { getCurrentUser } from './apis/user.api.js'

export default function App() {
  const { isLoaded, isSignedIn } = useAuth()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isLoaded) return

    if (!isSignedIn) {
      setUser(null)
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)
    getCurrentUser()
      .then((data) => {
        if (!cancelled) setUser(data?.user ?? null)
          
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [isLoaded, isSignedIn])

  // Show the bar only while Clerk loads, or while a signed-in user's data loads
  if (!isLoaded || (isSignedIn && loading)) {
    return (
      <div className="fixed top-0 left-0 w-full z-9999">
        <div className="h-1 bg-black animate-pulse w-full" />
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={user? <Navigate to="/dashboard"  replace/> :
      <Home setUser={setUser}/>} />
      <Route
        path="/dashboard"
        element={
          user ?
          <ProtectedRoute>
            <Dashboard user={user} setUser={setUser}/>
          </ProtectedRoute>: <Navigate to="/" replace/>
        }
      />
    </Routes>
  )
}