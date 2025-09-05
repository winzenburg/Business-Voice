import React from 'react'

// Token-based Button component following design system rules
// TODO: Replace with Button from @comcast/comcast-business-design-system

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive' | 'error'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = `
    inline-flex items-center justify-center 
    font-[var(--ds-font-weight-medium)] 
    rounded-[var(--ds-radius-sm)] 
    transition-all duration-200 
    focus:outline-none focus:ring-2 focus:ring-offset-2 
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const variants = {
    primary: `
      bg-[var(--ds-color-intent-primary)] 
      text-white 
      hover:opacity-90 
      focus:ring-[var(--ds-color-intent-primary)]
    `,
    secondary: `
      bg-[var(--ds-color-bg-surface)] 
      border border-[var(--ds-color-border-default)] 
      text-[var(--ds-color-text-primary)] 
      hover:bg-[var(--ds-color-bg-canvas)] 
      focus:ring-[var(--ds-color-intent-primary)]
    `,
    ghost: `
      bg-transparent 
      text-[var(--ds-color-text-primary)] 
      hover:bg-[var(--ds-color-bg-surface)] 
      focus:ring-[var(--ds-color-intent-primary)]
    `,
    destructive: `
      bg-[var(--ds-color-intent-destructive)] 
      text-white 
      hover:opacity-90 
      focus:ring-[var(--ds-color-intent-destructive)]
    `,
    error: `
      bg-[var(--ds-color-intent-destructive)] 
      text-white 
      hover:opacity-90 
      focus:ring-[var(--ds-color-intent-destructive)]
    `
  }

  const sizes = {
    sm: `h-8 px-[var(--ds-space-3)] text-[var(--ds-font-size-sm)]`,
    md: `h-10 px-[var(--ds-space-4)] text-[var(--ds-font-size-md)]`,
    lg: `h-12 px-[var(--ds-space-6)] text-[var(--ds-font-size-lg)]`
  }

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}