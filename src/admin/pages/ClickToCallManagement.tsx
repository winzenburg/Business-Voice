import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface ClickToCallPolicy {
  id: string
  name: string
  description: string
  scope: 'global' | 'department' | 'user_group'
  target: string
  settings: {
    enableClickToCall: boolean
    allowExternalNumbers: boolean
    allowInternationalCalls: boolean
    requireConfirmation: boolean
    maxCallDuration: number
    allowedDomains: string[]
    blockedDomains: string[]
    enableCallRecording: boolean
    enablePresenceIntegration: boolean
  }
  features: {
    browserExtension: boolean
    mobileApp: boolean
    desktopApp: boolean
    outlookPlugin: boolean
    crmIntegration: boolean
    slackIntegration: boolean
    teamsIntegration: boolean
  }
  isActive: boolean
  createdAt: string
  lastModified: string
}

interface UserClickToCall {
  id: string
  userName: string
  department: string
  extensionsInstalled: string[]
  lastActivity: string
  callsToday: number
  totalCalls: number
  avgCallDuration: string
  topDomains: string[]
  status: 'active' | 'inactive' | 'suspended'
}

interface ClickToCallAnalytics {
  totalCalls: number
  totalUsers: number
  activeExtensions: number
  topDomains: {
    domain: string
    calls: number
  }[]
  callsByBrowser: {
    chrome: number
    edge: number
    firefox: number
    safari: number
  }
  peakHours: {
    hour: string
    calls: number
  }[]
}

export const ClickToCallManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'policies' | 'analytics' | 'settings'>('users')
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [showPolicyModal, setShowPolicyModal] = useState(false)

  // Mock data
  const policies: ClickToCallPolicy[] = [
    {
      id: '1',
      name: 'Executive Click-to-Call Policy',
      description: 'Full click-to-call access with international calling',
      scope: 'user_group',
      target: 'Executives',
      settings: {
        enableClickToCall: true,
        allowExternalNumbers: true,
        allowInternationalCalls: true,
        requireConfirmation: false,
        maxCallDuration: -1,
        allowedDomains: ['*'],
        blockedDomains: [],
        enableCallRecording: true,
        enablePresenceIntegration: true
      },
      features: {
        browserExtension: true,
        mobileApp: true,
        desktopApp: true,
        outlookPlugin: true,
        crmIntegration: true,
        slackIntegration: true,
        teamsIntegration: true
      },
      isActive: true,
      createdAt: '2024-01-15',
      lastModified: '2024-02-10'
    },
    {
      id: '2',
      name: 'Standard User Policy',
      description: 'Standard click-to-call for regular employees',
      scope: 'global',
      target: 'All Users',
      settings: {
        enableClickToCall: true,
        allowExternalNumbers: false,
        allowInternationalCalls: false,
        requireConfirmation: true,
        maxCallDuration: 60,
        allowedDomains: ['*.company.com', 'crm.company.com'],
        blockedDomains: ['*.competitor.com'],
        enableCallRecording: false,
        enablePresenceIntegration: true
      },
      features: {
        browserExtension: true,
        mobileApp: false,
        desktopApp: true,
        outlookPlugin: true,
        crmIntegration: true,
        slackIntegration: false,
        teamsIntegration: true
      },
      isActive: true,
      createdAt: '2024-01-10',
      lastModified: '2024-01-25'
    }
  ]

  const users: UserClickToCall[] = [
    {
      id: '1',
      userName: 'John Smith',
      department: 'Sales',
      extensionsInstalled: ['Chrome', 'Outlook'],
      lastActivity: '2 min ago',
      callsToday: 45,
      totalCalls: 1234,
      avgCallDuration: '3:45',
      topDomains: ['crm.company.com', 'support.company.com'],
      status: 'active'
    },
    {
      id: '2',
      userName: 'Sarah Johnson',
      department: 'Support',
      extensionsInstalled: ['Edge', 'Teams'],
      lastActivity: '15 min ago',
      callsToday: 32,
      totalCalls: 987,
      avgCallDuration: '5:23',
      topDomains: ['support.company.com', 'mail.google.com'],
      status: 'active'
    },
    {
      id: '3',
      userName: 'Mike Chen',
      department: 'Engineering',
      extensionsInstalled: ['Firefox'],
      lastActivity: '1 hour ago',
      callsToday: 5,
      totalCalls: 234,
      avgCallDuration: '2:15',
      topDomains: ['github.com', 'jira.company.com'],
      status: 'inactive'
    }
  ]

  const analytics: ClickToCallAnalytics = {
    totalCalls: 15847,
    totalUsers: 487,
    activeExtensions: 923,
    topDomains: [
      { domain: 'crm.company.com', calls: 5432 },
      { domain: 'support.company.com', calls: 3876 },
      { domain: 'mail.google.com', calls: 2345 },
      { domain: 'outlook.office.com', calls: 1987 }
    ],
    callsByBrowser: {
      chrome: 8234,
      edge: 4567,
      firefox: 2345,
      safari: 701
    },
    peakHours: [
      { hour: '9 AM', calls: 1234 },
      { hour: '10 AM', calls: 1876 },
      { hour: '11 AM', calls: 1654 },
      { hour: '2 PM', calls: 1987 }
    ]
  }

  const handleUserAction = (userId: string, action: 'suspend' | 'activate' | 'reset') => {
    console.log(`${action} user:`, userId)
  }

  const handleCreatePolicy = () => {
    setShowPolicyModal(true)
    console.log('Creating new click-to-call policy')
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Click-to-Call Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage browser extensions, policies, and usage analytics
          </p>
        </div>
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md">
            <Icon name="download" size="sm" />
            Export Report
          </Button>
          <Button variant="primary" size="md" onClick={handleCreatePolicy}>
            <Icon name="plus" size="sm" />
            Create Policy
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-[var(--ds-color-border-subtle)]">
        <div className="flex space-x-[var(--ds-space-8)]">
          {[
            { id: 'users', label: 'User Management', icon: 'users' },
            { id: 'policies', label: 'Policies', icon: 'shield' },
            { id: 'analytics', label: 'Analytics', icon: 'bar-chart' },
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

      {/* User Management Tab */}
      {activeTab === 'users' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="users" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalUsers}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Users</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="globe" size="xl" colorToken="ds-color-intent-success" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.activeExtensions}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Active Extensions</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="phone-call" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalCalls.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Calls</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="trending-up" size="xl" colorToken="ds-color-intent-warning" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {Math.round(analytics.totalCalls / analytics.totalUsers)}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Avg Calls/User</div>
            </Card>
          </div>

          {/* User List */}
          <div className="space-y-[var(--ds-space-4)]">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                Active Users
              </h3>
              <div className="flex items-center space-x-[var(--ds-space-3)]">
                <input
                  type="text"
                  placeholder="Search users..."
                  className="px-3 py-2 border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-s"
                />
                <Button variant="ghost" size="sm">
                  <Icon name="filter" size="sm" />
                </Button>
              </div>
            </div>

            {users.map((user) => (
              <Card key={user.id} className="p-[var(--ds-space-6)]">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                      <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                        {user.userName}
                      </h3>
                      <Badge 
                        variant={user.status === 'active' ? 'success' : 'default'} 
                        size="sm"
                      >
                        {user.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-[var(--ds-space-4)] mb-[var(--ds-space-3)]">
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Department</span>
                        <p className="text-body-s font-medium">{user.department}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Extensions</span>
                        <p className="text-body-s font-medium">{user.extensionsInstalled.join(', ')}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Calls Today</span>
                        <p className="text-body-s font-medium">{user.callsToday}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Total Calls</span>
                        <p className="text-body-s font-medium">{user.totalCalls}</p>
                      </div>
                      <div>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Avg Duration</span>
                        <p className="text-body-s font-medium">{user.avgCallDuration}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-[var(--ds-space-3)] text-body-xs text-[var(--ds-color-text-muted)]">
                      <span>Top domains: {user.topDomains.join(', ')}</span>
                      <span>•</span>
                      <span>Last activity: {user.lastActivity}</span>
                    </div>
                  </div>

                  {/* Actions */}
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

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="space-y-[var(--ds-space-6)]">
          {policies.map((policy) => (
            <Card key={policy.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                    <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                      {policy.name}
                    </h3>
                    <Badge 
                      variant={policy.isActive ? 'success' : 'default'} 
                      size="sm"
                    >
                      {policy.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                    <Badge variant="info" size="sm">
                      {policy.scope}
                    </Badge>
                  </div>
                  
                  <p className="text-body-m text-[var(--ds-color-text-muted)] mb-[var(--ds-space-4)]">
                    {policy.description}
                  </p>

                  {/* Policy Settings */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">External Calls</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.allowExternalNumbers ? 'Allowed' : 'Blocked'}
                      </p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">International</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.allowInternationalCalls ? 'Allowed' : 'Blocked'}
                      </p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Max Duration</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.maxCallDuration === -1 ? 'Unlimited' : `${policy.settings.maxCallDuration} min`}
                      </p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Recording</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.enableCallRecording ? 'Enabled' : 'Disabled'}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-[var(--ds-space-4)]">
                    <span className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)] block">
                      Enabled Features
                    </span>
                    <div className="flex items-center space-x-[var(--ds-space-2)] flex-wrap">
                      {Object.entries(policy.features).map(([feature, enabled]) => (
                        enabled && (
                          <Badge key={feature} variant="success" size="sm">
                            {feature.replace(/([A-Z])/g, ' $1').trim()}
                          </Badge>
                        )
                      ))}
                    </div>
                  </div>

                  <div className="text-body-s text-[var(--ds-color-text-muted)]">
                    Target: {policy.target} • Created: {policy.createdAt} • Modified: {policy.lastModified}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="ghost" size="sm">
                    {policy.isActive ? 'Disable' : 'Enable'}
                  </Button>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Icon name="trash" size="sm" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Top Domains */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Top Domains
            </h3>
            <div className="space-y-[var(--ds-space-3)]">
              {analytics.topDomains.map((domain, index) => (
                <div key={domain.domain} className="flex items-center justify-between">
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <span className="text-body-s font-bold text-[var(--ds-color-text-muted)] w-4">
                      {index + 1}
                    </span>
                    <span className="text-body-m">{domain.domain}</span>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className="w-32 bg-[var(--ds-color-bg-muted)] rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-[var(--ds-color-intent-primary)]"
                        style={{ width: `${(domain.calls / analytics.topDomains[0].calls) * 100}%` }}
                      />
                    </div>
                    <span className="text-body-l font-bold">{domain.calls.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Browser Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Calls by Browser
              </h3>
              <div className="space-y-[var(--ds-space-4)]">
                {Object.entries(analytics.callsByBrowser).map(([browser, calls]) => (
                  <div key={browser} className="flex items-center justify-between">
                    <span className="text-body-m capitalize">{browser}</span>
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-24 bg-[var(--ds-color-bg-muted)] rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-[var(--ds-color-intent-primary)]"
                          style={{ width: `${(calls / Math.max(...Object.values(analytics.callsByBrowser))) * 100}%` }}
                        />
                      </div>
                      <span className="text-body-m font-bold">{calls.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Peak Hours
              </h3>
              <div className="space-y-[var(--ds-space-4)]">
                {analytics.peakHours.map((hour) => (
                  <div key={hour.hour} className="flex items-center justify-between">
                    <span className="text-body-m">{hour.hour}</span>
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-24 bg-[var(--ds-color-bg-muted)] rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-[var(--ds-color-intent-primary)]"
                          style={{ width: `${(hour.calls / Math.max(...analytics.peakHours.map(h => h.calls))) * 100}%` }}
                        />
                      </div>
                      <span className="text-body-m font-bold">{hour.calls}</span>
                    </div>
                  </div>
                ))}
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
              Global Click-to-Call Settings
            </h3>
            <div className="space-y-[var(--ds-space-6)]">
              {/* Extension Management */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Extension Management
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-deploy extensions</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically install browser extensions via group policy</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Force extension updates</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically update extensions to latest version</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Security */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Security
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Allowed domains (one per line)
                    </label>
                    <textarea 
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)] h-24"
                      defaultValue="*.company.com\ncrm.company.com\nsupport.company.com"
                    />
                  </div>
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Blocked domains (one per line)
                    </label>
                    <textarea 
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)] h-24"
                      placeholder="Enter domains to block..."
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
                Reset to Default
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}