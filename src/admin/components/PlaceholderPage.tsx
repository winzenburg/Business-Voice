import React from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Icon } from '../../ds/components/common/Icon'
import { Badge } from '../../ds/components/common/Badge'

interface PlaceholderPageProps {
  title: string
  description: string
  icon: string
  badge?: string
  features?: string[]
  comingSoon?: boolean
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  description,
  icon,
  badge,
  features = [],
  comingSoon = false
}) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center py-[var(--ds-space-16)]">
        {/* Header */}
        <div className="mb-[var(--ds-space-8)]">
          <div className="w-16 h-16 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-4)]">
            <Icon name={icon} size="lg" />
          </div>
          <div className="flex items-center justify-center gap-[var(--ds-space-2)] mb-[var(--ds-space-4)]">
            <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
              {title}
            </h1>
            {badge && (
              <Badge variant={comingSoon ? "warning" : "info"} size="sm">
                {badge}
              </Badge>
            )}
          </div>
          <p className="text-body-l text-[var(--ds-color-text-muted)] max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {/* Features List */}
        {features.length > 0 && (
          <Card className="p-[var(--ds-space-6)] mb-[var(--ds-space-6)] text-left">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)] text-center">
              Planned Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-3)]">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-[var(--ds-space-2)]">
                  <Icon name="check-circle" size="sm" className="text-[var(--ds-color-text-success)]" />
                  <span className="text-body-m text-[var(--ds-color-text-primary)]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Status Message */}
        <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center justify-center space-x-[var(--ds-space-3)]">
            <Icon 
              name={comingSoon ? "clock" : "construction"} 
              size="sm" 
              className={comingSoon ? "text-orange-600" : "text-blue-600"}
            />
            <span className="text-body-m text-[var(--ds-color-text-primary)]">
              {comingSoon 
                ? "This feature is coming soon. Development is in progress."
                : "This page is under development. Core functionality will be available soon."
              }
            </span>
          </div>
          
          {!comingSoon && (
            <div className="mt-[var(--ds-space-4)] flex justify-center space-x-[var(--ds-space-3)]">
              <Button variant="secondary" size="md">
                <Icon name="file-text" size="sm" />
                View Documentation
              </Button>
              <Button variant="primary" size="md">
                <Icon name="bell" size="sm" />
                Notify When Ready
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}