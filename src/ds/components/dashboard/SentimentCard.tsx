import { Card } from '../common/Card'
import { Badge } from '../common/Badge'
import { Icon } from '../common/Icon'
import { mockAgents } from '../../../core/data/mockData'

export const SentimentCard = () => {
  const sentimentCounts = mockAgents.reduce(
    (acc, agent) => {
      if (agent.status === 'online' || agent.status === 'busy') {
        acc[agent.sentiment] = (acc[agent.sentiment] || 0) + 1
        acc.total++
      }
      return acc
    },
    { positive: 0, neutral: 0, negative: 0, total: 0 } as Record<string, number>
  )

  const sentimentScore = Math.round(
    ((sentimentCounts.positive * 100) + (sentimentCounts.neutral * 50) + (sentimentCounts.negative * 0)) / 
    sentimentCounts.total
  )

  const getSentimentColor = (score: number) => {
    if (score >= 70) return 'text-[var(--ds-color-status-positive)]'
    if (score >= 40) return 'text-[var(--ds-color-status-neutral)]'
    return 'text-[var(--ds-color-status-negative)]'
  }

  const getSentimentIcon = (score: number) => {
    if (score >= 70) return 'smile'
    if (score >= 40) return 'meh'
    return 'frown'
  }

  return (
    <Card className="p-[var(--ds-space-6)] h-full flex flex-col w-full">
      <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
        <h3 className="text-title-m text-[var(--ds-color-text-primary)]">
          Team Sentiment
        </h3>
        <Icon 
          name="activity" 
          size={20} 
          className="text-[var(--ds-color-text-muted)]" 
        />
      </div>

      <div className="flex items-center space-x-[var(--ds-space-4)] mb-[var(--ds-space-6)]">
        <div className={`p-[var(--ds-space-3)] rounded-full bg-opacity-10 ${getSentimentColor(sentimentScore)} bg-current`}>
          <Icon 
            name={getSentimentIcon(sentimentScore)} 
            size={32} 
            className={getSentimentColor(sentimentScore)} 
          />
        </div>
        <div>
          <div className={`text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-bold)] ${getSentimentColor(sentimentScore)}`}>
            {sentimentScore}%
          </div>
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
              Overall Score
            </span>
            <Badge 
              variant={sentimentScore >= 70 ? 'success' : sentimentScore >= 40 ? 'info' : 'danger'} 
              size="sm"
            >
              {sentimentScore >= 70 ? '↑ 5%' : sentimentScore >= 40 ? '→ Stable' : '↓ 3%'}
            </Badge>
          </div>
        </div>
      </div>

      <div className="space-y-[var(--ds-space-3)] flex-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <Icon name="smile" size={16} className="text-[var(--ds-color-status-positive)]" />
            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">Positive</span>
          </div>
          <Badge variant="success" size="sm">
            {sentimentCounts.positive} agents
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <Icon name="meh" size={16} className="text-[var(--ds-color-status-neutral)]" />
            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">Neutral</span>
          </div>
          <Badge variant="info" size="sm">
            {sentimentCounts.neutral} agents
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <Icon name="frown" size={16} className="text-[var(--ds-color-status-negative)]" />
            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">Needs Support</span>
          </div>
          <Badge variant="danger" size="sm">
            {sentimentCounts.negative} agents
          </Badge>
        </div>
      </div>

      {sentimentCounts.negative > 0 && (
        <div className="mt-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-[var(--ds-color-bg-negative)] border border-[var(--ds-color-border-negative)] rounded-[var(--ds-radius-md)]">
          <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-status-negative)]">
            <strong>Action Required:</strong> {sentimentCounts.negative} agent{sentimentCounts.negative > 1 ? 's need' : ' needs'} immediate coaching support
          </p>
        </div>
      )}
    </Card>
  )
}