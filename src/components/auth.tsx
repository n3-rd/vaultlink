// auth.tsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import { create } from '@storacha/client'
import { load } from '@tauri-apps/plugin-store'

type AuthContextValue = {
  client: any | null
  loading: boolean
  login: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextValue>({
  client: null,
  loading: true,
  login: async () => {},
})

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [client, setClient] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const c = await create()
      const store = await load('auth.json')
      const email = await store.get('email')
      if (email) {
        try {
          await c.login(email as `${string}@${string}`)
          setClient(c)
        } catch (e) {
          console.error('Login failed or timed out:', e)
        }
      }
      setLoading(false)
    })()
  }, [])

  const login = async (email: string) => {
    const c = await create()
    const account = await c.login(email as `${string}@${string}`)
    await account.plan.wait() // wait for user to select a plan
    const store = await load('auth.json')
    await store.set('email', email)
    await store.save()
    setClient(c)
  }

  return (
    <AuthContext.Provider value={{ client, loading, login }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
