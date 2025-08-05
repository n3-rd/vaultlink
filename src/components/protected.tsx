// Protected.tsx
import React from 'react'
import { useAuth } from './auth'

type ProtectedProps = {
  children: React.ReactNode
}

const Protected: React.FC<ProtectedProps> = ({ children }) => {
  const { loading, client } = useAuth()

  if (loading) return <div>Loading...</div>
  if (!client) return <div>Please log in.</div>

  return <>{children}</>
}

export default Protected
