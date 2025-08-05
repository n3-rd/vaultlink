// App.tsx
import React from 'react'
import { AuthProvider, useAuth } from './components/auth'
import Protected from './components/protected'

function LoginForm() {
  const { login } = useAuth()
  const [email, setEmail] = React.useState('')
  return (
    <form
      onSubmit={e => {
        e.preventDefault()
        login(email)
      }}
    >
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit">Send Login Link</button>
    </form>
  )
}

function Dashboard() {
  return <div>You're logged in with Storacha!</div>
}

export default function App() {
  return (
    <AuthProvider>
      <Protected>
        <Dashboard />
      </Protected>
     <LoginForm/>
    </AuthProvider>
  )
}
