import { useEffect, useState } from 'react'
import api from '../lib/axios'

export default function Dashboard() {
  const [me, setMe] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .post('/api/auth/login')
      .then((res) => setMe(res.data))
      .catch((err) => setError(err.response?.data?.error || err.message))
  }, [])

  if (error) return <p>Error: {error}</p>

  return (
    <main>
      <h2>Dashboard</h2>
      <pre>{JSON.stringify(me, null, 2)}</pre>
    </main>
  )
}