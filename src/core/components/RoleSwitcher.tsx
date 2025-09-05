import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Card } from '../../ds/components/common/Card'

export type UserRole = 'User' | 'Admin'

interface RoleSwitcherProps {
  currentRole: UserRole
  onRoleChange?: (role: UserRole) => void
  isOpen: boolean
  onClose: () => void
}

const roleConfig = {
  User: { 
    label: 'User',
    description: 'End user portal access',
    portal: 'user'
  },
  Admin: { 
    label: 'Admin',
    description: 'Administrator portal access',
    portal: 'admin' 
  }
} as const

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ 
  currentRole, 
  onRoleChange,
  isOpen,
  onClose 
}) => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleRoleChange = (newRole: UserRole) => {
    const roleInfo = roleConfig[newRole]
    
    // Navigate to appropriate portal based on role
    if (roleInfo.portal === 'admin' && location.pathname.startsWith('/app')) {
      navigate('/admin/dashboard')
    } else if (roleInfo.portal === 'user' && location.pathname.startsWith('/admin')) {
      navigate('/app/home')
    }
    
    onRoleChange?.(newRole)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="absolute right-0 top-full mt-2 z-50">
      <Card className="p-[var(--ds-space-4)] min-w-max shadow-lg">
        <div className="mb-[var(--ds-space-3)]">
          <h3 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
            Switch Role
          </h3>
          <p className="text-body-s text-[var(--ds-color-text-muted)]">
            Current: {roleConfig[currentRole].label}
          </p>
        </div>
        
        <div className="space-y-[var(--ds-space-2)]">
          {(['User', 'Admin'] as const).map((role) => (
            <button
              key={role}
              onClick={() => handleRoleChange(role)}
              className={`w-full text-left p-[var(--ds-space-3)] rounded-[var(--ds-radius-sm)] transition-colors ${
                currentRole === role
                  ? 'bg-[var(--ds-color-intent-primary)] text-white'
                  : 'hover:bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-text-primary)]'
              }`}
            >
              <div className="text-body-m font-medium">{roleConfig[role].label}</div>
              <div className={`text-body-s ${
                currentRole === role ? 'text-blue-100' : 'text-[var(--ds-color-text-muted)]'
              }`}>
                {roleConfig[role].description}
              </div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}

export const useRole = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>('User')
  
  return {
    currentRole,
    setRole: setCurrentRole
  }
}