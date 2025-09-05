import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface DevicePolicy {
  id: string
  name: string
  description: string
  scope: 'global' | 'department' | 'user_group'
  target: string
  settings: {
    maxDevicesPerUser: number
    allowPersonalDevices: boolean
    allowMobileApps: boolean
    allowBrowserApps: boolean
    requireDeviceRegistration: boolean
    enableLocationTracking: boolean
    allowSimultaneousRinging: boolean
    enableCallHandoff: boolean
    maxSimultaneousCalls: number
  }
  security: {
    requireDeviceAuth: boolean
    enableEncryption: boolean
    sessionTimeout: number
    requireVPN: boolean
    allowedNetworks: string[]
    blockedRegions: string[]
  }
  isActive: boolean
  createdAt: string
  lastModified: string
}

interface UserDevice {
  id: string
  userId: string
  userName: string
  deviceName: string
  deviceType: 'desk_phone' | 'mobile' | 'softphone' | 'browser' | 'tablet'
  status: 'online' | 'offline' | 'busy' | 'ringing'
  location: string
  ipAddress: string
  lastSeen: string
  isActive: boolean
  isPrimary: boolean
  registrationDate: string
  department: string
}

interface BeAnywhereAnalytics {
  totalDevices: number
  activeDevices: number
  deviceTypes: {
    desk_phone: number
    mobile: number
    softphone: number
    browser: number
    tablet: number
  }
  callHandoffs: number
  multiDeviceCalls: number
  averageDevicesPerUser: number
}

export const BeAnywhereManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'policies' | 'devices' | 'analytics' | 'settings'>('devices')
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [showPolicyModal, setShowPolicyModal] = useState(false)
  const [deviceFilter, setDeviceFilter] = useState<'all' | 'online' | 'offline' | 'pending'>('all')

  // Mock data
  const policies: DevicePolicy[] = [
    {
      id: '1',
      name: 'Executive Device Policy',
      description: 'Unlimited devices with full mobility features',
      scope: 'user_group',
      target: 'Executives',
      settings: {
        maxDevicesPerUser: -1, // unlimited
        allowPersonalDevices: true,
        allowMobileApps: true,
        allowBrowserApps: true,
        requireDeviceRegistration: false,
        enableLocationTracking: true,
        allowSimultaneousRinging: true,
        enableCallHandoff: true,
        maxSimultaneousCalls: 5
      },
      security: {
        requireDeviceAuth: true,
        enableEncryption: true,
        sessionTimeout: 480,
        requireVPN: false,
        allowedNetworks: ['*'],
        blockedRegions: []
      },
      isActive: true,
      createdAt: '2024-01-15',
      lastModified: '2024-02-10'
    },
    {
      id: '2',
      name: 'Standard User Policy',
      description: 'Limited devices with basic mobility',
      scope: 'global',
      target: 'All Users',
      settings: {
        maxDevicesPerUser: 3,
        allowPersonalDevices: false,
        allowMobileApps: true,
        allowBrowserApps: true,
        requireDeviceRegistration: true,
        enableLocationTracking: false,
        allowSimultaneousRinging: true,
        enableCallHandoff: false,
        maxSimultaneousCalls: 2
      },
      security: {
        requireDeviceAuth: true,
        enableEncryption: true,
        sessionTimeout: 240,
        requireVPN: true,
        allowedNetworks: ['10.0.0.0/8', '192.168.0.0/16'],
        blockedRegions: ['CN', 'RU']
      },
      isActive: true,
      createdAt: '2024-01-10',
      lastModified: '2024-01-25'
    }
  ]

  const userDevices: UserDevice[] = [
    {
      id: '1',
      userId: 'u001',
      userName: 'John Smith',
      deviceName: 'Desk Phone - Conference A',
      deviceType: 'desk_phone',
      status: 'online',
      location: 'San Francisco, CA',
      ipAddress: '192.168.1.101',
      lastSeen: 'Now',
      isActive: true,
      isPrimary: true,
      registrationDate: '2024-01-15',
      department: 'Engineering'
    },
    {
      id: '2',
      userId: 'u001',
      userName: 'John Smith',
      deviceName: 'iPhone 15 Pro',
      deviceType: 'mobile',
      status: 'online',
      location: 'San Francisco, CA',
      ipAddress: '174.129.45.67',
      lastSeen: '2 min ago',
      isActive: true,
      isPrimary: false,
      registrationDate: '2024-01-16',
      department: 'Engineering'
    },
    {
      id: '3',
      userId: 'u002',
      userName: 'Sarah Johnson',
      deviceName: 'Chrome Browser',
      deviceType: 'browser',
      status: 'busy',
      location: 'Austin, TX',
      ipAddress: '192.168.2.205',
      lastSeen: '5 min ago',
      isActive: true,
      isPrimary: true,
      registrationDate: '2024-02-01',
      department: 'Marketing'
    },
    {
      id: '4',
      userId: 'u003',
      userName: 'Mike Chen',
      deviceName: 'Business Voice App',
      deviceType: 'softphone',
      status: 'offline',
      location: 'New York, NY',
      ipAddress: '10.0.1.156',
      lastSeen: '1 hour ago',
      isActive: false,
      isPrimary: false,
      registrationDate: '2024-01-28',
      department: 'Sales'
    }
  ]

  const analytics: BeAnywhereAnalytics = {
    totalDevices: 1247,
    activeDevices: 892,
    deviceTypes: {
      desk_phone: 445,
      mobile: 512,
      softphone: 178,
      browser: 98,
      tablet: 14
    },
    callHandoffs: 234,
    multiDeviceCalls: 567,
    averageDevicesPerUser: 2.3
  }

  const getDeviceIcon = (type: UserDevice['deviceType']): string => {
    switch (type) {
      case 'desk_phone': return 'phone'
      case 'mobile': return 'smartphone'
      case 'softphone': return 'phone-call'
      case 'browser': return 'globe'
      case 'tablet': return 'smartphone'
      default: return 'phone'
    }
  }

  const getStatusColor = (status: UserDevice['status']): string => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'offline': return 'bg-gray-400'
      case 'busy': return 'bg-red-500'
      case 'ringing': return 'bg-blue-500'
      default: return 'bg-gray-400'
    }
  }

  const filteredDevices = userDevices.filter(device => {
    if (deviceFilter === 'all') return true
    if (deviceFilter === 'online') return device.status === 'online'
    if (deviceFilter === 'offline') return device.status === 'offline'
    if (deviceFilter === 'pending') return !device.isActive
    return true
  })

  const handleDeviceAction = (deviceId: string, action: 'activate' | 'deactivate' | 'remove' | 'force_logout') => {
    console.log(`${action} device:`, deviceId)
  }

  const handleBulkAction = (action: string, deviceIds: string[]) => {
    console.log(`Bulk ${action} for devices:`, deviceIds)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Be Anywhere Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage multi-device policies and monitor device usage
          </p>
        </div>
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md">
            <Icon name="download" size="sm" />
            Export Report
          </Button>
          <Button variant="primary" size="md" onClick={() => setShowPolicyModal(true)}>
            <Icon name="plus" size="sm" />
            Create Policy
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-[var(--ds-color-border-subtle)]">
        <div className="flex space-x-[var(--ds-space-8)]">
          {[
            { id: 'devices', label: 'Device Management', icon: 'smartphone' },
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

      {/* Device Management Tab */}
      {activeTab === 'devices' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Filters */}
          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-[var(--ds-space-4)]">
                <select 
                  value={deviceFilter}
                  onChange={(e) => setDeviceFilter(e.target.value as any)}
                  className="bg-[var(--ds-color-bg-surface)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] px-3 py-2 text-body-s"
                >
                  <option value="all">All Devices</option>
                  <option value="online">Online Only</option>
                  <option value="offline">Offline Only</option>
                  <option value="pending">Pending Approval</option>
                </select>
                
                <div className="relative">
                  <Icon name="search" size="sm" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--ds-color-text-muted)]" />
                  <input
                    type="text"
                    placeholder="Search devices..."
                    className="pl-10 pr-4 py-2 bg-[var(--ds-color-bg-surface)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-s"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <span className="text-body-s text-[var(--ds-color-text-muted)]">
                  {filteredDevices.length} devices
                </span>
                <Button variant="ghost" size="sm">
                  <Icon name="refresh" size="sm" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Device List */}
          <div className="space-y-[var(--ds-space-4)]">
            {filteredDevices.map((device) => (
              <Card key={device.id} className="p-[var(--ds-space-6)]">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-[var(--ds-space-4)]">
                    {/* Device Icon */}
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        device.isActive ? 'bg-[var(--ds-color-intent-primary)] text-white' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <Icon name={getDeviceIcon(device.deviceType)} size="lg" />
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(device.status)} rounded-full border-2 border-white`} />
                      {device.isPrimary && (
                        <div className="absolute -top-1 -left-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                          <Icon name="star" size="xs" className="text-white" />
                        </div>
                      )}
                    </div>

                    {/* Device Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                        <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                          {device.deviceName}
                        </h3>
                        {device.isPrimary && (
                          <Badge variant="info" size="sm">Primary</Badge>
                        )}
                        <Badge 
                          variant={device.isActive ? 'success' : 'default'} 
                          size="sm"
                        >
                          {device.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        <Badge variant="default" size="sm">
                          {device.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] mb-[var(--ds-space-2)]">
                        <div>
                          <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">User</span>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">{device.userName}</p>
                        </div>
                        <div>
                          <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Department</span>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">{device.department}</p>
                        </div>
                        <div>
                          <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Location</span>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">{device.location}</p>
                        </div>
                        <div>
                          <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">IP Address</span>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">{device.ipAddress}</p>
                        </div>
                      </div>

                      <div className="text-body-xs text-[var(--ds-color-text-muted)]">
                        Last seen: {device.lastSeen} • Registered: {device.registrationDate}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    {device.status === 'online' && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDeviceAction(device.id, 'force_logout')}
                      >
                        Force Logout
                      </Button>
                    )}
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDeviceAction(device.id, device.isActive ? 'deactivate' : 'activate')}
                    >
                      {device.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDeviceAction(device.id, 'remove')}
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

                  {/* Policy Settings Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Max Devices</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.maxDevicesPerUser === -1 ? 'Unlimited' : policy.settings.maxDevicesPerUser}
                      </p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Personal Devices</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.allowPersonalDevices ? 'Allowed' : 'Blocked'}
                      </p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Simultaneous Calls</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.settings.maxSimultaneousCalls}
                      </p>
                    </div>
                    <div>
                      <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Session Timeout</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {policy.security.sessionTimeout} min
                      </p>
                    </div>
                  </div>

                  {/* Security Features */}
                  <div className="mb-[var(--ds-space-4)]">
                    <span className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)] block">
                      Security Features
                    </span>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      {policy.security.requireDeviceAuth && (
                        <Badge variant="success" size="sm">Device Auth</Badge>
                      )}
                      {policy.security.enableEncryption && (
                        <Badge variant="success" size="sm">Encryption</Badge>
                      )}
                      {policy.security.requireVPN && (
                        <Badge variant="warning" size="sm">VPN Required</Badge>
                      )}
                      {policy.settings.enableLocationTracking && (
                        <Badge variant="info" size="sm">Location Tracking</Badge>
                      )}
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="smartphone" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.totalDevices.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Devices</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="activity" size="xl" colorToken="ds-color-intent-success" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.activeDevices.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Active Devices</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="phone-forwarded" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.callHandoffs.toLocaleString()}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Call Handoffs</div>
            </Card>

            <Card className="p-[var(--ds-space-6)] text-center">
              <Icon name="users" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
              <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                {analytics.averageDevicesPerUser}
              </div>
              <div className="text-body-s text-[var(--ds-color-text-muted)]">Avg Devices/User</div>
            </Card>
          </div>

          {/* Device Types Distribution */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Device Types
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-[var(--ds-space-4)]">
              {Object.entries(analytics.deviceTypes).map(([type, count]) => (
                <div key={type} className="text-center p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                  <Icon name={getDeviceIcon(type as any)} size="lg" className="mx-auto mb-[var(--ds-space-2)]" />
                  <div className="text-title-m font-bold">{count}</div>
                  <div className="text-body-s text-[var(--ds-color-text-muted)] capitalize">
                    {type.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Usage Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Multi-Device Usage
              </h3>
              <div className="space-y-[var(--ds-space-4)]">
                <div className="flex items-center justify-between">
                  <span className="text-body-m">Multi-device calls</span>
                  <span className="text-body-l font-bold">{analytics.multiDeviceCalls}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-m">Call handoffs</span>
                  <span className="text-body-l font-bold">{analytics.callHandoffs}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-m">Device utilization</span>
                  <span className="text-body-l font-bold">
                    {Math.round((analytics.activeDevices / analytics.totalDevices) * 100)}%
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Top Locations
              </h3>
              <div className="space-y-[var(--ds-space-3)]">
                {[
                  { location: 'San Francisco, CA', devices: 445 },
                  { location: 'Austin, TX', devices: 334 },
                  { location: 'New York, NY', devices: 287 },
                  { location: 'Denver, CO', devices: 181 }
                ].map((item, index) => (
                  <div key={item.location} className="flex items-center justify-between">
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <span className="text-body-s font-bold text-[var(--ds-color-text-muted)] w-4">
                        {index + 1}
                      </span>
                      <span className="text-body-m">{item.location}</span>
                    </div>
                    <span className="text-body-l font-bold">{item.devices}</span>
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
              Global Be Anywhere Settings
            </h3>
            <div className="space-y-[var(--ds-space-6)]">
              {/* Device Management */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Device Management
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Default Device Limit per User
                    </label>
                    <input 
                      type="number" 
                      defaultValue="3"
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-approve known devices</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically approve devices from trusted networks</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Call Handoff */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Call Handoff
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable seamless handoff</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Allow calls to be transferred between devices without interruption</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Handoff timeout (seconds)
                    </label>
                    <input 
                      type="number" 
                      defaultValue="30"
                      className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]"
                    />
                  </div>
                </div>
              </div>

              {/* Security */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Security
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Require device verification</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Send verification code to new devices</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable location tracking</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Track device locations for security and analytics</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-bg-muted)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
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