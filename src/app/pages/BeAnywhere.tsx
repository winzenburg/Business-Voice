import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface Device {
  id: string
  name: string
  type: 'desk_phone' | 'mobile' | 'softphone' | 'browser' | 'tablet'
  location: string
  status: 'online' | 'offline' | 'busy' | 'ringing'
  isActive: boolean
  isPrimary: boolean
  lastSeen: string
  capabilities: {
    voice: boolean
    video: boolean
    messaging: boolean
    recording: boolean
  }
  extension?: string
  model?: string
  version?: string
}

interface CallSession {
  id: string
  caller: string
  number: string
  startTime: string
  duration: string
  activeDevices: string[]
  isPaused: boolean
  isOnHold: boolean
}

export const BeAnywhere: React.FC = () => {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null)
  const [showAddDevice, setShowAddDevice] = useState(false)
  const [ringOrder, setRingOrder] = useState<'simultaneous' | 'sequential'>('simultaneous')

  // Mock data
  const devices: Device[] = [
    {
      id: '1',
      name: 'Desk Phone',
      type: 'desk_phone',
      location: 'Office - Conference Room A',
      status: 'online',
      isActive: true,
      isPrimary: true,
      lastSeen: 'Now',
      extension: '1234',
      model: 'Cisco 8851',
      capabilities: {
        voice: true,
        video: false,
        messaging: false,
        recording: true
      }
    },
    {
      id: '2',
      name: 'iPhone - Work',
      type: 'mobile',
      location: 'Mobile Network',
      status: 'online',
      isActive: true,
      isPrimary: false,
      lastSeen: '2 min ago',
      capabilities: {
        voice: true,
        video: true,
        messaging: true,
        recording: false
      }
    },
    {
      id: '3',
      name: 'Laptop - Chrome',
      type: 'browser',
      location: 'Home Office',
      status: 'online',
      isActive: false,
      isPrimary: false,
      lastSeen: '5 min ago',
      capabilities: {
        voice: true,
        video: true,
        messaging: true,
        recording: true
      }
    },
    {
      id: '4',
      name: 'Business Voice App',
      type: 'softphone',
      location: 'MacBook Pro',
      status: 'offline',
      isActive: false,
      isPrimary: false,
      lastSeen: '1 hour ago',
      version: 'v2.1.4',
      capabilities: {
        voice: true,
        video: true,
        messaging: true,
        recording: true
      }
    }
  ]

  const activeSessions: CallSession[] = [
    {
      id: '1',
      caller: 'Sarah Johnson',
      number: '+1 (555) 456-7890',
      startTime: '14:32',
      duration: '08:45',
      activeDevices: ['1', '2'],
      isPaused: false,
      isOnHold: false
    }
  ]

  const getDeviceIcon = (type: Device['type']): string => {
    switch (type) {
      case 'desk_phone': return 'phone'
      case 'mobile': return 'smartphone'
      case 'softphone': return 'phone-call'
      case 'browser': return 'globe'
      case 'tablet': return 'smartphone'
      default: return 'phone'
    }
  }

  const getStatusColor = (status: Device['status']): string => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'offline': return 'bg-gray-400'
      case 'busy': return 'bg-red-500'
      case 'ringing': return 'bg-blue-500 animate-pulse'
      default: return 'bg-gray-400'
    }
  }

  const handleDeviceAction = (deviceId: string, action: 'activate' | 'deactivate' | 'primary' | 'remove') => {
    console.log(`${action} device:`, deviceId)
  }

  const handleTransferCall = (sessionId: string, toDeviceId: string) => {
    console.log(`Transferring call ${sessionId} to device ${toDeviceId}`)
  }

  const handlePauseResume = (sessionId: string) => {
    console.log(`Toggling pause for session ${sessionId}`)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Be Anywhere
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Stay connected across all your devices
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          {/* Ring Order Toggle */}
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <span className="text-body-s text-[var(--ds-color-text-muted)]">Ring Order:</span>
            <select 
              value={ringOrder}
              onChange={(e) => setRingOrder(e.target.value as any)}
              className="bg-[var(--ds-color-bg-surface)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] px-3 py-1 text-body-s"
            >
              <option value="simultaneous">All at Once</option>
              <option value="sequential">One by One</option>
            </select>
          </div>
          
          <Button variant="secondary" size="md">
            <Icon name="settings" size="sm" />
            Settings
          </Button>
          
          <Button 
            variant="primary" 
            size="md"
            onClick={() => setShowAddDevice(true)}
          >
            <Icon name="plus" size="sm" />
            Add Device
          </Button>
        </div>
      </div>

      {/* Active Call Sessions */}
      {activeSessions.length > 0 && (
        <div className="space-y-[var(--ds-space-4)]">
          <h2 className="text-title-m text-[var(--ds-color-text-primary)]">
            Active Calls
          </h2>
          {activeSessions.map((session) => (
            <Card key={session.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <div>
                  <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    {session.caller}
                  </h3>
                  <div className="flex items-center space-x-[var(--ds-space-2)] text-body-s text-[var(--ds-color-text-muted)]">
                    <span>{session.number}</span>
                    <span>•</span>
                    <span>{session.duration}</span>
                    <span>•</span>
                    <span>{session.activeDevices.length} devices</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  {session.isOnHold ? (
                    <Badge variant="warning" size="sm">On Hold</Badge>
                  ) : session.isPaused ? (
                    <Badge variant="info" size="sm">Paused</Badge>
                  ) : (
                    <Badge variant="success" size="sm">Active</Badge>
                  )}
                </div>
              </div>

              {/* Active Devices for this call */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                {devices
                  .filter(device => session.activeDevices.includes(device.id))
                  .map(device => (
                    <div 
                      key={device.id}
                      className="flex items-center space-x-[var(--ds-space-3)] p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]"
                    >
                      <div className="relative">
                        <div className="w-10 h-10 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center text-white">
                          <Icon name={getDeviceIcon(device.type)} size="lg" />
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(device.status)} rounded-full border-2 border-white`} />
                      </div>
                      <div className="flex-1">
                        <div className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                          {device.name}
                        </div>
                        <div className="text-body-xs text-[var(--ds-color-text-muted)]">
                          {device.location}
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleTransferCall(session.id, device.id)}
                      >
                        Transfer
                      </Button>
                    </div>
                  ))}
              </div>

              {/* Call Actions */}
              <div className="flex items-center space-x-[var(--ds-space-3)]">
                <Button
                  variant={session.isPaused ? 'primary' : 'secondary'}
                  size="md"
                  onClick={() => handlePauseResume(session.id)}
                >
                  <Icon name={session.isPaused ? 'play' : 'pause'} size="sm" />
                  {session.isPaused ? 'Resume' : 'Pause'}
                </Button>
                
                <Button variant="secondary" size="md">
                  <Icon name="users" size="sm" />
                  Add Device
                </Button>
                
                <Button variant="destructive" size="md">
                  <Icon name="phone-off" size="sm" />
                  End Call
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Device Management */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--ds-space-6)]">
        {/* Device List */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
            <h2 className="text-title-m text-[var(--ds-color-text-primary)]">
              My Devices
            </h2>
            <div className="flex items-center space-x-[var(--ds-space-2)]">
              <span className="text-body-s text-[var(--ds-color-text-muted)]">
                {devices.filter(d => d.isActive).length} of {devices.length} active
              </span>
            </div>
          </div>

          <div className="space-y-[var(--ds-space-4)]">
            {devices.map((device) => (
              <Card 
                key={device.id}
                className={`p-[var(--ds-space-6)] cursor-pointer transition-all hover:shadow-sm ${
                  selectedDevice === device.id ? 'ring-2 ring-[var(--ds-color-intent-primary)]' : ''
                }`}
                onClick={() => setSelectedDevice(device.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-[var(--ds-space-4)]">
                    {/* Device Icon */}
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        device.isActive ? 'bg-[var(--ds-color-intent-primary)] text-white' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <Icon name={getDeviceIcon(device.type)} size="lg" />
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
                          {device.name}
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
                      
                      <div className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
                        {device.location}
                        {device.extension && ` • Ext. ${device.extension}`}
                        {device.model && ` • ${device.model}`}
                        {device.version && ` • ${device.version}`}
                      </div>

                      {/* Capabilities */}
                      <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
                        <span className="text-body-xs text-[var(--ds-color-text-muted)]">Capabilities:</span>
                        {device.capabilities.voice && (
                          <Badge variant="default" size="sm">Voice</Badge>
                        )}
                        {device.capabilities.video && (
                          <Badge variant="default" size="sm">Video</Badge>
                        )}
                        {device.capabilities.messaging && (
                          <Badge variant="default" size="sm">Messaging</Badge>
                        )}
                        {device.capabilities.recording && (
                          <Badge variant="default" size="sm">Recording</Badge>
                        )}
                      </div>

                      <div className="text-body-xs text-[var(--ds-color-text-muted)]">
                        Last seen: {device.lastSeen}
                      </div>
                    </div>
                  </div>

                  {/* Device Actions */}
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    {!device.isPrimary && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeviceAction(device.id, 'primary')
                        }}
                      >
                        Make Primary
                      </Button>
                    )}
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeviceAction(device.id, device.isActive ? 'deactivate' : 'activate')
                      }}
                    >
                      {device.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeviceAction(device.id, 'remove')
                      }}
                    >
                      <Icon name="trash" size="sm" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Device Details Sidebar */}
        <div>
          {selectedDevice ? (
            <Card className="p-[var(--ds-space-6)] sticky top-[var(--ds-space-6)]">
              {(() => {
                const device = devices.find(d => d.id === selectedDevice)!
                return (
                  <>
                    <div className="text-center mb-[var(--ds-space-6)]">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-3)] ${
                        device.isActive ? 'bg-[var(--ds-color-intent-primary)] text-white' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <Icon name={getDeviceIcon(device.type)} size="xl" />
                      </div>
                      <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                        {device.name}
                      </h3>
                      <div className="flex items-center justify-center space-x-[var(--ds-space-2)]">
                        <div className={`w-3 h-3 ${getStatusColor(device.status)} rounded-full`} />
                        <span className="text-body-s capitalize">{device.status}</span>
                      </div>
                    </div>

                    <div className="space-y-[var(--ds-space-4)] mb-[var(--ds-space-6)]">
                      <div>
                        <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Location</label>
                        <p className="text-body-m text-[var(--ds-color-text-muted)]">{device.location}</p>
                      </div>
                      {device.extension && (
                        <div>
                          <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Extension</label>
                          <p className="text-body-m text-[var(--ds-color-text-muted)]">{device.extension}</p>
                        </div>
                      )}
                      {device.model && (
                        <div>
                          <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Model</label>
                          <p className="text-body-m text-[var(--ds-color-text-muted)]">{device.model}</p>
                        </div>
                      )}
                      {device.version && (
                        <div>
                          <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Version</label>
                          <p className="text-body-m text-[var(--ds-color-text-muted)]">{device.version}</p>
                        </div>
                      )}
                      <div>
                        <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Last Seen</label>
                        <p className="text-body-m text-[var(--ds-color-text-muted)]">{device.lastSeen}</p>
                      </div>
                    </div>

                    <div className="space-y-[var(--ds-space-3)]">
                      {!device.isPrimary && (
                        <Button 
                          variant="primary" 
                          size="md" 
                          className="w-full"
                          onClick={() => handleDeviceAction(device.id, 'primary')}
                        >
                          <Icon name="star" size="sm" />
                          Make Primary
                        </Button>
                      )}
                      <Button 
                        variant={device.isActive ? 'secondary' : 'primary'}
                        size="md" 
                        className="w-full"
                        onClick={() => handleDeviceAction(device.id, device.isActive ? 'deactivate' : 'activate')}
                      >
                        <Icon name={device.isActive ? 'phone-off' : 'phone'} size="sm" />
                        {device.isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="md" 
                        className="w-full"
                        onClick={() => handleDeviceAction(device.id, 'remove')}
                      >
                        <Icon name="trash" size="sm" />
                        Remove Device
                      </Button>
                    </div>
                  </>
                )
              })()}
            </Card>
          ) : (
            <Card className="p-[var(--ds-space-8)] text-center">
              <Icon name="smartphone" size="xl" colorToken="ds-color-text-muted" className="mx-auto mb-[var(--ds-space-4)]" />
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Select a Device
              </h3>
              <p className="text-body-m text-[var(--ds-color-text-muted)]">
                Choose a device to view details and settings
              </p>
            </Card>
          )}
        </div>
      </div>

      {/* Quick Setup */}
      <Card className="p-[var(--ds-space-6)]">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Quick Setup
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
          <Button variant="secondary" size="md" className="justify-start">
            <Icon name="smartphone" size="sm" />
            Download Mobile App
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            <Icon name="globe" size="sm" />
            Browser Extension
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            <Icon name="settings" size="sm" />
            Advanced Settings
          </Button>
        </div>
      </Card>
    </div>
  )
}