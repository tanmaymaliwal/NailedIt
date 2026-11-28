import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@clerk/react'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import { getCurrentUser } from './apis/user.api.js'
import { getResume } from './apis/resume.api.js'
import { setResume } from './redux/resumeSlice.js'
import { useDispatch } from 'react-redux'
import Scorer from './pages/Scorer.jsx'
import ResumeBuilder from './pages/ResumeBuilder.jsx'
import InterviewStart from './pages/InterviewStart.jsx'
import InterviewPage from './pages/InterviewPage.jsx'
import InterviewReport from './pages/InterviewReport.jsx'
import Roadmap from './pages/Roadmap.jsx'
import Billing from './pages/Billing.jsx'

export default function App() {
  const { isLoaded, isSignedIn } = useAuth()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()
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

  useEffect(()=>{

    const getResumeData = async()=>{
      const result = await getResume()
      dispatch(setResume(result?.data))
    }

    getResumeData()

  },[])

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
      <Route path='/' element={
      user ? <Navigate to="/dashboard" replace/> : <Home setUser={setUser}/>
      }/>

    <Route path='/dashboard' element={
      user ? <Dashboard user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>

      <Route path='/scorer' element={
      user ? <Scorer user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>

      <Route path='/resume' element={
      user ? <ResumeBuilder user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>

      <Route path='/interview' element={
      user ? <InterviewStart user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>

      <Route path='/interview/:id' element={
      user ? <InterviewPage user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>

      <Route path='/interview/:id/report' element={
      user ? <InterviewReport user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>

<Route path='/roadmap' element={
      user ? <Roadmap user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>


<Route path='/billing' element={
      user ? <Billing user={user} setUser={setUser}/> 
      : <Navigate to="/" replace/> }/>
</Routes>


  )
}