import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { canAccessUserPortal, canAccessAdminPortal } from '../types/auth'
import { Card } from '../../ds/components/common/Card'
import { Icon } from '../../ds/components/common/Icon'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiresRole: 'user' | 'admin'
}

const LoadingScreen: React.FC = () => (
  <div className="min-h-screen bg-[var(--ds-color-bg-canvas)] flex items-center justify-center">
    <Card className="p-[var(--ds-space-8)] text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--ds-color-intent-primary)] mx-auto mb-[var(--ds-space-4)]"></div>
      <p className="text-body-l text-[var(--ds-color-text-muted)]">Loading...</p>
    </Card>
  </div>
)

const UnauthorizedScreen: React.FC<{ requiredRole: 'user' | 'admin' }> = ({ requiredRole }) => (
  <div className="min-h-screen bg-[var(--ds-color-bg-canvas)] flex items-center justify-center">
    <Card className="p-[var(--ds-space-8)] text-center max-w-md">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-4)]">
        <Icon name="ban" size="xl" colorToken="ds-color-intent-error" />
      </div>
      <h1 className="text-title-l text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
        Access Denied
      </h1>
      <p className="text-body-l text-[var(--ds-color-text-muted)] mb-[var(--ds-space-4)]">
        You don't have permission to access the {requiredRole === 'admin' ? 'Admin Console' : 'User Portal'}.
      </p>
      <p className="text-body-s text-[var(--ds-color-text-muted)]">
        {requiredRole === 'admin' 
          ? 'Admin Console requires Admin or SuperAdmin role.'
          : 'User Portal requires Agent, Employee, or Manager role.'}
      </p>
    </Card>
  </div>
)

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiresRole }) => {
  const { auth } = useAuth()
  const location = useLocation()

  // Show loading screen while auth is being determined
  if (auth.isLoading) {
    return <LoadingScreen />
  }

  // Redirect to login if not authenticated
  if (!auth.user?.isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check role-based access
  const hasAccess = requiresRole === 'admin' 
    ? canAccessAdminPortal(auth.user)
    : canAccessUserPortal(auth.user)

  if (!hasAccess) {
    return <UnauthorizedScreen requiredRole={requiresRole} />
  }

  return <>{children}</>
}