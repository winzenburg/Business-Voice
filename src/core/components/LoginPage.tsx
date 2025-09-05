import React, { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { canAccessUserPortal, canAccessAdminPortal } from '../types/auth'

export const LoginPage: React.FC = () => {
  const { auth, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const location = useLocation()

  const from = (location.state as any)?.from?.pathname || '/'

  // Redirect if already authenticated
  if (auth.user?.isAuthenticated) {
    // Redirect based on role if coming from root
    if (from === '/') {
      if (canAccessAdminPortal(auth.user)) {
        return <Navigate to="/admin/dashboard" replace />
      } else if (canAccessUserPortal(auth.user)) {
        return <Navigate to="/app/home" replace />
      }
    }
    return <Navigate to={from} replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(email, password)
  }

  const demoLogins = [
    { email: 'agent@company.com', role: 'Agent (User Portal)' },
    { email: 'employee@company.com', role: 'Employee (User Portal)' },
    { email: 'manager@company.com', role: 'Manager (User Portal)' },
    { email: 'admin@company.com', role: 'Admin (Admin Console)' },
    { email: 'super@company.com', role: 'SuperAdmin (Admin Console)' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-[var(--ds-space-8)]">
      <div className="max-w-md w-full">
        <Card className="p-[var(--ds-space-8)]">
          <div className="text-center mb-[var(--ds-space-8)]">
            <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
              Business Voice Exchange
            </h1>
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Sign in to continue
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-[var(--ds-space-4)]">
            <div>
              <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] text-body-m"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] text-body-m"
                placeholder="Enter your password"
                required
              />
            </div>

            {auth.error && (
              <div className="p-[var(--ds-space-3)] bg-red-50 border border-red-200 rounded-[var(--ds-radius-md)]">
                <p className="text-body-s text-red-700">{auth.error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              variant="primary" 
              size="md" 
              className="w-full"
              disabled={auth.isLoading}
            >
              {auth.isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-[var(--ds-space-8)] pt-[var(--ds-space-6)] border-t border-[var(--ds-color-border-subtle)]">
            <h3 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
              Demo Accounts
            </h3>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-4)]">
              Use any password with these demo emails:
            </p>
            <div className="space-y-[var(--ds-space-2)]">
              {demoLogins.map((demo, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setEmail(demo.email)}
                  className="w-full text-left p-[var(--ds-space-2)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors"
                >
                  <div className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                    {demo.email}
                  </div>
                  <div className="text-body-xs text-[var(--ds-color-text-muted)]">
                    {demo.role}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}