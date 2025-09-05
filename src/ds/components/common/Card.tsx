import React from 'react'

// Token-based Card component following design system rules
// TODO: Replace with Card from @comcast/comcast-business-design-system

interface CardProps {
  children: React.ReactNode
  className?: string
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div 
      className={`
        bg-[var(--ds-color-bg-surface)] 
        border border-[var(--ds-color-border-default)] 
        rounded-[var(--ds-radius-md)] 
        shadow-[var(--ds-shadow-sm)] 
        ${className}
      `}
    >
      {children}
    </div>
  )
}