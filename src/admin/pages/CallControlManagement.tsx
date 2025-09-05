import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface TransferPolicy {
  id: string
  name: string
  description: string
  scope: 'global' | 'department' | 'user_group'
  target: string
  rules: {
    allowExternalTransfer: boolean
    allowBlindTransfer: boolean
    allowAttendedTransfer: boolean
    requireSupervisorApproval: boolean
    maxHoldTime: number
    allowCallRecording: boolean
    restrictedNumbers: string[]
  }
  enabled: boolean
  usersCount: number
  createdBy: string
  lastModified: string
}

interface CallMetrics {
  totalCalls: number
  transferredCalls: number
  transferSuccessRate: number
  averageHoldTime: string
  blindTransfers: number
  attendedTransfers: number
  failedTransfers: number
  recordedCalls: number
}

interface SystemSettings {
  maxConcurrentCalls: number
  defaultHoldMusic: string
  transferTimeout: number
  recordingRetention: number
  autoAnswerDelay: number
  callParkTimeout: number
  enableCallWaiting: boolean
  enableCallRecording: boolean
  requireTransferConfirmation: boolean
  logAllTransfers: boolean
}

export const CallControlManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'policies' | 'settings' | 'analytics' | 'logs'>('overview')
  const [selectedPolicy, setSelectedPolicy] = useState<string | null>(null)

  // Mock data
  const [policies, setPolicies] = useState<TransferPolicy[]>([
    {
      id: '1',
      name: 'Executive Transfer Policy',
      description: 'Full transfer privileges for executive team',
      scope: 'user_group',
      target: 'Executive Team',
      rules: {
        allowExternalTransfer: true,
        allowBlindTransfer: true,
        allowAttendedTransfer: true,
        requireSupervisorApproval: false,
        maxHoldTime: 300, // 5 minutes
        allowCallRecording: true,
        restrictedNumbers: []
      },
      enabled: true,
      usersCount: 8,
      createdBy: 'System Admin',
      lastModified: '2 days ago'
    },
    {
      id: '2',
      name: 'Support Team Standard',
      description: 'Standard transfer rules for support staff',
      scope: 'department',
      target: 'Customer Support',
      rules: {
        allowExternalTransfer: false,
        allowBlindTransfer: true,
        allowAttendedTransfer: true,
        requireSupervisorApproval: false,
        maxHoldTime: 180, // 3 minutes
        allowCallRecording: true,
        restrictedNumbers: ['911', '411']
      },
      enabled: true,
      usersCount: 24,
      createdBy: 'Support Manager',
      lastModified: '1 week ago'
    },
    {
      id: '3',
      name: 'Restricted Access',
      description: 'Limited transfer capabilities for new employees',
      scope: 'user_group',
      target: 'New Employees',
      rules: {
        allowExternalTransfer: false,
        allowBlindTransfer: false,
        allowAttendedTransfer: true,
        requireSupervisorApproval: true,
        maxHoldTime: 120, // 2 minutes
        allowCallRecording: false,
        restrictedNumbers: ['911', '411', '555-0100']
      },
      enabled: true,
      usersCount: 6,
      createdBy: 'HR Manager',
      lastModified: '3 days ago'
    }
  ])

  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    maxConcurrentCalls: 50,
    defaultHoldMusic: 'classical',
    transferTimeout: 30,
    recordingRetention: 90,
    autoAnswerDelay: 2,
    callParkTimeout: 300,
    enableCallWaiting: true,
    enableCallRecording: true,
    requireTransferConfirmation: false,
    logAllTransfers: true
  })

  const metrics: CallMetrics = {
    totalCalls: 1247,
    transferredCalls: 312,
    transferSuccessRate: 96.8,
    averageHoldTime: '1:34',
    blindTransfers: 186,
    attendedTransfers: 126,
    failedTransfers: 10,
    recordedCalls: 892
  }

  const callLogs = [
    { id: '1', time: '2:30 PM', user: 'John Doe', action: 'Blind Transfer', from: '+1 (555) 123-4567', to: 'Ext 1002', status: 'Success', duration: '0:45' },
    { id: '2', time: '2:25 PM', user: 'Sarah Wilson', action: 'Hold', from: '+1 (555) 987-6543', to: 'N/A', status: 'Active', duration: '2:15' },
    { id: '3', time: '2:20 PM', user: 'Mike Chen', action: 'Attended Transfer', from: '+1 (555) 456-7890', to: 'Ext 1005', status: 'Success', duration: '1:22' },
    { id: '4', time: '2:15 PM', user: 'Lisa Rodriguez', action: 'Transfer', from: '+1 (555) 333-2222', to: 'External', status: 'Failed', duration: '0:12' },
  ]

  const togglePolicy = (policyId: string) => {
    setPolicies(prev => prev.map(policy => 
      policy.id === policyId ? { ...policy, enabled: !policy.enabled } : policy
    ))
  }

  const updateSystemSetting = (key: keyof SystemSettings, value: any) => {
    setSystemSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Call Control Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage hold, transfer, and call control policies organization-wide
          </p>
        </div>
        <div className="flex items-center space-x-[var(--ds-space-2)]">
          <Button variant="secondary" size="md">
            <Icon name="download" size="sm" className="mr-[var(--ds-space-1)]" />
            Export Logs
          </Button>
          <Button variant="primary" size="md">
            <Icon name="plus" size="sm" className="mr-[var(--ds-space-1)]" />
            Create Policy
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                <Icon name="phone" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-primary)]">{metrics.totalCalls}</p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Total Calls Today</p>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-success)] rounded-full flex items-center justify-center">
                <Icon name="phone-forwarded" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-success)]">{metrics.transferredCalls}</p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Transfers</p>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-info)] rounded-full flex items-center justify-center">
                <Icon name="pause" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-info)]">{metrics.averageHoldTime}</p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Avg Hold Time</p>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-warning)] rounded-full flex items-center justify-center">
                <Icon name="activity" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-warning)]">{metrics.transferSuccessRate}%</p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Success Rate</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="border-b border-[var(--ds-color-border-default)]">
        <nav className="-mb-px flex space-x-[var(--ds-space-8)]" role="tablist">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'policies', label: 'Transfer Policies', count: policies.length },
            { id: 'settings', label: 'System Settings' },
            { id: 'analytics', label: 'Analytics' },
            { id: 'logs', label: 'Activity Logs' }
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-[var(--ds-space-3)] px-[var(--ds-space-1)] text-body-m font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[var(--ds-color-intent-primary)] text-[var(--ds-color-intent-primary)]'
                  : 'border-transparent text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
              }`}
            >
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <Badge variant="ghost" size="sm">{tab.count}</Badge>
                )}
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Transfer Policies Tab */}
      {activeTab === 'policies' && (
        <div className="space-y-[var(--ds-space-4)]">
          {policies.map((policy) => (
            <Card key={policy.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-10 h-10 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                    <Icon name="shield" size="md" />
                  </div>
                  <div>
                    <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                      {policy.name}
                    </h3>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {policy.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Badge variant={policy.enabled ? 'success' : 'warning'} size="sm">
                    {policy.enabled ? 'Active' : 'Inactive'}
                  </Badge>
                  <button
                    onClick={() => togglePolicy(policy.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      policy.enabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        policy.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                <div>
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    Scope
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {policy.scope === 'global' ? 'All Users' : 
                     policy.scope === 'department' ? `${policy.target} Department` : 
                     policy.target}
                  </p>
                </div>
                <div>
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    Users Affected
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {policy.usersCount} users
                  </p>
                </div>
                <div>
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    Max Hold Time
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {Math.floor(policy.rules.maxHoldTime / 60)}:{(policy.rules.maxHoldTime % 60).toString().padStart(2, '0')}
                  </p>
                </div>
              </div>

              {/* Policy Rules Summary */}
              <div className="mb-[var(--ds-space-4)]">
                <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Transfer Permissions
                </p>
                <div className="flex flex-wrap gap-[var(--ds-space-2)]">
                  <Badge variant={policy.rules.allowBlindTransfer ? 'success' : 'ghost'} size="sm">
                    {policy.rules.allowBlindTransfer ? '✓' : '✗'} Blind Transfer
                  </Badge>
                  <Badge variant={policy.rules.allowAttendedTransfer ? 'success' : 'ghost'} size="sm">
                    {policy.rules.allowAttendedTransfer ? '✓' : '✗'} Attended Transfer
                  </Badge>
                  <Badge variant={policy.rules.allowExternalTransfer ? 'success' : 'ghost'} size="sm">
                    {policy.rules.allowExternalTransfer ? '✓' : '✗'} External Transfer
                  </Badge>
                  <Badge variant={policy.rules.allowCallRecording ? 'success' : 'ghost'} size="sm">
                    {policy.rules.allowCallRecording ? '✓' : '✗'} Call Recording
                  </Badge>
                  {policy.rules.requireSupervisorApproval && (
                    <Badge variant="warning" size="sm">
                      Requires Approval
                    </Badge>
                  )}
                </div>
              </div>

              {policy.rules.restrictedNumbers.length > 0 && (
                <div className="mb-[var(--ds-space-4)]">
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Restricted Numbers
                  </p>
                  <div className="flex flex-wrap gap-[var(--ds-space-1)]">
                    {policy.rules.restrictedNumbers.map((number, index) => (
                      <Badge key={index} variant="error" size="sm">
                        {number}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end space-x-[var(--ds-space-2)]">
                <Button variant="ghost" size="sm">
                  <Icon name="eye" size="sm" className="mr-[var(--ds-space-1)]" />
                  View Details
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="edit" size="sm" className="mr-[var(--ds-space-1)]" />
                  Edit Policy
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="copy" size="sm" className="mr-[var(--ds-space-1)]" />
                  Duplicate
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* System Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Call Control Settings
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-6)]">
              {/* Capacity Settings */}
              <div className="space-y-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                  Capacity & Limits
                </h4>
                
                <div>
                  <label htmlFor="max-calls" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Max Concurrent Calls: {systemSettings.maxConcurrentCalls}
                  </label>
                  <input
                    id="max-calls"
                    type="range"
                    min="10"
                    max="200"
                    value={systemSettings.maxConcurrentCalls}
                    onChange={(e) => updateSystemSetting('maxConcurrentCalls', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-body-xs text-[var(--ds-color-text-muted)] mt-1">
                    <span>10</span>
                    <span>200</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="transfer-timeout" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Transfer Timeout: {systemSettings.transferTimeout}s
                  </label>
                  <input
                    id="transfer-timeout"
                    type="range"
                    min="10"
                    max="120"
                    value={systemSettings.transferTimeout}
                    onChange={(e) => updateSystemSetting('transferTimeout', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="call-park-timeout" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Call Park Timeout: {Math.floor(systemSettings.callParkTimeout / 60)}:{(systemSettings.callParkTimeout % 60).toString().padStart(2, '0')}
                  </label>
                  <input
                    id="call-park-timeout"
                    type="range"
                    min="60"
                    max="1800"
                    step="60"
                    value={systemSettings.callParkTimeout}
                    onChange={(e) => updateSystemSetting('callParkTimeout', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Feature Settings */}
              <div className="space-y-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                  Feature Controls
                </h4>

                {[
                  { key: 'enableCallWaiting' as keyof SystemSettings, label: 'Call Waiting', description: 'Allow incoming calls during active calls' },
                  { key: 'enableCallRecording' as keyof SystemSettings, label: 'Call Recording', description: 'Enable recording capabilities' },
                  { key: 'requireTransferConfirmation' as keyof SystemSettings, label: 'Transfer Confirmation', description: 'Require confirmation before transfers' },
                  { key: 'logAllTransfers' as keyof SystemSettings, label: 'Transfer Logging', description: 'Log all transfer activities' }
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                    <div>
                      <p className="text-body-m text-[var(--ds-color-text-primary)]">
                        {setting.label}
                      </p>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {setting.description}
                      </p>
                    </div>
                    <button
                      onClick={() => updateSystemSetting(setting.key, !systemSettings[setting.key])}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        systemSettings[setting.key] ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          systemSettings[setting.key] ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end mt-[var(--ds-space-6)]">
              <Button variant="primary" size="md">
                Save Settings
              </Button>
            </div>
          </Card>

          {/* Hold Music Settings */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Hold Music Configuration
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
              {['classical', 'jazz', 'ambient', 'corporate', 'silent'].map((option) => (
                <button
                  key={option}
                  onClick={() => updateSystemSetting('defaultHoldMusic', option)}
                  className={`p-[var(--ds-space-4)] border rounded-[var(--ds-radius-md)] text-left transition-colors ${
                    systemSettings.defaultHoldMusic === option
                      ? 'border-[var(--ds-color-intent-primary)] bg-blue-50'
                      : 'border-[var(--ds-color-border-default)] hover:bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      systemSettings.defaultHoldMusic === option
                        ? 'border-[var(--ds-color-intent-primary)] bg-[var(--ds-color-intent-primary)]'
                        : 'border-[var(--ds-color-border-default)]'
                    }`}>
                      {systemSettings.defaultHoldMusic === option && (
                        <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                      )}
                    </div>
                    <span className="text-body-m font-medium text-[var(--ds-color-text-primary)] capitalize">
                      {option}
                    </span>
                  </div>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {option === 'classical' && 'Traditional classical music'}
                    {option === 'jazz' && 'Smooth jazz instrumentals'}
                    {option === 'ambient' && 'Modern ambient soundscape'}
                    {option === 'corporate' && 'Professional corporate audio'}
                    {option === 'silent' && 'No hold music (silent)'}
                  </p>
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Activity Logs Tab */}
      {activeTab === 'logs' && (
        <Card>
          <div className="p-[var(--ds-space-6)] border-b border-[var(--ds-color-border-default)]">
            <div className="flex items-center justify-between">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                Call Control Activity Logs
              </h3>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <input
                  type="text"
                  placeholder="Search logs..."
                  className="px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
                <Button variant="ghost" size="sm">
                  <Icon name="filter" size="sm" />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--ds-color-bg-muted)]">
                <tr>
                  <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    Time
                  </th>
                  <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    User
                  </th>
                  <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    Action
                  </th>
                  <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    From
                  </th>
                  <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    To
                  </th>
                  <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    Status
                  </th>
                  <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    Duration
                  </th>
                </tr>
              </thead>
              <tbody>
                {callLogs.map((log) => (
                  <tr key={log.id} className="border-b border-[var(--ds-color-border-subtle)]">
                    <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">{log.time}</span>
                    </td>
                    <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">{log.user}</span>
                    </td>
                    <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                      <Badge 
                        variant={
                          log.action.includes('Transfer') ? 'info' :
                          log.action === 'Hold' ? 'warning' : 'secondary'
                        } 
                        size="sm"
                      >
                        {log.action}
                      </Badge>
                    </td>
                    <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">{log.from}</span>
                    </td>
                    <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">{log.to}</span>
                    </td>
                    <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                      <Badge 
                        variant={
                          log.status === 'Success' ? 'success' :
                          log.status === 'Failed' ? 'error' :
                          log.status === 'Active' ? 'warning' : 'info'
                        } 
                        size="sm"
                      >
                        {log.status}
                      </Badge>
                    </td>
                    <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">{log.duration}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-[var(--ds-space-6)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Transfer Success Rate
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-success)]">{metrics.transferSuccessRate}%</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">+2.3% this week</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Blind vs Attended
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">
                {Math.round((metrics.blindTransfers / (metrics.blindTransfers + metrics.attendedTransfers)) * 100)}%
              </p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Blind transfers</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Failed Transfers
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-error)]">{metrics.failedTransfers}</p>
              <p className="text-body-s text-[var(--ds-color-text-error)]">Needs attention</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Recording Rate
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-info)]">
                {Math.round((metrics.recordedCalls / metrics.totalCalls) * 100)}%
              </p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Calls recorded</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Transfer Volume by Hour
              </h3>
              <div className="h-64 bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                <p className="text-body-l text-[var(--ds-color-text-muted)]">
                  Chart: Hourly transfer volume trends
                </p>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Hold Time Distribution
              </h3>
              <div className="h-64 bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                <p className="text-body-l text-[var(--ds-color-text-muted)]">
                  Chart: Distribution of call hold durations
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}