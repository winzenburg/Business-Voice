import { Card } from '../common/Card'
import { mockAgents } from '../../../core/data/mockData'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export const PerformanceChart = () => {
  // Convert agent data to chart format
  const chartData = mockAgents.map(agent => ({
    name: agent.name.split(' ')[0], // First name only for readability
    satisfaction: agent.satisfaction,
    callsHandled: agent.callsHandled,
    efficiency: Math.round((60 / parseInt(agent.handleTime.split(':')[0])) * 10) // Convert handle time to efficiency score
  }))

  return (
    <Card className="p-[var(--ds-space-6)]">
      <div className="mb-[var(--ds-space-4)]">
        <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Agent Performance Overview
        </h3>
        <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
          Satisfaction scores and efficiency metrics by agent
        </p>
      </div>

      <div className="h-80 mb-[var(--ds-space-4)]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--ds-color-border-subtle)" />
            <XAxis 
              dataKey="name" 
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
              formatter={(value: number, name: string) => [
                `${value}${name === 'satisfaction' ? '%' : ''}`,
                name === 'satisfaction' ? 'Satisfaction' : 
                name === 'callsHandled' ? 'Calls Handled' : 'Efficiency Score'
              ]}
            />
            <Bar 
              dataKey="satisfaction" 
              fill="var(--ds-color-status-positive)" 
              name="satisfaction"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="efficiency" 
              fill="var(--ds-color-intent-primary)" 
              name="efficiency"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-[var(--ds-space-4)] pt-[var(--ds-space-4)] border-t border-[var(--ds-color-border-subtle)]">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
            <div className="w-3 h-3 bg-[var(--ds-color-status-positive)] rounded"></div>
            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">Satisfaction Score</span>
          </div>
          <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
            Customer satisfaction ratings (0-100%)
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
            <div className="w-3 h-3 bg-[var(--ds-color-intent-primary)] rounded"></div>
            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">Efficiency Score</span>
          </div>
          <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
            Call handling efficiency (higher is better)
          </p>
        </div>
      </div>
    </Card>
  )
}