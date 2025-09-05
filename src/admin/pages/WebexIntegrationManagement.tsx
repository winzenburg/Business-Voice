import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface WebexOrganization {
  id: string
  name: string
  domain: string
  isConnected: boolean
  connectionDate: string
  lastSync: string
  userCount: number
  licenseCount: number
  licenseType: 'basic' | 'premium' | 'enterprise'
  status: 'active' | 'inactive' | 'error'
  apiVersion: string
  features: {
    meetings: boolean
    calling: boolean
    messaging: boolean
    whiteboard: boolean
    polling: boolean
    breakoutRooms: boolean
  }
}

interface WebexUser {
  id: string
  email: string
  displayName: string
  isConnected: boolean
  lastLogin: string
  meetingsCount: number
  callsCount: number
  licenseType: string
  department: string
  status: 'active' | 'suspended' | 'pending'
  permissions: string[]
}

interface WebexAnalytics {
  totalUsers: number
  connectedUsers: number
  totalMeetings: number
  totalCalls: number
  totalMinutes: number
  averageMeetingDuration: string
  storageUsed: string
  apiCalls: number
  peakConcurrentMeetings: number
  licenseUtilization: number
}

export const WebexIntegrationManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'analytics' | 'settings'>('overview')
  const [selectedUser, setSelectedUser] = useState<string | null>(null)

  // Mock data
  const webexOrg: WebexOrganization = {
    id: 'org_123',
    name: 'Acme Corporation',
    domain: 'acme.webex.com',
    isConnected: true,
    connectionDate: '2024-01-15',
    lastSync: '2 minutes ago',
    userCount: 487,
    licenseCount: 500,
    licenseType: 'enterprise',
    status: 'active',
    apiVersion: 'v1.0',
    features: {
      meetings: true,
      calling: true,
      messaging: true,
      whiteboard: true,
      polling: true,
      breakoutRooms: true
    }
  }

  const webexUsers: WebexUser[] = [
    {
      id: 'user_1',
      email: 'john.smith@company.com',
      displayName: 'John Smith',
      isConnected: true,
      lastLogin: '2 hours ago',
      meetingsCount: 45,
      callsCount: 123,
      licenseType: 'Enterprise',
      department: 'Sales',
      status: 'active',
      permissions: ['meetings:read', 'meetings:write', 'calling:read', 'messaging:read']
    },
    {
      id: 'user_2',
      email: 'sarah.johnson@company.com',
      displayName: 'Sarah Johnson',
      isConnected: true,
      lastLogin: '1 hour ago',
      meetingsCount: 67,
      callsCount: 89,
      licenseType: 'Premium',
      department: 'Marketing',
      status: 'active',
      permissions: ['meetings:read', 'meetings:write', 'messaging:read']
    },
    {
      id: 'user_3',
      email: 'mike.chen@company.com',
      displayName: 'Mike Chen',
      isConnected: false,
      lastLogin: 'Never',
      meetingsCount: 0,
      callsCount: 0,
      licenseType: 'Basic',
      department: 'Engineering',
      status: 'pending',
      permissions: ['meetings:read']
    }
  ]

  const analytics: WebexAnalytics = {
    totalUsers: 487,
    connectedUsers: 423,
    totalMeetings: 3847,
    totalCalls: 15623,
    totalMinutes: 234567,
    averageMeetingDuration: '42 min',
    storageUsed: '2.3 TB',
    apiCalls: 156789,
    peakConcurrentMeetings: 87,
    licenseUtilization: 84.6
  }

  const handleDisconnectOrg = () => {
    console.log('Disconnecting Webex organization')
  }

  const handleSyncUsers = () => {
    console.log('Syncing Webex users')
  }

  const handleUserAction = (userId: string, action: 'suspend' | 'activate' | 'reset') => {
    console.log(`${action} user:`, userId)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Webex Integration Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage Cisco Webex integration and user synchronization
          </p>
        </div>
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md" onClick={handleSyncUsers}>
            <Icon name="refresh" size="sm" />
            Sync Now
          </Button>
          <Button variant="destructive" size="md" onClick={handleDisconnectOrg}>
            <Icon name="x" size="sm" />
            Disconnect
          </Button>
        </div>
      </div>

      {/* Organization Status */}
      <Card className="p-[var(--ds-space-6)]">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-[var(--ds-space-4)]">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
              webexOrg.isConnected ? 'bg-green-100' : 'bg-red-100'
            }`}>
              <Icon 
                name="globe" 
                size="xl" 
                className={webexOrg.isConnected ? 'text-green-600' : 'text-red-600'} 
              />
            </div>
            <div>
              <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                  {webexOrg.name}
                </h3>
                <Badge 
                  variant={webexOrg.status === 'active' ? 'success' : 'destructive'} 
                  size="sm"
                >
                  {webexOrg.status}
                </Badge>
                <Badge variant="info" size="sm">
                  {webexOrg.licenseType}
                </Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] text-body-s">
                <div>
                  <span className="text-[var(--ds-color-text-muted)]">Domain:</span>
                  <span className="ml-2 font-medium">{webexOrg.domain}</span>
                </div>
                <div>
                  <span className="text-[var(--ds-color-text-muted)]">Connected:</span>
                  <span className="ml-2 font-medium">{webexOrg.connectionDate}</span>
                </div>
                <div>
                  <span className="text-[var(--ds-color-text-muted)]">Last Sync:</span>
                  <span className="ml-2 font-medium">{webexOrg.lastSync}</span>
                </div>
                <div>
                  <span className="text-[var(--ds-color-text-muted)]">API Version:</span>
                  <span className="ml-2 font-medium">{webexOrg.apiVersion}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-title-l font-bold text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
              {webexOrg.userCount}/{webexOrg.licenseCount}
            </div>
            <div className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              Licenses Used
            </div>
            <div className="w-32 bg-[var(--ds-color-bg-muted)] rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-[var(--ds-color-intent-primary)]"
                style={{ width: `${(webexOrg.userCount / webexOrg.licenseCount) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Navigation Tabs */}
      <div className="border-b border-[var(--ds-color-border-subtle)]">
        <div className="flex space-x-[var(--ds-space-8)]">
          {[
            { id: 'overview', label: 'Overview', icon: 'bar-chart' },
            { id: 'users', label: 'Users', icon: 'users' },
            { id: 'analytics', label: 'Analytics', icon: 'activity' },
            { id: 'settings', label: 'Settings', icon: 'settings' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-[var(--ds-space-2)] pb-[var(--ds-space-4)] border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[var(--ds-color-intent-primary)] text-[var(--ds-color-intent-primary)]'
                  : 'border-transparent text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
              }`}
            >
              <Icon name={tab.icon as any} size="sm" />
              <span className="text-body-m">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Feature Status */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Available Features
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-[var(--ds-space-4)]">
              {Object.entries(webexOrg.features).map(([feature, enabled]) => (
                <div key={feature} className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                  <span className="text-body-m capitalize">{feature.replace(/([A-Z])/g, ' $1').trim()}</span>
                  <Badge variant={enabled ? 'success' : 'default'} size="sm">
                    {enabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="users" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.connectedUsers}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Connected Users</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="video" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalMeetings.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Meetings</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="phone-call" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalCalls.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Calls</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="hard-drive" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.storageUsed}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Storage Used</div>
            </Card>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-[var(--ds-space-6)]">
          <div className="flex items-center justify-between">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              Webex Users ({webexUsers.length})
            </h3>
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <input
                type="text"
                placeholder="Search users..."
                className="px-3 py-2 border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-s"
              />
              <Button variant="secondary" size="sm">
                <Icon name="download" size="sm" />
                Export
              </Button>
            </div>
          </div>

          <div className="space-y-[var(--ds-space-4)]">
            {webexUsers.map((user) => (
              <Card key={user.id} className="p-[var(--ds-space-6)]">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                      <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                        {user.displayName}
                      </h3>
                      <Badge 
                        variant={
                          user.status === 'active' ? 'success' : 
                          user.status === 'pending' ? 'warning' : 'default'
                        } 
                        size="sm"
                      >
                        {user.status}
                      </Badge>
                      <Badge 
                        variant={user.isConnected ? 'info' : 'default'} 
                        size="sm"
                      >
                        {user.isConnected ? 'Connected' : 'Disconnected'}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-[var(--ds-space-4)] mb-[var(--ds-space-3)]">
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Email</span>
                        <p className="text-body-s font-medium">{user.email}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Department</span>
                        <p className="text-body-s font-medium">{user.department}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">License</span>
                        <p className="text-body-s font-medium">{user.licenseType}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Meetings</span>
                        <p className="text-body-s font-medium">{user.meetingsCount}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Last Login</span>
                        <p className="text-body-s font-medium">{user.lastLogin}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">Permissions:</span>
                      {user.permissions.map((permission) => (
                        <Badge key={permission} variant="default" size="sm">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleUserAction(user.id, user.status === 'active' ? 'suspend' : 'activate')}
                    >
                      {user.status === 'active' ? 'Suspend' : 'Activate'}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleUserAction(user.id, 'reset')}
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Usage Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="clock" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalMinutes.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Minutes</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="bar-chart-2" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.averageMeetingDuration}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Avg Duration</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="activity" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.peakConcurrentMeetings}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Peak Concurrent</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="zap" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.apiCalls.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">API Calls</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="pie-chart" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.licenseUtilization}%
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">License Utilization</div>
            </Card>
          </div>

          {/* Detailed Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                User Adoption
              </h3>
              <div className="space-y-[var(--ds-space-4)]">
                <div className="flex items-center justify-between">
                  <span className="text-body-m">Connected Users</span>
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className="w-24 bg-[var(--ds-color-bg-muted)] rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-green-500"
                        style={{ width: `${(analytics.connectedUsers / analytics.totalUsers) * 100}%` }}
                      />
                    </div>
                    <span className="text-body-m font-bold">{analytics.connectedUsers}/{analytics.totalUsers}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-m">License Utilization</span>
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className="w-24 bg-[var(--ds-color-bg-muted)] rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-[var(--ds-color-intent-primary)]"
                        style={{ width: `${analytics.licenseUtilization}%` }}
                      />
                    </div>
                    <span className="text-body-m font-bold">{analytics.licenseUtilization}%</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Feature Usage
              </h3>
              <div className="space-y-[var(--ds-space-3)]">
                <div className="flex items-center justify-between">
                  <span className="text-body-m">Meetings</span>
                  <span className="text-body-l font-bold">{analytics.totalMeetings.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-m">Calls</span>
                  <span className="text-body-l font-bold">{analytics.totalCalls.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-m">Storage Used</span>
                  <span className="text-body-l font-bold">{analytics.storageUsed}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Integration Settings
            </h3>
            <div className="space-y-[var(--ds-space-6)]">
              {/* Sync Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Synchronization
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Sync frequency (minutes)
                    </label>
                    <input 
                      type="number" 
                      defaultValue="15"
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-sync user changes</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically sync user additions, deletions, and updates</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Feature Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Feature Control
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable Webex Calling integration</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Route calls through Webex when available</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-centers rounded-full bg-[var(--ds-color-bg-muted)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Sync meeting recordings</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Import meeting recordings into Business Voice</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* API Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  API Configuration
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Rate limit (requests per minute)
                    </label>
                    <input 
                      type="number" 
                      defaultValue="1000"
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]"
                    />
                  </div>
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Timeout (seconds)
                    </label>
                    <input 
                      type="number" 
                      defaultValue="30"
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-[var(--ds-space-3)] mt-[var(--ds-space-6)]">
              <Button variant="primary" size="md">
                Save Settings
              </Button>
              <Button variant="secondary" size="md">
                Test Connection
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}