import { useUser } from '@clerk/react'

export default function Dashboard() {
  const { isLoaded, user } = useUser()

  if (!isLoaded) return <p>Loading...</p>

  return (
    <main>
      <h2>Dashboard</h2>
      <p>Welcome, {user.fullName}</p>
      <p>{user.primaryEmailAddress?.emailAddress}</p>
    </main>
  )
}