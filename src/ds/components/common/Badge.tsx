import React from 'react'

// Token-based Badge component following design system rules
// TODO: Replace with Badge from @comcast/comcast-business-design-system

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'error'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = ''
}) => {
  const baseStyles = `
    inline-flex items-center justify-center
    font-[var(--ds-font-weight-medium)]
    rounded-full
  `

  const variants = {
    default: 'bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-text-muted)]',
    primary: 'bg-[var(--ds-color-bg-info)] text-[var(--ds-color-intent-primary)]',
    secondary: 'bg-[var(--ds-color-bg-surface)] text-[var(--ds-color-text-primary)] border border-[var(--ds-color-border-default)]',
    success: 'bg-[var(--ds-color-bg-positive)] text-[var(--ds-color-status-positive)]',
    warning: 'bg-[var(--ds-color-bg-neutral)] text-[var(--ds-color-status-neutral)]',
    danger: 'bg-[var(--ds-color-bg-negative)] text-[var(--ds-color-status-negative)]',
    error: 'bg-[var(--ds-color-bg-negative)] text-[var(--ds-color-status-negative)]',
    info: 'bg-[var(--ds-color-bg-info)] text-[var(--ds-color-status-info)]'
  }

  const sizes = {
    sm: `px-[var(--ds-space-2)] py-[var(--ds-space-1)] text-[var(--ds-font-size-xs)]`,
    md: `px-[var(--ds-space-3)] py-[var(--ds-space-1)] text-[var(--ds-font-size-sm)]`,
    lg: `px-[var(--ds-space-4)] py-[var(--ds-space-2)] text-[var(--ds-font-size-md)]`
  }

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  )
}