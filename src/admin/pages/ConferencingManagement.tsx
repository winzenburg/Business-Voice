import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface ConferencePolicy {
  id: string
  name: string
  description: string
  scope: 'global' | 'department' | 'user_group'
  target: string
  settings: {
    maxParticipants: number
    maxDuration: number
    allowRecording: boolean
    allowScreenShare: boolean
    allowDialIn: boolean
    allowVideo: boolean
    autoRecording: boolean
    requirePasscode: boolean
    allowExternalParticipants: boolean
    enableWaitingRoom: boolean
  }
  features: {
    breakoutRooms: boolean
    polling: boolean
    whiteboard: boolean
    transcription: boolean
    translation: boolean
    backgroundEffects: boolean
    endToEndEncryption: boolean
  }
  isActive: boolean
  createdAt: string
  lastModified: string
}

interface ConferenceBridge {
  id: string
  name: string
  phoneNumber: string
  maxCapacity: number
  currentUsage: number
  status: 'active' | 'inactive' | 'maintenance'
  region: string
  provider: string
  accessCodes: {
    host: string
    participant: string
    admin: string
  }
}

interface ConferenceAnalytics {
  totalConferences: number
  totalMinutes: number
  totalParticipants: number
  averageDuration: string
  peakConcurrency: number
  recordingStorage: string
  topFeatures: {
    screenShare: number
    recording: number
    video: number
    dialIn: number
  }
}

export const ConferencingManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bridges' | 'policies' | 'analytics' | 'settings'>('bridges')
  const [selectedBridge, setSelectedBridge] = useState<string | null>(null)
  const [showPolicyModal, setShowPolicyModal] = useState(false)

  // Mock data
  const conferenceBridges: ConferenceBridge[] = [
    {
      id: '1',
      name: 'Primary Bridge - US West',
      phoneNumber: '+1 (555) 123-4567',
      maxCapacity: 500,
      currentUsage: 127,
      status: 'active',
      region: 'US West',
      provider: 'Business Voice Cloud',
      accessCodes: {
        host: '123456#',
        participant: '654321#',
        admin: '999999#'
      }
    },
    {
      id: '2',
      name: 'Secondary Bridge - US East',
      phoneNumber: '+1 (555) 987-6543',
      maxCapacity: 500,
      currentUsage: 89,
      status: 'active',
      region: 'US East',
      provider: 'Business Voice Cloud',
      accessCodes: {
        host: '234567#',
        participant: '765432#',
        admin: '888888#'
      }
    },
    {
      id: '3',
      name: 'Overflow Bridge',
      phoneNumber: '+1 (555) 456-7890',
      maxCapacity: 200,
      currentUsage: 0,
      status: 'inactive',
      region: 'US Central',
      provider: 'Backup Provider',
      accessCodes: {
        host: '345678#',
        participant: '876543#',
        admin: '777777#'
      }
    }
  ]

  const policies: ConferencePolicy[] = [
    {
      id: '1',
      name: 'Executive Conference Policy',
      description: 'Unlimited conferencing with all features',
      scope: 'user_group',
      target: 'Executives',
      settings: {
        maxParticipants: 500,
        maxDuration: 480,
        allowRecording: true,
        allowScreenShare: true,
        allowDialIn: true,
        allowVideo: true,
        autoRecording: true,
        requirePasscode: false,
        allowExternalParticipants: true,
        enableWaitingRoom: false
      },
      features: {
        breakoutRooms: true,
        polling: true,
        whiteboard: true,
        transcription: true,
        translation: true,
        backgroundEffects: true,
        endToEndEncryption: true
      },
      isActive: true,
      createdAt: '2024-01-15',
      lastModified: '2024-02-10'
    },
    {
      id: '2',
      name: 'Standard User Policy',
      description: 'Standard conferencing for regular employees',
      scope: 'global',
      target: 'All Users',
      settings: {
        maxParticipants: 100,
        maxDuration: 120,
        allowRecording: false,
        allowScreenShare: true,
        allowDialIn: true,
        allowVideo: true,
        autoRecording: false,
        requirePasscode: true,
        allowExternalParticipants: false,
        enableWaitingRoom: true
      },
      features: {
        breakoutRooms: false,
        polling: true,
        whiteboard: false,
        transcription: false,
        translation: false,
        backgroundEffects: true,
        endToEndEncryption: true
      },
      isActive: true,
      createdAt: '2024-01-10',
      lastModified: '2024-01-25'
    }
  ]

  const analytics: ConferenceAnalytics = {
    totalConferences: 3847,
    totalMinutes: 234567,
    totalParticipants: 15234,
    averageDuration: '42 min',
    peakConcurrency: 87,
    recordingStorage: '2.3 TB',
    topFeatures: {
      screenShare: 2145,
      recording: 1234,
      video: 2987,
      dialIn: 3456
    }
  }

  const getUsageColor = (usage: number, capacity: number): string => {
    const percentage = (usage / capacity) * 100
    if (percentage > 80) return 'text-red-600'
    if (percentage > 60) return 'text-yellow-600'
    return 'text-green-600'
  }

  const handleBridgeAction = (bridgeId: string, action: 'activate' | 'deactivate' | 'reset') => {
    console.log(`${action} bridge:`, bridgeId)
  }

  const handleCreatePolicy = () => {
    setShowPolicyModal(true)
    console.log('Creating new conference policy')
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Conferencing Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage conference bridges, policies, and usage analytics
          </p>
        </div>
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md">
            <Icon name="download" size="sm" />
            Export Report
          </Button>
          <Button variant="primary" size="md" onClick={handleCreatePolicy}>
            <Icon name="plus" size="sm" />
            Add Bridge
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-[var(--ds-color-border-subtle)]">
        <div className="flex space-x-[var(--ds-space-8)]">
          {[
            { id: 'bridges', label: 'Conference Bridges', icon: 'phone-call' },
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

      {/* Conference Bridges Tab */}
      {activeTab === 'bridges' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Bridge Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                <Icon name="activity" size="lg" colorToken="ds-color-intent-success" />
                <Badge variant="success" size="sm">Active</Badge>
              </div>
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {conferenceBridges.filter(b => b.status === 'active').length}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Active Bridges</div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                <Icon name="users" size="lg" colorToken="ds-color-intent-primary" />
                <span className="text-body-xs text-[var(--ds-color-text-muted)]">Live</span>
              </div>
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {conferenceBridges.reduce((sum, b) => sum + b.currentUsage, 0)}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Current Participants</div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                <Icon name="zap" size="lg" colorToken="ds-color-intent-warning" />
                <span className="text-body-xs text-[var(--ds-color-text-muted)]">Total</span>
              </div>
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {conferenceBridges.reduce((sum, b) => sum + b.maxCapacity, 0)}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Capacity</div>
            </Card>
          </div>

          {/* Bridge List */}
          <div className="space-y-[var(--ds-space-4)]">
            {conferenceBridges.map((bridge) => (
              <Card key={bridge.id} className="p-[var(--ds-space-6)]">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                      <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                        {bridge.name}
                      </h3>
                      <Badge 
                        variant={
                          bridge.status === 'active' ? 'success' : 
                          bridge.status === 'maintenance' ? 'warning' : 'default'
                        } 
                        size="sm"
                      >
                        {bridge.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Phone Number</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{bridge.phoneNumber}</p>
                      </div>
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Region</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{bridge.region}</p>
                      </div>
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Provider</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{bridge.provider}</p>
                      </div>
                      <div>
                        <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Usage</span>
                        <p className={`text-body-s font-bold ${getUsageColor(bridge.currentUsage, bridge.maxCapacity)}`}>
                          {bridge.currentUsage}/{bridge.maxCapacity}
                        </p>
                      </div>
                    </div>

                    {/* Access Codes */}
                    <div className="flex items-center space-x-[var(--ds-space-6)] mb-[var(--ds-space-3)]">
                      <div>
                        <span className="text-body-xs text-[var(--ds-color-text-muted)]">Host:</span>
                        <span className="ml-2 text-body-s font-medium">{bridge.accessCodes.host}</span>
                      </div>
                      <div>
                        <span className="text-body-xs text-[var(--ds-color-text-muted)]">Participant:</span>
                        <span className="ml-2 text-body-s font-medium">{bridge.accessCodes.participant}</span>
                      </div>
                      <div>
                        <span className="text-body-xs text-[var(--ds-color-text-muted)]">Admin:</span>
                        <span className="ml-2 text-body-s font-medium">{bridge.accessCodes.admin}</span>
                      </div>
                    </div>

                    {/* Usage Bar */}
                    <div className="w-full bg-[var(--ds-color-bg-muted)] rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          (bridge.currentUsage / bridge.maxCapacity) > 0.8 ? 'bg-red-500' :
                          (bridge.currentUsage / bridge.maxCapacity) > 0.6 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${(bridge.currentUsage / bridge.maxCapacity) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleBridgeAction(bridge.id, bridge.status === 'active' ? 'deactivate' : 'activate')}
                    >
                      {bridge.status === 'active' ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button variant="ghost" size="sm">
                      Configure
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleBridgeAction(bridge.id, 'reset')}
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
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Max Participants</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">{policy.settings.maxParticipants}</p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Max Duration</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">{policy.settings.maxDuration} min</p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Recording</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.allowRecording ? 'Allowed' : 'Disabled'}
                      </p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">External Users</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.allowExternalParticipants ? 'Allowed' : 'Blocked'}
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
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="video" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalConferences.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Conferences</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="clock" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalMinutes.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Minutes</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="users" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalParticipants.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Participants</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="bar-chart-2" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.averageDuration}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Avg Duration</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="activity" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.peakConcurrency}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Peak Concurrent</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="hard-drive" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.recordingStorage}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Recording Storage</div>
            </Card>
          </div>

          {/* Feature Usage */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Feature Usage
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
              {Object.entries(analytics.topFeatures).map(([feature, usage]) => (
                <div key={feature} className="text-center p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                  <Icon 
                    name={
                      feature === 'screenShare' ? 'monitor' :
                      feature === 'recording' ? 'video' :
                      feature === 'video' ? 'video' :
                      'phone'
                    } 
                    size="lg" 
                    className="mx-auto mb-[var(--ds-space-2)]" 
                  />
                  <div className="text-title-m font-bold">{usage.toLocaleString()}</div>
                  <div className="text-body-s text-[var(--ds-color-text-muted)] capitalize">
                    {feature.replace(/([A-Z])/g, ' $1').trim()}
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
              Global Conference Settings
            </h3>
            <div className="space-y-[var(--ds-space-6)]">
              {/* General Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  General
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Default Conference Duration (minutes)
                    </label>
                    <input 
                      type="number" 
                      defaultValue="60"
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-extend conferences</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically extend active conferences by 15 minutes</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Recording Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Recording
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-record all conferences</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Start recording automatically when conference begins</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-bg-muted)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                    </button>
                  </div>
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Recording retention (days)
                    </label>
                    <input 
                      type="number" 
                      defaultValue="90"
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]"
                    />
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
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Require meeting passwords</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">All conferences must have a password</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable waiting room</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Host must admit participants individually</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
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