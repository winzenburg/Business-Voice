import React from 'react'
import { Card } from './Card'
import { Icon } from './Icon'

interface ChartPlaceholderProps {
  title: string
  description?: string
  height?: string
  iconName?: string
}

export const ChartPlaceholder: React.FC<ChartPlaceholderProps> = ({
  title,
  description,
  height = 'h-64',
  iconName = 'bar-chart'
}) => {
  return (
    <Card className={`${height} flex flex-col items-center justify-center p-[var(--ds-space-6)] border-2 border-dashed border-[var(--ds-color-border-default)]`}>
      <Icon 
        name={iconName} 
        size={48} 
        className="text-[var(--ds-color-text-muted)] mb-[var(--ds-space-4)]"
      />
      <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
        {title}
      </h3>
      {description && (
        <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)] text-center">
          {description}
        </p>
      )}
    </Card>
  )
}