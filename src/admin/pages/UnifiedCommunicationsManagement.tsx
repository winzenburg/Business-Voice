import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface UCPolicy {
  id: string
  name: string
  description: string
  scope: 'global' | 'department' | 'user_group'
  target: string
  settings: {
    allowExternalCalls: boolean
    allowVideoRecording: boolean
    allowScreenSharing: boolean
    allowFileSharing: boolean
    maxMeetingDuration: number
    allowGuestAccess: boolean
    requireMeetingPasswords: boolean
    enablePresenceIntegration: boolean
    allowMobileAccess: boolean
  }
  integrations: {
    teams: boolean
    slack: boolean
    zoom: boolean
    webex: boolean
    calendar: boolean
    email: boolean
  }
  isActive: boolean
  createdAt: string
  lastModified: string
}

interface UCAnalytics {
  totalCalls: number
  totalMeetings: number
  totalMessages: number
  averageCallDuration: string
  activeUsers: number
  integrationUsage: {
    teams: number
    slack: number
    zoom: number
    webex: number
  }
  qualityMetrics: {
    excellent: number
    good: number
    fair: number
    poor: number
  }
}

export const UnifiedCommunicationsManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'policies' | 'integrations' | 'analytics' | 'settings'>('policies')
  const [selectedPolicy, setSelectedPolicy] = useState<string | null>(null)
  const [showPolicyModal, setShowPolicyModal] = useState(false)

  // Mock data
  const policies: UCPolicy[] = [
    {
      id: '1',
      name: 'Executive Policy',
      description: 'Full UC access for executive team',
      scope: 'user_group',
      target: 'Executives',
      settings: {
        allowExternalCalls: true,
        allowVideoRecording: true,
        allowScreenSharing: true,
        allowFileSharing: true,
        maxMeetingDuration: 480,
        allowGuestAccess: true,
        requireMeetingPasswords: false,
        enablePresenceIntegration: true,
        allowMobileAccess: true
      },
      integrations: {
        teams: true,
        slack: true,
        zoom: true,
        webex: true,
        calendar: true,
        email: true
      },
      isActive: true,
      createdAt: '2024-01-15',
      lastModified: '2024-02-10'
    },
    {
      id: '2',
      name: 'Standard User Policy',
      description: 'Standard UC access for regular employees',
      scope: 'global',
      target: 'All Users',
      settings: {
        allowExternalCalls: false,
        allowVideoRecording: false,
        allowScreenSharing: true,
        allowFileSharing: true,
        maxMeetingDuration: 120,
        allowGuestAccess: false,
        requireMeetingPasswords: true,
        enablePresenceIntegration: true,
        allowMobileAccess: true
      },
      integrations: {
        teams: true,
        slack: false,
        zoom: false,
        webex: true,
        calendar: true,
        email: true
      },
      isActive: true,
      createdAt: '2024-01-10',
      lastModified: '2024-01-25'
    }
  ]

  const analytics: UCAnalytics = {
    totalCalls: 15847,
    totalMeetings: 3294,
    totalMessages: 89456,
    averageCallDuration: '8:34',
    activeUsers: 1247,
    integrationUsage: {
      teams: 782,
      slack: 156,
      zoom: 89,
      webex: 445
    },
    qualityMetrics: {
      excellent: 78,
      good: 18,
      fair: 3,
      poor: 1
    }
  }

  const handleCreatePolicy = () => {
    setShowPolicyModal(true)
    console.log('Creating new UC policy')
  }

  const handleEditPolicy = (policyId: string) => {
    setSelectedPolicy(policyId)
    setShowPolicyModal(true)
    console.log('Editing policy:', policyId)
  }

  const handleTogglePolicy = (policyId: string) => {
    console.log('Toggling policy:', policyId)
  }

  const handleDeletePolicy = (policyId: string) => {
    console.log('Deleting policy:', policyId)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Unified Communications Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage UC policies, integrations, and analytics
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
            { id: 'policies', label: 'Policies', icon: 'shield' },
            { id: 'integrations', label: 'Integrations', icon: 'globe' },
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

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Policies List */}
          <div className="space-y-[var(--ds-space-4)]">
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

                    {/* Policy Details */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Target</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{policy.target}</p>
                      </div>
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Max Duration</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{policy.settings.maxMeetingDuration} min</p>
                      </div>
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">External Calls</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          {policy.settings.allowExternalCalls ? 'Allowed' : 'Blocked'}
                        </p>
                      </div>
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Recording</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          {policy.settings.allowVideoRecording ? 'Enabled' : 'Disabled'}
                        </p>
                      </div>
                    </div>

                    {/* Integrations */}
                    <div className="mb-[var(--ds-space-4)]">
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)] block">
                        Enabled Integrations
                      </span>
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        {Object.entries(policy.integrations).map(([integration, enabled]) => (
                          <Badge 
                            key={integration}
                            variant={enabled ? 'success' : 'default'} 
                            size="sm"
                          >
                            {integration}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="text-body-s text-[var(--ds-color-text-muted)]">
                      Created: {policy.createdAt} • Modified: {policy.lastModified}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleTogglePolicy(policy.id)}
                    >
                      {policy.isActive ? 'Disable' : 'Enable'}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleEditPolicy(policy.id)}
                    >
                      Edit
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDeletePolicy(policy.id)}
                    >
                      <Icon name="trash" size="sm" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Integrations Tab */}
      {activeTab === 'integrations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-6)]">
          {[
            { name: 'Microsoft Teams', icon: 'users', connected: true, users: 782 },
            { name: 'Slack', icon: 'message-circle', connected: false, users: 156 },
            { name: 'Zoom', icon: 'video', connected: true, users: 89 },
            { name: 'Webex', icon: 'video', connected: true, users: 445 },
            { name: 'Google Calendar', icon: 'calendar', connected: true, users: 1247 },
            { name: 'Outlook', icon: 'mail', connected: true, users: 1156 }
          ].map((integration) => (
            <Card key={integration.name} className="p-[var(--ds-space-6)]">
              <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-12 h-12 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                    <Icon name={integration.icon as any} size="lg" />
                  </div>
                  <div>
                    <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                      {integration.name}
                    </h3>
                    <Badge 
                      variant={integration.connected ? 'success' : 'default'} 
                      size="sm"
                    >
                      {integration.connected ? 'Connected' : 'Disconnected'}
                    </Badge>
                  </div>
                </div>
                <Button 
                  variant={integration.connected ? 'secondary' : 'primary'} 
                  size="sm"
                >
                  {integration.connected ? 'Configure' : 'Connect'}
                </Button>
              </div>

              {integration.connected && (
                <div className="space-y-[var(--ds-space-3)]">
                  <div className="flex items-center justify-between">
                    <span className="text-body-s text-[var(--ds-color-text-muted)]">Active Users</span>
                    <span className="text-body-s font-medium">{integration.users.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-body-s text-[var(--ds-color-text-muted)]">Status</span>
                    <div className="flex items-center space-x-[var(--ds-space-1)]">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-body-s">Healthy</span>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="phone-call" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalCalls.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Calls</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="video" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalMeetings.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Meetings</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="message-circle" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalMessages.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Messages</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="clock" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.averageCallDuration}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Avg Call Duration</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="users" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.activeUsers.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Active Users</div>
            </Card>
          </div>

          {/* Integration Usage */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Integration Usage
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
              {Object.entries(analytics.integrationUsage).map(([integration, usage]) => (
                <div key={integration} className="flex items-center justify-between p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                  <span className="text-body-m font-medium capitalize">{integration}</span>
                  <span className="text-body-l font-bold">{usage}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quality Metrics */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Call Quality Distribution
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
              {Object.entries(analytics.qualityMetrics).map(([quality, percentage]) => (
                <div key={quality} className="text-center">
                  <div className={`text-title-l font-bold mb-[var(--ds-space-1)] ${
                    quality === 'excellent' ? 'text-green-600' :
                    quality === 'good' ? 'text-blue-600' :
                    quality === 'fair' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {percentage}%
                  </div>
                  <div className="text-body-s text-[var(--ds-color-text-muted)] capitalize">
                    {quality}
                  </div>
                  <div className={`w-full h-2 rounded-full mt-[var(--ds-space-2)] ${
                    quality === 'excellent' ? 'bg-green-200' :
                    quality === 'good' ? 'bg-blue-200' :
                    quality === 'fair' ? 'bg-yellow-200' : 'bg-red-200'
                  }`}>
                    <div 
                      className={`h-2 rounded-full ${
                        quality === 'excellent' ? 'bg-green-600' :
                        quality === 'good' ? 'bg-blue-600' :
                        quality === 'fair' ? 'bg-yellow-600' : 'bg-red-600'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Global UC Settings
            </h3>
            <div className="space-y-[var(--ds-space-6)]">
              {/* General Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  General
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable Global Presence</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Show user presence across all UC channels</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-join Audio</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically join meeting audio when available</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-bg-muted)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Security Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Security
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Require Meeting Passwords</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Enforce password protection for all meetings</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable End-to-End Encryption</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Encrypt all UC communications</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quality Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Quality & Performance
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Default Video Quality
                    </label>
                    <select className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]">
                      <option value="auto">Auto (Recommended)</option>
                      <option value="720p">720p HD</option>
                      <option value="1080p">1080p Full HD</option>
                      <option value="480p">480p Standard</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Bandwidth Optimization
                    </label>
                    <select className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]">
                      <option value="auto">Auto</option>
                      <option value="high">High Quality</option>
                      <option value="balanced">Balanced</option>
                      <option value="low">Bandwidth Saver</option>
                    </select>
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