import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../ds/components/common/Card'
import { Badge } from '../../ds/components/common/Badge'
import { Button } from '../../ds/components/common/Button'

export const UserHome: React.FC = () => {
  // Mock user data
  const userStatus = {
    availability: 'available',
    extension: '1234',
    directNumber: '+1 (555) 123-4567',
    activeDevice: 'Desktop App',
    forwardingEnabled: false,
    forwardingTarget: null
  }

  const quickActions = [
    { label: 'Make Call', color: 'bg-green-500', link: '/app/calls?tab=dial' },
    { 
      label: 'Voicemail', 
      color: 'bg-blue-500', 
      badge: voicemailInsights.total, 
      aiInsights: `${voicemailInsights.urgent} urgent, ${voicemailInsights.actionRequired} need action`,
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
      aiSentiment: 'positive',
      priority: 'normal',
      frequentContact: true
    },
    { 
      name: 'Sarah Johnson', 
      number: '+1 (555) 456-7890', 
      time: '1 hour ago', 
      type: 'outbound', 
      duration: '12:45',
      aiSentiment: 'neutral',
      priority: 'high',
      frequentContact: true
    },
    { 
      name: 'Unknown', 
      number: '+1 (555) 234-5678', 
      time: '2 hours ago', 
      type: 'missed', 
      duration: '0:00',
      aiSentiment: 'urgent',
      priority: 'high',
      frequentContact: false
    }
  ]

  const upcomingMeetings = [
    { title: 'Team Standup', time: '2:00 PM', duration: '30 min', participants: 5 },
    { title: 'Client Review', time: '3:30 PM', duration: '1 hour', participants: 3 }
  ]

  // Mock parked calls
  const parkedCalls = [
    { caller: 'Client Services', number: '+1 (555) 400-5000', parkSlot: '701', duration: '2:15' },
    { caller: 'Regional Manager', number: '+1 (555) 300-4000', parkSlot: '702', duration: '7:45' }
  ]

  // Mock voicemail data with AI insights
  const voicemailInsights = {
    total: 3,
    urgent: 1,
    actionRequired: 2,
    highPriority: 1,
    sentiment: {
      positive: 1,
      neutral: 1,
      urgent: 1
    }
  }

  // Mock AI-powered notifications
  const aiNotifications = [
    {
      type: 'urgent-voicemail',
      title: 'Urgent Voicemail from Client Services',
      message: 'AI detected urgent sentiment and action required',
      priority: 'high',
      timestamp: '5 mins ago',
      actionUrl: '/app/voicemail'
    },
    {
      type: 'missed-priority',
      title: '2 High-Priority Missed Calls',
      message: 'Calls from frequent contacts during business hours',
      priority: 'medium',
      timestamp: '15 mins ago',
      actionUrl: '/app/calls'
    }
  ]

  // Mock telephony stats
  const todayStats = {
    totalCalls: 12,
    inbound: 7,
    outbound: 5,
    missed: 1,
    voicemails: 3,
    longestCall: '12:45'
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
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
            {userStatus.forwardingEnabled && (
              <div className="mt-[var(--ds-space-1)]">
                <Badge variant="warning" size="sm">
                  Forwarding Active
                </Badge>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI-Powered Notifications */}
      {aiNotifications.length > 0 && (
        <div className="space-y-[var(--ds-space-3)]">
          <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Smart Notifications
          </h3>
          {aiNotifications.map((notification, index) => (
            <Link key={index} to={notification.actionUrl}>
              <Card className={`p-[var(--ds-space-4)] border-l-4 hover:shadow-lg transition-shadow ${
                notification.priority === 'high' 
                  ? 'bg-gradient-to-r from-red-50 to-pink-50 border-red-400' 
                  : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-400'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      notification.priority === 'high' 
                        ? 'bg-red-100 text-red-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      <span className="text-body-l font-bold">AI</span>
                    </div>
                    <div>
                      <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                        {notification.title}
                      </h4>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {notification.message} • {notification.timestamp}
                      </p>
                    </div>
                  </div>
                  <Button variant={notification.priority === 'high' ? 'error' : 'primary'} size="sm">
                    View Details
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}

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
              {action.aiInsights && (
                <p className="text-body-xs text-[var(--ds-color-text-muted)] mt-[var(--ds-space-1)]">
                  {action.aiInsights}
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

      {/* Parked Calls Alert */}
      {parkedCalls.length > 0 && (
        <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-400">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-10 h-10 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center">
                <span className="text-body-l font-bold">P</span>
              </div>
              <div>
                <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                  {parkedCalls.length} Call{parkedCalls.length > 1 ? 's' : ''} Parked
                </h3>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">
                  {parkedCalls.map(call => `Slot ${call.parkSlot}`).join(', ')} - Click to pickup
                </p>
              </div>
            </div>
            <Link to="/app/calls?tab=parked">
              <Button variant="warning" size="sm">
                View Parked Calls
              </Button>
            </Link>
          </div>
        </Card>
      )}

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
                      {call.frequentContact && (
                        <Badge variant="info" size="sm">VIP</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {call.number} • {call.time}
                      </p>
                      {call.aiSentiment && (
                        <span className={`text-body-xs px-[var(--ds-space-1)] py-[var(--ds-space-0-5)] rounded-[var(--ds-radius-sm)] ${
                          call.aiSentiment === 'positive' ? 'bg-green-100 text-green-700' :
                          call.aiSentiment === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          AI: {call.aiSentiment}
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

        {/* Upcoming Meetings */}
        <Card className="p-[var(--ds-space-6)]">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h2 className="text-title-m text-[var(--ds-color-text-primary)]">
              Today's Meetings
            </h2>
            <Button variant="ghost" size="sm">Calendar</Button>
          </div>
          
          <div className="space-y-[var(--ds-space-3)]">
            {upcomingMeetings.map((meeting, index) => (
              <div key={index} className="p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                  <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                    {meeting.title}
                  </h3>
                  <Badge variant="info" size="sm">{meeting.time}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {meeting.duration} • {meeting.participants} participants
                  </p>
                  <Button variant="primary" size="sm">Join</Button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Quick Dial Pad */}
          <div className="mt-[var(--ds-space-6)] pt-[var(--ds-space-6)] border-t border-[var(--ds-color-border-default)]">
            <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
              Quick Dial
            </h3>
            <input
              type="tel"
              placeholder="Enter number or extension"
              className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] mb-[var(--ds-space-3)]"
            />
            <Button variant="primary" size="md" className="w-full">
              Call
            </Button>
          </div>
        </Card>
      </div>

      {/* AI Insights Summary */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-4)]">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-body-l">AI</span>
          </div>
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              Smart Insights
            </h3>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              AI-powered analysis of your communications
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center">
                <span className="text-body-xs font-bold">VM</span>
              </div>
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                Voicemail Analysis
              </h4>
            </div>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              {voicemailInsights.urgent} urgent messages requiring immediate attention
            </p>
            <div className="flex space-x-[var(--ds-space-2)]">
              <Badge variant="success" size="sm">{voicemailInsights.sentiment.positive} Positive</Badge>
              <Badge variant="warning" size="sm">{voicemailInsights.sentiment.urgent} Urgent</Badge>
            </div>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                <span className="text-body-xs font-bold">C</span>
              </div>
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                Call Patterns
              </h4>
            </div>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              2 high-priority contacts called multiple times
            </p>
            <Badge variant="info" size="sm">VIP Activity Detected</Badge>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center">
                <span className="text-body-xs font-bold">A</span>
              </div>
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                Actions Needed
              </h4>
            </div>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              {voicemailInsights.actionRequired} items require follow-up
            </p>
            <Link to="/app/voicemail">
              <Button variant="ghost" size="sm">Review Actions</Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Telephony Stats */}
      <Card className="p-[var(--ds-space-6)]">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Today's Activity
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-[var(--ds-space-4)] text-center">
          <div className="p-[var(--ds-space-3)] bg-green-50 rounded-[var(--ds-radius-md)]">
            <p className="text-title-m text-green-700 font-bold">{todayStats.totalCalls}</p>
            <p className="text-body-xs text-green-600">Total Calls</p>
          </div>
          <div className="p-[var(--ds-space-3)] bg-blue-50 rounded-[var(--ds-radius-md)]">
            <p className="text-title-m text-blue-700 font-bold">{todayStats.inbound}</p>
            <p className="text-body-xs text-blue-600">Inbound</p>
          </div>
          <div className="p-[var(--ds-space-3)] bg-purple-50 rounded-[var(--ds-radius-md)]">
            <p className="text-title-m text-purple-700 font-bold">{todayStats.outbound}</p>
            <p className="text-body-xs text-purple-600">Outbound</p>
          </div>
          <div className="p-[var(--ds-space-3)] bg-red-50 rounded-[var(--ds-radius-md)]">
            <p className="text-title-m text-red-700 font-bold">{todayStats.missed}</p>
            <p className="text-body-xs text-red-600">Missed</p>
          </div>
          <div className="p-[var(--ds-space-3)] bg-orange-50 rounded-[var(--ds-radius-md)]">
            <p className="text-title-m text-orange-700 font-bold">{todayStats.voicemails}</p>
            <p className="text-body-xs text-orange-600">Voicemails</p>
          </div>
          <div className="p-[var(--ds-space-3)] bg-gray-50 rounded-[var(--ds-radius-md)]">
            <p className="text-title-m text-gray-700 font-bold">{todayStats.longestCall}</p>
            <p className="text-body-xs text-gray-600">Longest</p>
          </div>
        </div>
      </Card>
    </div>
  )
}