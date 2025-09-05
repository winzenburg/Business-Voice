import React from 'react'
import { Card } from '../../ds/components/common/Card'
import { Badge } from '../../ds/components/common/Badge'
import { Button } from '../../ds/components/common/Button'
import { Icon } from '../../ds/components/common/Icon'
import { PerformanceChart } from '../../ds/components/analytics/PerformanceChart'
import { mockAgentPerformance } from '../../core/data/mockData'

export const Analytics: React.FC = () => {
  return (
    <div className="space-y-[var(--ds-space-6)]">
      <div>
        <h1 className="text-[var(--ds-font-size-4xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Analytics Dashboard
        </h1>
        <p className="text-[var(--ds-color-text-muted)]">
          Advanced analytics, performance metrics, and AI-powered coaching insights
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-6)]">
        <Card className="p-[var(--ds-space-6)]">
          <div className="space-y-[var(--ds-space-4)]">
            <div className="flex items-center justify-between">
              <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                Average Handle Time
              </h3>
              <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-primary)] rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                <Icon name="clock" size={16} className="text-white" />
              </div>
            </div>
            <div>
              <div className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-bold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                5:23
              </div>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <span className="text-[var(--ds-font-size-sm)] text-green-600">↘ 8%</span>
                <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">vs last month</span>
              </div>
            </div>
            <div className="space-y-[var(--ds-space-2)]">
              <div className="flex justify-between text-[var(--ds-font-size-sm)]">
                <span className="text-[var(--ds-color-text-muted)]">Target: 4:30</span>
                <span className="text-[var(--ds-color-text-primary)]">87%</span>
              </div>
              <div className="w-full bg-[var(--ds-color-bg-canvas)] rounded-full h-[var(--ds-space-2)]">
                <div className="bg-[var(--ds-color-intent-primary)] h-[var(--ds-space-2)] rounded-full" style={{ width: '87%' }} />
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-[var(--ds-space-6)]">
          <div className="space-y-[var(--ds-space-4)]">
            <div className="flex items-center justify-between">
              <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                Customer Satisfaction
              </h3>
              <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-success)] rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                <Icon name="star" size={16} className="text-white" />
              </div>
            </div>
            <div>
              <div className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-bold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                4.8/5.0
              </div>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <span className="text-[var(--ds-font-size-sm)] text-green-600">↗ 12%</span>
                <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">vs last month</span>
              </div>
            </div>
            <div className="space-y-[var(--ds-space-2)]">
              <div className="flex justify-between text-[var(--ds-font-size-sm)]">
                <span className="text-[var(--ds-color-text-muted)]">Target: 4.5</span>
                <span className="text-[var(--ds-color-text-primary)]">96%</span>
              </div>
              <div className="w-full bg-[var(--ds-color-bg-canvas)] rounded-full h-[var(--ds-space-2)]">
                <div className="bg-[var(--ds-color-intent-success)] h-[var(--ds-space-2)] rounded-full" style={{ width: '96%' }} />
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-[var(--ds-space-6)]">
          <div className="space-y-[var(--ds-space-4)]">
            <div className="flex items-center justify-between">
              <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                Churn Risk Overview
              </h3>
              <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-warning)] rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                <Icon name="alert-triangle" size={16} className="text-white" />
              </div>
            </div>
            <div className="space-y-[var(--ds-space-3)]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">Low Risk</span>
                <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">78%</span>
              </div>
              <div className="w-full bg-[var(--ds-color-bg-canvas)] rounded-full h-[var(--ds-space-2)]">
                <div className="bg-green-500 h-[var(--ds-space-2)] rounded-full" style={{ width: '78%' }} />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">Medium Risk</span>
                <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">16%</span>
              </div>
              <div className="w-full bg-[var(--ds-color-bg-canvas)] rounded-full h-[var(--ds-space-2)]">
                <div className="bg-yellow-500 h-[var(--ds-space-2)] rounded-full" style={{ width: '16%' }} />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">High Risk</span>
                <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">6%</span>
              </div>
              <div className="w-full bg-[var(--ds-color-bg-canvas)] rounded-full h-[var(--ds-space-2)]">
                <div className="bg-red-500 h-[var(--ds-space-2)] rounded-full" style={{ width: '6%' }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <div className="w-[var(--ds-space-5)] h-[var(--ds-space-5)] bg-yellow-500 rounded-full flex items-center justify-center">
            <Icon name="alert-triangle" size={12} className="text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-[var(--ds-font-size-xl)] font-[var(--ds-font-weight-medium)] text-yellow-800 mb-[var(--ds-space-1)]">
              AI Coaching Alert
            </h4>
            <p className="text-[var(--ds-font-size-sm)] text-yellow-700">
              2 agents showing performance decline patterns. AI recommends immediate coaching intervention for optimal results.
            </p>
          </div>
          <Button variant="secondary" size="sm">
            View Details
          </Button>
        </div>
      </div>

      <PerformanceChart />

      <Card className="p-[var(--ds-space-6)]">
        <div className="flex items-center justify-between mb-[var(--ds-space-6)]">
          <div>
            <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
              Agent Performance Analytics
            </h2>
            <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
              Detailed performance metrics with AI-powered coaching recommendations
            </p>
          </div>
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <Button variant="ghost" size="sm">
              Export Data
            </Button>
            <Button variant="primary" size="sm">
              Schedule Coaching
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--ds-color-border-default)]">
                <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                  Agent
                </th>
                <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                  Handle Time
                </th>
                <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                  Satisfaction
                </th>
                <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                  Calls Today
                </th>
                <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                  Churn Risk
                </th>
                <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                  AI Coaching
                </th>
                <th className="text-right py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {mockAgentPerformance.map((agent) => (
                <tr key={agent.id} className="border-b border-[var(--ds-color-border-subtle)] last:border-b-0 hover:bg-[var(--ds-color-bg-canvas)] transition-colors">
                  <td className="py-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center text-white text-[var(--ds-font-size-xs)] font-[var(--ds-font-weight-medium)]">
                        {agent.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                          {agent.name}
                        </p>
                        <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                          Agent ID: {agent.id.padStart(3, '0')}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-[var(--ds-space-4)]">
                    <div>
                      <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                        {agent.handleTime}
                      </span>
                      <div className="w-16 bg-[var(--ds-color-bg-canvas)] rounded-full h-1 mt-1">
                        <div 
                          className={`h-1 rounded-full ${
                            agent.handleTime < '5:00' ? 'bg-green-500' : 
                            agent.handleTime < '7:00' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ 
                            width: `${Math.min(100, (parseInt(agent.handleTime.split(':')[0]) * 60 + parseInt(agent.handleTime.split(':')[1])) / 10)}%` 
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-[var(--ds-space-4)]">
                    <div>
                      <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                        {agent.satisfaction}%
                      </span>
                      <div className="w-16 bg-[var(--ds-color-bg-canvas)] rounded-full h-1 mt-1">
                        <div 
                          className={`h-1 rounded-full ${
                            agent.satisfaction >= 90 ? 'bg-green-500' : 
                            agent.satisfaction >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${agent.satisfaction}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-[var(--ds-space-4)]">
                    <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">
                      {agent.callsHandled}
                    </span>
                  </td>
                  <td className="py-[var(--ds-space-4)]">
                    <Badge 
                      variant={
                        agent.churnRisk === 'low' ? 'success' : 
                        agent.churnRisk === 'medium' ? 'warning' : 'error'
                      }
                      size="sm"
                    >
                      {agent.churnRisk}
                    </Badge>
                  </td>
                  <td className="py-[var(--ds-space-4)]">
                    {agent.coachingNeeded ? (
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <div className="w-[var(--ds-space-2)] h-[var(--ds-space-2)] bg-red-500 rounded-full animate-pulse" />
                        <span className="text-[var(--ds-font-size-xs)] text-red-600 font-[var(--ds-font-weight-medium)]">
                          Required
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <div className="w-[var(--ds-space-2)] h-[var(--ds-space-2)] bg-green-500 rounded-full" />
                        <span className="text-[var(--ds-font-size-xs)] text-green-600 font-[var(--ds-font-weight-medium)]">
                          On Track
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="py-[var(--ds-space-4)] text-right">
                    <div className="flex items-center justify-end space-x-[var(--ds-space-2)]">
                      <button 
                        className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-bg-canvas)] hover:bg-[var(--ds-color-bg-surface)] rounded-[var(--ds-radius-sm)] flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                        aria-label="View analytics"
                        title="View detailed analytics"
                      >
                        <Icon name="bar-chart" size={16} colorToken="intent-info" />
                      </button>
                      {agent.coachingNeeded && (
                        <Button variant="destructive" size="sm">
                          Coach Now
                        </Button>
                      )}
                      <button 
                        className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-bg-canvas)] hover:bg-[var(--ds-color-bg-surface)] rounded-[var(--ds-radius-sm)] flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                        aria-label="More options"
                        title="More options"
                      >
                        <Icon name="more" size={16} colorToken="text-muted" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}