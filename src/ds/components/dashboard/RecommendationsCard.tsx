import { Card } from '../common/Card'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import { mockRecommendations } from '../../../core/data/mockData'
import type { Recommendation } from '../../types'

export const RecommendationsCard = () => {
  const pendingRecommendations = mockRecommendations.filter(r => r.status === 'pending')
  const topRecommendations = pendingRecommendations.slice(0, 2)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger'
      case 'medium': return 'info'
      case 'low': return 'secondary'
      default: return 'secondary'
    }
  }

  const getTypeIcon = (type: Recommendation['type']) => {
    switch (type) {
      case 'optimization': return 'zap'
      case 'alert': return 'alert-triangle'
      case 'insight': return 'lightbulb'
      case 'action': return 'play-circle'
      default: return 'info'
    }
  }

  const formatImpact = (impact: Recommendation['impact']) => {
    return `${impact.estimatedChange} ${impact.metric}`
  }

  return (
    <Card className="p-[var(--ds-space-6)] h-full flex flex-col w-full">
      <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
        <h3 className="text-title-m text-[var(--ds-color-text-primary)]">
          AI Recommendations
        </h3>
        <Badge variant="primary" size="sm">
          {pendingRecommendations.length} pending
        </Badge>
      </div>

      <div className="space-y-[var(--ds-space-4)] flex-1">
        {topRecommendations.map((recommendation) => (
          <div 
            key={recommendation.id} 
            className="border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] hover:border-[var(--ds-color-intent-primary)] transition-colors min-w-0"
          >
            <div className="flex items-start space-x-[var(--ds-space-3)]">
              <div className="p-[var(--ds-space-2)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)]">
                <Icon 
                  name={getTypeIcon(recommendation.type)} 
                  size={16} 
                  className="text-[var(--ds-color-intent-primary)]" 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-col space-y-[var(--ds-space-1)] mb-[var(--ds-space-2)] sm:flex-row sm:items-center sm:space-y-0 sm:space-x-[var(--ds-space-2)]">
                  <h4 className="text-title-s text-[var(--ds-color-text-primary)] break-words">
                    {recommendation.title}
                  </h4>
                  <div className="flex-shrink-0">
                    <Badge 
                      variant={getPriorityColor(recommendation.priority)} 
                      size="sm"
                    >
                      {recommendation.priority}
                    </Badge>
                  </div>
                </div>
                
                <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)] mb-[var(--ds-space-3)] break-words">
                  {recommendation.description}
                </p>
                
                <div className="space-y-[var(--ds-space-3)]">
                  <div className="flex flex-col space-y-[var(--ds-space-2)] sm:flex-row sm:items-center sm:space-y-0 sm:space-x-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-1)]">
                      <Icon name="trending-up" size={12} className="text-[var(--ds-color-status-positive)]" />
                      <span className="text-[var(--ds-font-size-xs)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-status-positive)]">
                        {formatImpact(recommendation.impact)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-1)]">
                      <Icon name="gauge" size={12} className="text-[var(--ds-color-text-muted)]" />
                      <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                        {recommendation.impact.confidence}% confidence
                      </span>
                    </div>
                  </div>
                  
                  <div className="pt-[var(--ds-space-2)] border-t border-[var(--ds-color-border-subtle)]">
                    <Button 
                      variant="primary" 
                      size="sm"
                      className="text-[var(--ds-font-size-xs)] w-full"
                    >
                      Apply Recommendation
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {pendingRecommendations.length > 2 && (
        <div className="mt-[var(--ds-space-4)] pt-[var(--ds-space-4)] border-t border-[var(--ds-color-border-default)]">
          <Button variant="ghost" size="sm" className="w-full">
            <span className="flex items-center justify-center space-x-[var(--ds-space-2)]">
              <span>View All {pendingRecommendations.length} Recommendations</span>
              <Icon name="arrow-right" size={16} />
            </span>
          </Button>
        </div>
      )}
    </Card>
  )
}