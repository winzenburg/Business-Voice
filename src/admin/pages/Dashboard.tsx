import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'

interface SystemAlert {
  id: string
  severity: 'critical' | 'warning' | 'info'
  title: string
  description: string
  timestamp: string
  resolved: boolean
}

interface LicenseInfo {
  type: string
  total: number
  assigned: number
  available: number
  expiring: number
}

export const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month'>('today')

  // Mock system data
  const systemHealth = {
    uptime: '99.8%',
    activeUsers: 1247,
    totalUsers: 1500,
    callsInProgress: 23,
    avgResponseTime: '12ms'
  }

  const licenses: LicenseInfo[] = [
    { type: 'Business Voice Professional', total: 1000, assigned: 847, available: 153, expiring: 12 },
    { type: 'Business Voice Basic', total: 500, assigned: 423, available: 77, expiring: 8 },
    { type: 'Webex Meetings', total: 1200, assigned: 989, available: 211, expiring: 15 },
    { type: 'Mobile Client', total: 800, assigned: 645, available: 155, expiring: 3 }
  ]

  const systemAlerts: SystemAlert[] = [
    {
      id: '1',
      severity: 'critical',
      title: 'SIP Trunk Utilization High',
      description: 'Trunk group "Main-PRI" at 89% capacity. Consider adding channels.',
      timestamp: '10 minutes ago',
      resolved: false
    },
    {
      id: '2',
      severity: 'warning',
      title: 'License Expiring Soon',
      description: '12 Business Voice Professional licenses expire in 30 days.',
      timestamp: '2 hours ago',
      resolved: false
    },
    {
      id: '3',
      severity: 'info',
      title: 'Firmware Update Available',
      description: 'Cisco 8841 firmware 14.3.1 available for 45 devices.',
      timestamp: '1 day ago',
      resolved: false
    },
    {
      id: '4',
      severity: 'warning',
      title: 'Voicemail Storage High',
      description: 'Voicemail storage at 82% capacity across all users.',
      timestamp: '3 hours ago',
      resolved: false
    }
  ]

  const backlogStats = {
    pendingProvisions: 8,
    openTickets: 15,
    unassignedNumbers: 23,
    devicesNeedingConfig: 12,
    voicemailsUndelivered: 5
  }

  const recentActivity = [
    { action: 'User provisioned', details: 'Sarah Johnson (ext: 5678)', timestamp: '5 min ago', user: 'admin@company.com' },
    { action: 'Number assigned', details: '+1 (555) 123-4567 → John Doe', timestamp: '12 min ago', user: 'admin@company.com' },
    { action: 'Device reset', details: 'Cisco 8841 (MAC: 001122334455)', timestamp: '25 min ago', user: 'tech@company.com' },
    { action: 'Hunt group modified', details: 'Sales Team - Added extension 1234', timestamp: '1 hour ago', user: 'admin@company.com' },
    { action: 'Bulk import completed', details: '25 users imported from CSV', timestamp: '2 hours ago', user: 'admin@company.com' }
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'error'
      case 'warning': return 'warning'
      case 'info': return 'info'
      default: return 'info'
    }
  }

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600 bg-red-50'
    if (percentage >= 75) return 'text-orange-600 bg-orange-50'
    if (percentage >= 50) return 'text-yellow-600 bg-yellow-50'
    return 'text-green-600 bg-green-50'
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            System Dashboard
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            License usage, system health, and administrative oversight
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <Button variant="primary" size="md">
            Generate Report
          </Button>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-[var(--ds-space-4)]">
        <Card className="p-[var(--ds-space-4)] text-center">
          <h3 className="text-body-s font-medium text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">
            System Uptime
          </h3>
          <p className="text-title-l text-green-600 font-bold">
            {systemHealth.uptime}
          </p>
        </Card>
        
        <Card className="p-[var(--ds-space-4)] text-center">
          <h3 className="text-body-s font-medium text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">
            Active Users
          </h3>
          <p className="text-title-l text-[var(--ds-color-text-primary)] font-bold">
            {systemHealth.activeUsers}
          </p>
          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
            of {systemHealth.totalUsers}
          </p>
        </Card>

        <Card className="p-[var(--ds-space-4)] text-center">
          <h3 className="text-body-s font-medium text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">
            Calls Active
          </h3>
          <p className="text-title-l text-blue-600 font-bold">
            {systemHealth.callsInProgress}
          </p>
        </Card>

        <Card className="p-[var(--ds-space-4)] text-center">
          <h3 className="text-body-s font-medium text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">
            Response Time
          </h3>
          <p className="text-title-l text-green-600 font-bold">
            {systemHealth.avgResponseTime}
          </p>
        </Card>

        <Card className="p-[var(--ds-space-4)] text-center">
          <h3 className="text-body-s font-medium text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">
            Alerts
          </h3>
          <p className="text-title-l text-red-600 font-bold">
            {systemAlerts.filter(alert => !alert.resolved).length}
          </p>
        </Card>
      </div>

      {/* Critical Alerts */}
      {systemAlerts.filter(alert => !alert.resolved && alert.severity === 'critical').length > 0 && (
        <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h3 className="text-title-s text-red-800">
              Critical Alerts Requiring Immediate Attention
            </h3>
            <Button variant="destructive" size="sm">
              View All Alerts
            </Button>
          </div>
          <div className="space-y-[var(--ds-space-3)]">
            {systemAlerts
              .filter(alert => !alert.resolved && alert.severity === 'critical')
              .map(alert => (
                <div key={alert.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-body-m font-medium text-red-800">
                      {alert.title}
                    </p>
                    <p className="text-body-s text-red-700">
                      {alert.description}
                    </p>
                  </div>
                  <div className="flex space-x-[var(--ds-space-2)]">
                    <Button variant="ghost" size="sm">
                      Investigate
                    </Button>
                    <Button variant="ghost" size="sm">
                      Acknowledge
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
        {/* License Usage */}
        <Card className="p-[var(--ds-space-6)]">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              License Utilization
            </h3>
            <Button variant="ghost" size="sm">
              Manage Licenses
            </Button>
          </div>
          
          <div className="space-y-[var(--ds-space-4)]">
            {licenses.map((license, index) => {
              const utilizationPercent = Math.round((license.assigned / license.total) * 100)
              return (
                <div key={index} className="space-y-[var(--ds-space-2)]">
                  <div className="flex items-center justify-between">
                    <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                      {license.type}
                    </p>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <span className={`px-[var(--ds-space-2)] py-[var(--ds-space-1)] rounded-[var(--ds-radius-sm)] text-body-xs font-medium ${getUtilizationColor(utilizationPercent)}`}>
                        {utilizationPercent}%
                      </span>
                      {license.expiring > 0 && (
                        <Badge variant="warning" size="sm">
                          {license.expiring} expiring
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="bg-[var(--ds-color-bg-muted)] rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-[var(--ds-color-intent-primary)] transition-all duration-300"
                      style={{ width: `${utilizationPercent}%` }}
                    />
                  </div>
                  
                  <div className="flex justify-between text-body-s text-[var(--ds-color-text-muted)]">
                    <span>{license.assigned} assigned</span>
                    <span>{license.available} available</span>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Backlog & Tasks */}
        <Card className="p-[var(--ds-space-6)]">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              Administrative Backlog
            </h3>
            <Button variant="ghost" size="sm">
              View Tasks
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-[var(--ds-space-3)]">
            <div className="p-[var(--ds-space-4)] bg-orange-50 rounded-[var(--ds-radius-md)] text-center">
              <p className="text-title-m text-orange-700 font-bold">
                {backlogStats.pendingProvisions}
              </p>
              <p className="text-body-s text-orange-600">Pending Provisions</p>
            </div>
            
            <div className="p-[var(--ds-space-4)] bg-red-50 rounded-[var(--ds-radius-md)] text-center">
              <p className="text-title-m text-red-700 font-bold">
                {backlogStats.openTickets}
              </p>
              <p className="text-body-s text-red-600">Open Tickets</p>
            </div>
            
            <div className="p-[var(--ds-space-4)] bg-blue-50 rounded-[var(--ds-radius-md)] text-center">
              <p className="text-title-m text-blue-700 font-bold">
                {backlogStats.unassignedNumbers}
              </p>
              <p className="text-body-s text-blue-600">Unassigned DIDs</p>
            </div>
            
            <div className="p-[var(--ds-space-4)] bg-purple-50 rounded-[var(--ds-radius-md)] text-center">
              <p className="text-title-m text-purple-700 font-bold">
                {backlogStats.devicesNeedingConfig}
              </p>
              <p className="text-body-s text-purple-600">Devices to Config</p>
            </div>
          </div>
          
          {backlogStats.voicemailsUndelivered > 0 && (
            <div className="mt-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-yellow-50 border border-yellow-200 rounded-[var(--ds-radius-md)]">
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <p className="text-body-s text-yellow-800">
                  {backlogStats.voicemailsUndelivered} voicemails failed email delivery
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
        {/* Recent Activity */}
        <Card className="p-[var(--ds-space-6)]">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              Recent Administrative Activity
            </h3>
            <Button variant="ghost" size="sm">
              View Audit Log
            </Button>
          </div>
          
          <div className="space-y-[var(--ds-space-4)]">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-[var(--ds-space-3)]">
                <div className="w-8 h-8 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center text-white text-body-s font-bold flex-shrink-0">
                  {activity.action.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                    {activity.action}
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)] truncate">
                    {activity.details}
                  </p>
                  <div className="flex items-center space-x-[var(--ds-space-2)] mt-[var(--ds-space-1)]">
                    <span className="text-body-xs text-[var(--ds-color-text-muted)]">
                      {activity.timestamp}
                    </span>
                    <span className="text-body-xs text-[var(--ds-color-text-muted)]">•</span>
                    <span className="text-body-xs text-[var(--ds-color-text-muted)]">
                      {activity.user}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* System Alerts */}
        <Card className="p-[var(--ds-space-6)]">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              System Alerts
            </h3>
            <Button variant="ghost" size="sm">
              Configure Alerts
            </Button>
          </div>
          
          <div className="space-y-[var(--ds-space-3)]">
            {systemAlerts.filter(alert => !alert.resolved).slice(0, 4).map((alert) => (
              <div key={alert.id} className="flex items-start space-x-[var(--ds-space-3)]">
                <Badge variant={getSeverityColor(alert.severity) as any} size="sm">
                  {alert.severity}
                </Badge>
                <div className="flex-1">
                  <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                    {alert.title}
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">
                    {alert.description}
                  </p>
                  <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                    {alert.timestamp}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  Resolve
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-indigo-50 to-blue-50">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Quick Administrative Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-3)]">
          <Button variant="secondary" size="md" className="justify-start">
            Provision New User
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            Assign Phone Number
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            Reset Device
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            Configure Hunt Group
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            Bulk Import Users
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            Generate Report
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            System Backup
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            View Call Logs
          </Button>
        </div>
      </Card>
    </div>
  )
}