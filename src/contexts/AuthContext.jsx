import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userTier, setUserTier] = useState('free')

  const handleSignup = () => {
    setIsAuthenticated(true)
    setUserTier('free')
  }

  const handleUpgrade = () => {
    setIsAuthenticated(true)
    setUserTier('paid')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUserTier('free')
  }

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      userTier,
      handleSignup,
      handleUpgrade,
      handleLogout
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
