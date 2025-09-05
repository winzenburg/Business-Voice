import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../ds/components/common/Card'
import { Badge } from '../../ds/components/common/Badge'
import { Button } from '../../ds/components/common/Button'

export const UserHomeSimple: React.FC = () => {
  // Basic user data
  const userStatus = {
    availability: 'available',
    extension: '1234',
    directNumber: '+1 (555) 123-4567'
  }

  // Simple voicemail insights
  const voicemailInsights = {
    total: 3,
    urgent: 1,
    actionRequired: 2
  }

  const quickActions = [
    { label: 'Make Call', color: 'bg-green-500', link: '/app/calls?tab=dial' },
    { 
      label: 'Voicemail', 
      color: 'bg-blue-500', 
      badge: voicemailInsights.total, 
      aiInsight: voicemailInsights.urgent > 0 ? `${voicemailInsights.urgent} urgent` : undefined,
      link: '/app/voicemail' 
    },
    { label: 'Call History', color: 'bg-purple-500', link: '/app/calls' },
    { label: 'Contacts', color: 'bg-orange-500', link: '/app/contacts' },
    { label: 'Forwarding', color: 'bg-indigo-500', link: '/app/forwarding' },
    { label: 'Settings', color: 'bg-gray-500', link: '/app/settings' }
  ]

  const recentCalls = [
    { 
      name: 'John Smith', 
      number: '+1 (555) 987-6543', 
      time: '10 mins ago', 
      type: 'inbound', 
      duration: '5:23',
      sentiment: 'positive',
      priority: 'normal',
      isVIP: true
    },
    { 
      name: 'Sarah Johnson', 
      number: '+1 (555) 456-7890', 
      time: '1 hour ago', 
      type: 'outbound', 
      duration: '12:45',
      sentiment: 'neutral',
      priority: 'high',
      isVIP: true
    },
    { 
      name: 'Unknown', 
      number: '+1 (555) 234-5678', 
      time: '2 hours ago', 
      type: 'missed', 
      duration: '0:00',
      sentiment: 'urgent',
      priority: 'high',
      isVIP: false
    }
  ]

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Smart Notification Alert */}
      {voicemailInsights.urgent > 0 && (
        <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-400">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-10 h-10 bg-red-100 text-red-700 rounded-full flex items-center justify-center">
                <span className="text-body-l font-bold">!</span>
              </div>
              <div>
                <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                  {voicemailInsights.urgent} Urgent Voicemail{voicemailInsights.urgent > 1 ? 's' : ''}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">
                  AI detected urgent messages requiring attention
                </p>
              </div>
            </div>
            <Link to="/app/voicemail">
              <Button variant="error" size="sm">View Now</Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-[var(--ds-radius-lg)] p-[var(--ds-space-8)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
              Welcome back, John!
            </h1>
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Your Business Voice communications hub
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className={`w-3 h-3 rounded-full ${
                userStatus.availability === 'available' ? 'bg-green-500' : 'bg-gray-400'
              }`} />
              <span className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Available
              </span>
            </div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              Ext: {userStatus.extension} • Direct: {userStatus.directNumber}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-[var(--ds-space-4)]">
        {quickActions.map((action) => (
          <Link
            key={action.label}
            to={action.link}
            className="relative group"
          >
            <Card className="p-[var(--ds-space-6)] text-center hover:shadow-lg transition-shadow">
              <div className={`w-16 h-16 ${action.color} rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-3)] group-hover:scale-110 transition-transform`}>
                <div className="text-white font-bold text-body-l">
                  {action.label.charAt(0)}
                </div>
              </div>
              <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                {action.label}
              </p>
              {action.aiInsight && (
                <p className="text-body-xs text-[var(--ds-color-text-muted)] mt-[var(--ds-space-1)]">
                  {action.aiInsight}
                </p>
              )}
              {action.badge && (
                <div className="absolute -top-1 -right-1">
                  <Badge variant="error" size="sm">{action.badge}</Badge>
                </div>
              )}
            </Card>
          </Link>
        ))}
      </div>

      {/* AI Insights Summary */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-4)]">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-body-l">AI</span>
          </div>
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              Today's AI Insights
            </h3>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              Smart analysis of your communications
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
            <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
              Voicemail Analysis
            </h4>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              {voicemailInsights.urgent} urgent, {voicemailInsights.actionRequired} need action
            </p>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
            <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
              Call Patterns
            </h4>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              2 VIP contacts called today
            </p>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
            <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
              Sentiment Trend
            </h4>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              Mostly positive interactions
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
        {/* Recent Calls */}
        <Card className="p-[var(--ds-space-6)]">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h2 className="text-title-m text-[var(--ds-color-text-primary)]">
              Recent Calls
            </h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          
          <div className="space-y-[var(--ds-space-3)]">
            {recentCalls.map((call, index) => (
              <div key={index} className="flex items-center justify-between p-[var(--ds-space-3)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] cursor-pointer">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    call.type === 'inbound' ? 'bg-blue-100 text-blue-700' :
                    call.type === 'outbound' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    <span className="text-body-s font-bold">
                      {call.type === 'inbound' ? 'IN' :
                       call.type === 'outbound' ? 'OUT' : 'X'}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {call.name}
                      </p>
                      {call.priority === 'high' && (
                        <Badge variant="warning" size="sm">Priority</Badge>
                      )}
                      {call.isVIP && (
                        <Badge variant="info" size="sm">VIP</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {call.number} • {call.time}
                      </p>
                      {call.sentiment && (
                        <span className={`text-body-xs px-[var(--ds-space-1)] py-[var(--ds-space-0-5)] rounded-[var(--ds-radius-sm)] ${
                          call.sentiment === 'positive' ? 'bg-green-100 text-green-700' :
                          call.sentiment === 'urgent' ? 'bg-red-100 text-red-700' : 
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {call.sentiment}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {call.duration}
                  </p>
                  <Button variant="ghost" size="sm">Call Back</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Today's Activity */}
        <Card className="p-[var(--ds-space-6)]">
          <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
            Today's Activity
          </h3>
          <div className="grid grid-cols-2 gap-[var(--ds-space-4)]">
            <div className="p-[var(--ds-space-3)] bg-green-50 rounded-[var(--ds-radius-md)]">
              <p className="text-title-m text-green-700 font-bold">12</p>
              <p className="text-body-xs text-green-600">Total Calls</p>
            </div>
            <div className="p-[var(--ds-space-3)] bg-blue-50 rounded-[var(--ds-radius-md)]">
              <p className="text-title-m text-blue-700 font-bold">7</p>
              <p className="text-body-xs text-blue-600">Inbound</p>
            </div>
            <div className="p-[var(--ds-space-3)] bg-purple-50 rounded-[var(--ds-radius-md)]">
              <p className="text-title-m text-purple-700 font-bold">5</p>
              <p className="text-body-xs text-purple-600">Outbound</p>
            </div>
            <div className="p-[var(--ds-space-3)] bg-orange-50 rounded-[var(--ds-radius-md)]">
              <p className="text-title-m text-orange-700 font-bold">3</p>
              <p className="text-body-xs text-orange-600">Voicemails</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}