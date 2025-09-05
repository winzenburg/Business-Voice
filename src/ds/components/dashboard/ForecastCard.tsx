import { Card } from '../common/Card'
import { Badge } from '../common/Badge'
import { Icon } from '../common/Icon'
import { mockKPIs } from '../../../core/data/mockData'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export const ForecastCard = () => {
  const keyMetrics = mockKPIs.slice(0, 3)
  
  // Sample forecast data for the next 30 days
  const forecastData = [
    { day: 'Week 1', efficiency: 78, satisfaction: 92, performance: 85 },
    { day: 'Week 2', efficiency: 82, satisfaction: 89, performance: 88 },
    { day: 'Week 3', efficiency: 85, satisfaction: 94, performance: 87 },
    { day: 'Week 4', efficiency: 89, satisfaction: 96, performance: 91 }
  ]
  
  const getTrendIcon = (trend: number) => {
    return trend > 0 ? 'trending-up' : 'trending-down'
  }
  
  const getTrendColor = (trend: number, category: string) => {
    if (category === 'efficiency' || category === 'performance') {
      return trend > 0 ? 'text-[var(--ds-color-status-positive)]' : 'text-[var(--ds-color-status-negative)]'
    }
    return trend < 0 ? 'text-[var(--ds-color-status-positive)]' : 'text-[var(--ds-color-status-negative)]'
  }

  return (
    <Card className="p-[var(--ds-space-6)] h-full flex flex-col w-full">
      <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
        <h3 className="text-title-m text-[var(--ds-color-text-primary)]">
          Performance Forecast
        </h3>
        <Badge variant="info" size="sm">
          Next 30 Days
        </Badge>
      </div>

      <div className="mb-[var(--ds-space-6)] h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={forecastData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--ds-color-border-subtle)" />
            <XAxis 
              dataKey="day" 
              tick={{ fontSize: 12, fill: 'var(--ds-color-text-muted)' }}
              axisLine={{ stroke: 'var(--ds-color-border-default)' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: 'var(--ds-color-text-muted)' }}
              axisLine={{ stroke: 'var(--ds-color-border-default)' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--ds-color-bg-surface)',
                border: '1px solid var(--ds-color-border-default)',
                borderRadius: 'var(--ds-radius-md)',
                fontSize: 'var(--ds-font-size-xs)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="efficiency" 
              stroke="var(--ds-color-intent-primary)" 
              strokeWidth={2}
              dot={{ fill: 'var(--ds-color-intent-primary)', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="satisfaction" 
              stroke="var(--ds-color-status-positive)" 
              strokeWidth={2}
              dot={{ fill: 'var(--ds-color-status-positive)', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="performance" 
              stroke="var(--ds-color-status-info)" 
              strokeWidth={2}
              dot={{ fill: 'var(--ds-color-status-info)', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-[var(--ds-space-4)] flex-1">
        <h4 className="text-label-m text-[var(--ds-color-text-muted)] uppercase tracking-wide">
          Key Metrics Projection
        </h4>
        
        {keyMetrics.map((metric) => (
          <div 
            key={metric.id}
            className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]"
          >
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="flex flex-col">
                <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)] font-[var(--ds-font-weight-medium)]">
                  {metric.name}
                </span>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                    Current: {metric.value}{metric.unit}
                  </span>
                  {metric.target && (
                    <>
                      <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">→</span>
                      <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                        Target: {metric.target}{metric.unit}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            <div className={`flex items-center space-x-[var(--ds-space-1)] ${getTrendColor(metric.trend, metric.category)}`}>
              <Icon name={getTrendIcon(metric.trend)} size={16} />
              <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-semibold)]">
                {Math.abs(metric.trend)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-[var(--ds-color-bg-info)] border border-[var(--ds-color-border-info)] rounded-[var(--ds-radius-md)]">
        <div className="flex items-start space-x-[var(--ds-space-2)]">
          <Icon name="info" size={16} className="text-[var(--ds-color-status-info)] mt-1" />
          <div>
            <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-status-info)] font-[var(--ds-font-weight-medium)]">
              AI Insight
            </p>
            <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-status-info)] mt-[var(--ds-space-1)]">
              Based on historical patterns, implementing the top 3 recommendations could improve overall efficiency by 18% this month.
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}