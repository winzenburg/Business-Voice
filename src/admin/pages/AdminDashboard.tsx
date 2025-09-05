import React from 'react'
import { Card } from '../../ds/components/common/Card'
import { Badge } from '../../ds/components/common/Badge'
import { Button } from '../../ds/components/common/Button'
import { Icon } from '../../ds/components/common/Icon'

export const AdminDashboard: React.FC = () => {
  // System metrics
  const systemMetrics = {
    totalUsers: 1234,
    activeUsers: 892,
    totalNumbers: 2456,
    activeDevices: 1876,
    systemUptime: '99.98%',
    currentLoad: '34%'
  }

  const alerts = [
    { id: 1, type: 'error', message: 'High call volume detected on trunk line 3', time: '5 mins ago' },
    { id: 2, type: 'warning', message: 'License renewal required in 30 days', time: '1 hour ago' },
    { id: 3, type: 'info', message: 'Scheduled maintenance window tonight 2-4 AM', time: '2 hours ago' }
  ]

  const recentActivity = [
    { action: 'User Provisioned', details: 'john.doe@company.com', admin: 'admin@company.com', time: '10 mins ago' },
    { action: 'Number Assigned', details: '+1 (555) 123-4567 → Sarah Johnson', admin: 'admin@company.com', time: '30 mins ago' },
    { action: 'Device Configured', details: 'Cisco 8865 → Conference Room B', admin: 'tech@company.com', time: '1 hour ago' },
    { action: 'Service Updated', details: 'Call Recording enabled for Sales Dept', admin: 'admin@company.com', time: '2 hours ago' }
  ]

  const licenseUsage = [
    { type: 'User Licenses', used: 892, total: 1000, percentage: 89 },
    { type: 'Phone Numbers', used: 2456, total: 3000, percentage: 82 },
    { type: 'Device Licenses', used: 1876, total: 2000, percentage: 94 },
    { type: 'Conference Ports', used: 45, total: 100, percentage: 45 }
  ]

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div>
        <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          System Administration Dashboard
        </h1>
        <p className="text-body-l text-[var(--ds-color-text-muted)]">
          Monitor and manage your Business Voice Exchange system
        </p>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-[var(--ds-space-4)]">
        <Card className="p-[var(--ds-space-4)]">
          <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">Total Users</p>
          <p className="text-title-l text-[var(--ds-color-text-primary)]">{systemMetrics.totalUsers.toLocaleString()}</p>
          <p className="text-body-xs text-[var(--ds-color-text-success)]">+23 this week</p>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">Active Users</p>
          <p className="text-title-l text-[var(--ds-color-text-primary)]">{systemMetrics.activeUsers}</p>
          <p className="text-body-xs text-[var(--ds-color-text-muted)]">72% online</p>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">Phone Numbers</p>
          <p className="text-title-l text-[var(--ds-color-text-primary)]">{systemMetrics.totalNumbers.toLocaleString()}</p>
          <p className="text-body-xs text-[var(--ds-color-text-muted)]">544 available</p>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">Active Devices</p>
          <p className="text-title-l text-[var(--ds-color-text-primary)]">{systemMetrics.activeDevices.toLocaleString()}</p>
          <p className="text-body-xs text-[var(--ds-color-text-warning)]">124 offline</p>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">System Uptime</p>
          <p className="text-title-l text-[var(--ds-color-text-success)]">{systemMetrics.systemUptime}</p>
          <p className="text-body-xs text-[var(--ds-color-text-muted)]">30 days</p>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">System Load</p>
          <p className="text-title-l text-[var(--ds-color-text-primary)]">{systemMetrics.currentLoad}</p>
          <p className="text-body-xs text-[var(--ds-color-text-success)]">Healthy</p>
        </Card>
      </div>

      {/* Alerts Section */}
      <Card className="p-[var(--ds-space-6)]">
        <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
          <h2 className="text-title-m text-[var(--ds-color-text-primary)]">
            System Alerts
          </h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        
        <div className="space-y-[var(--ds-space-3)]">
          {alerts.map((alert) => (
            <div key={alert.id} className={`flex items-center justify-between p-[var(--ds-space-3)] rounded-[var(--ds-radius-md)] ${
              alert.type === 'error' ? 'bg-red-50 border border-red-200' :
              alert.type === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
              'bg-blue-50 border border-blue-200'
            }`}>
              <div className="flex items-center space-x-[var(--ds-space-3)]">
                <span className="text-xl">
                  <Icon 
                    name={alert.type === 'error' ? 'alert-circle' : alert.type === 'warning' ? 'alert-triangle' : 'info'} 
                    size="sm"
                    colorToken={alert.type === 'error' ? 'ds-color-intent-error' : alert.type === 'warning' ? 'ds-color-intent-warning' : 'ds-color-intent-info'}
                  />
                </span>
                <p className="text-body-m text-[var(--ds-color-text-primary)]">
                  {alert.message}
                </p>
              </div>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <span className="text-body-s text-[var(--ds-color-text-muted)]">
                  {alert.time}
                </span>
                <Button variant="ghost" size="sm">Dismiss</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
        {/* License Usage */}
        <Card className="p-[var(--ds-space-6)]">
          <h2 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
            License Usage
          </h2>
          
          <div className="space-y-[var(--ds-space-4)]">
            {licenseUsage.map((license) => (
              <div key={license.type}>
                <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                  <span className="text-body-m text-[var(--ds-color-text-primary)]">
                    {license.type}
                  </span>
                  <span className="text-body-s text-[var(--ds-color-text-muted)]">
                    {license.used} / {license.total}
                  </span>
                </div>
                <div className="w-full bg-[var(--ds-color-bg-muted)] rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      license.percentage > 90 ? 'bg-red-500' :
                      license.percentage > 75 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${license.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-[var(--ds-space-4)] pt-[var(--ds-space-4)] border-t border-[var(--ds-color-border-default)]">
            <Button variant="primary" size="sm" className="w-full">
              Manage Licenses
            </Button>
          </div>
        </Card>

        {/* Recent Admin Activity */}
        <Card className="p-[var(--ds-space-6)]">
          <h2 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
            Recent Admin Activity
          </h2>
          
          <div className="space-y-[var(--ds-space-3)]">
            {recentActivity.map((activity, index) => (
              <div key={index} className="pb-[var(--ds-space-3)] border-b border-[var(--ds-color-border-subtle)] last:border-b-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                      {activity.action}
                    </p>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {activity.details}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                      {activity.admin}
                    </p>
                    <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                      {activity.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-[var(--ds-space-4)] pt-[var(--ds-space-4)] border-t border-[var(--ds-color-border-default)]">
            <Button variant="ghost" size="sm" className="w-full">
              View Audit Log
            </Button>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
        <Card className="p-[var(--ds-space-4)] hover:shadow-lg transition-shadow cursor-pointer">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-3)]">
              <Icon name="user" size="xl" colorToken="ds-color-text-muted" />
            </div>
            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">Add User</p>
          </div>
        </Card>
        <Card className="p-[var(--ds-space-4)] hover:shadow-lg transition-shadow cursor-pointer">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-3)]">
              <Icon name="phone" size="xl" colorToken="ds-color-text-muted" />
            </div>
            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">Assign Number</p>
          </div>
        </Card>
        <Card className="p-[var(--ds-space-4)] hover:shadow-lg transition-shadow cursor-pointer">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-3)]">
              <Icon name="smartphone" size="xl" colorToken="ds-color-text-muted" />
            </div>
            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">Configure Device</p>
          </div>
        </Card>
        <Card className="p-[var(--ds-space-4)] hover:shadow-lg transition-shadow cursor-pointer">
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-3)]">
              <Icon name="bar-chart" size="xl" colorToken="ds-color-text-muted" />
            </div>
            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">View Reports</p>
          </div>
        </Card>
      </div>
    </div>
  )
}