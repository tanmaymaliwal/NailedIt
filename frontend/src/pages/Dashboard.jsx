

export default function Dashboard({user, setUser}) {
  

  return (
    <main>
      
      <p>Welcome, {user.name}</p>
      <p>{user.primaryEmailAddress?.emailAddress}</p>
    </main>
  )
}