import { useState, useEffect, createContext, useContext } from 'react'
import { User, AuthState, UserRole } from '../types/auth'

const AuthContext = createContext<{
  auth: AuthState
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  switchRole: (role: UserRole) => void
} | null>(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const useAuthState = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null
  })

  // Mock authentication - in real app this would connect to your auth service
  useEffect(() => {
    // Simulate loading user from localStorage or token validation
    const savedUser = localStorage.getItem('bv-user')
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser) as User
        setAuth({
          user,
          isLoading: false,
          error: null
        })
      } catch {
        localStorage.removeItem('bv-user')
        setAuth({
          user: null,
          isLoading: false,
          error: null
        })
      }
    } else {
      setAuth({
        user: null,
        isLoading: false,
        error: null
      })
    }
  }, [])

  const login = async (email: string, password: string) => {
    setAuth(prev => ({ ...prev, isLoading: true, error: null }))
    
    try {
      // Mock login - in real app this would call your API
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      
      // Mock user based on email domain for demo
      let role: UserRole = 'Employee'
      if (email.includes('admin')) {
        role = 'Admin'
      } else if (email.includes('super')) {
        role = 'SuperAdmin'  
      } else if (email.includes('manager')) {
        role = 'Manager'
      } else if (email.includes('agent')) {
        role = 'Agent'
      }

      const user: User = {
        id: '1',
        name: email.split('@')[0].replace(/\./g, ' '),
        email,
        role,
        isAuthenticated: true
      }

      localStorage.setItem('bv-user', JSON.stringify(user))
      setAuth({
        user,
        isLoading: false,
        error: null
      })
    } catch (error) {
      setAuth({
        user: null,
        isLoading: false,
        error: 'Login failed. Please try again.'
      })
    }
  }

  const logout = () => {
    localStorage.removeItem('bv-user')
    setAuth({
      user: null,
      isLoading: false,
      error: null
    })
  }

  const switchRole = (role: UserRole) => {
    if (auth.user) {
      const updatedUser = { ...auth.user, role }
      localStorage.setItem('bv-user', JSON.stringify(updatedUser))
      setAuth(prev => ({
        ...prev,
        user: updatedUser
      }))
    }
  }

  return {
    auth,
    login,
    logout,
    switchRole
  }
}

export { AuthContext }