import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface Device {
  id: string
  name: string
  type: 'desk_phone' | 'softphone' | 'mobile' | 'ata'
  model: string
  status: 'online' | 'offline' | 'registered'
  lastSeen: string
  isPrimary: boolean
}

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'devices' | 'notifications' | 'preferences'>('profile')
  
  // Profile state
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    extension: '1234',
    directNumber: '+1 (555) 123-4567',
    department: 'Engineering',
    location: 'San Francisco Office'
  })

  // Device state
  const [devices] = useState<Device[]>([
    {
      id: '1',
      name: 'Desk Phone',
      type: 'desk_phone',
      model: 'Cisco 8841',
      status: 'online',
      lastSeen: 'Now',
      isPrimary: true
    },
    {
      id: '2',
      name: 'Desktop Softphone',
      type: 'softphone',
      model: 'Business Voice Desktop v2.1',
      status: 'online',
      lastSeen: '2 minutes ago',
      isPrimary: false
    },
    {
      id: '3',
      name: 'Mobile App',
      type: 'mobile',
      model: 'iPhone 14 Pro',
      status: 'offline',
      lastSeen: '1 hour ago',
      isPrimary: false
    },
    {
      id: '4',
      name: 'Home Office ATA',
      type: 'ata',
      model: 'Grandstream HT802',
      status: 'registered',
      lastSeen: '5 minutes ago',
      isPrimary: false
    }
  ])

  // Notification preferences
  const [notifications, setNotifications] = useState({
    emailVoicemail: true,
    emailMissedCalls: false,
    smsVoicemail: false,
    smsMissedCalls: true,
    pushNotifications: true,
    desktopNotifications: true
  })

  // User preferences
  const [preferences, setPreferences] = useState({
    theme: 'light',
    language: 'en',
    timeFormat: '12h',
    callDisplayName: 'John Doe',
    ringtone: 'default',
    autoAnswer: false,
    callWaiting: true,
    callerIdBlocking: false
  })

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'desk_phone': return 'phone'
      case 'softphone': return 'cpu'
      case 'mobile': return 'smartphone'
      case 'ata': return 'phone'
      default: return 'phone'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'success'
      case 'offline': return 'error'
      case 'registered': return 'warning'
      default: return 'info'
    }
  }

  const updateNotification = (key: keyof typeof notifications, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }))
  }

  const updatePreference = (key: keyof typeof preferences, value: any) => {
    setPreferences(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div>
        <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          My Settings
        </h1>
        <p className="text-body-l text-[var(--ds-color-text-muted)]">
          Manage your profile, devices, and preferences
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-[var(--ds-space-1)] bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-md)]">
        {(['profile', 'devices', 'notifications', 'preferences'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] text-body-m font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-[var(--ds-color-intent-primary)] shadow-sm'
                : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
            }`}
          >
            {tab === 'profile' && 'Profile'}
            {tab === 'devices' && 'My Devices'}
            {tab === 'notifications' && 'Notifications'}
            {tab === 'preferences' && 'Preferences'}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
              <div>
                <label htmlFor="first-name" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  First Name
                </label>
                <input
                  id="first-name"
                  type="text"
                  value={profile.firstName}
                  onChange={(e) => setProfile(prev => ({ ...prev, firstName: e.target.value }))}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
              <div>
                <label htmlFor="last-name" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Last Name
                </label>
                <input
                  id="last-name"
                  type="text"
                  value={profile.lastName}
                  onChange={(e) => setProfile(prev => ({ ...prev, lastName: e.target.value }))}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
              <div>
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Department
                </label>
                <input
                  type="text"
                  value={profile.department}
                  onChange={(e) => setProfile(prev => ({ ...prev, department: e.target.value }))}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
              <div>
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Location
                </label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Assigned Phone Numbers
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="flex items-center justify-between p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <Icon name="phone" size="sm" />
                  <div>
                    <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                      Extension: {profile.extension}
                    </p>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      Internal calls
                    </p>
                  </div>
                </div>
                <Badge variant="info" size="sm">Primary</Badge>
              </div>
              <div className="flex items-center justify-between p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <Icon name="phone" size="sm" />
                  <div>
                    <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                      Direct: {profile.directNumber}
                    </p>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      External calls and caller ID
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Assigned Devices
            </h3>
            <div className="space-y-[var(--ds-space-3)]">
              {devices.filter(device => device.status === 'online' || device.status === 'registered').map((device) => (
                <div key={device.id} className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <Icon name={getDeviceIcon(device.type)} size="sm" />
                    <div>
                      <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                        {device.name}
                      </p>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                        {device.model}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Badge variant={getStatusColor(device.status) as any} size="sm">
                      {device.status}
                    </Badge>
                    {device.isPrimary && (
                      <Badge variant="info" size="sm">Primary</Badge>
                    )}
                  </div>
                </div>
              ))}
              {devices.filter(device => device.status !== 'online' && device.status !== 'registered').length > 0 && (
                <div className="mt-[var(--ds-space-3)] pt-[var(--ds-space-3)] border-t border-[var(--ds-color-border-subtle)]">
                  <p className="text-body-xs text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
                    Offline Devices ({devices.filter(device => device.status !== 'online' && device.status !== 'registered').length})
                  </p>
                  {devices.filter(device => device.status !== 'online' && device.status !== 'registered').map((device) => (
                    <div key={device.id} className="flex items-center justify-between p-[var(--ds-space-2)] opacity-60">
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <Icon name={getDeviceIcon(device.type)} size="xs" />
                        <div>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            {device.name}
                          </p>
                        </div>
                      </div>
                      <Badge variant={getStatusColor(device.status) as any} size="sm">
                        {device.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="mt-[var(--ds-space-4)] text-center">
              <p className="text-body-xs text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
                Total: {devices.length} devices • Active: {devices.filter(d => d.status === 'online' || d.status === 'registered').length}
              </p>
              <Button variant="ghost" size="sm">
                <Icon name="external-link" size="xs" />
                Manage All Devices
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Devices Tab */}
      {activeTab === 'devices' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              My Registered Devices
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              {devices.map((device) => (
                <div key={device.id} className="flex items-center justify-between p-[var(--ds-space-4)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                  <div className="flex items-center space-x-[var(--ds-space-4)]">
                    <div className="w-12 h-12 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                      <Icon name={getDeviceIcon(device.type)} size="lg" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                        <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                          {device.name}
                        </h4>
                        {device.isPrimary && (
                          <Badge variant="info" size="sm">Primary</Badge>
                        )}
                        <Badge variant={getStatusColor(device.status) as any} size="sm">
                          {device.status}
                        </Badge>
                      </div>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {device.model} • Last seen: {device.lastSeen}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button variant="ghost" size="sm">
                      Configure
                    </Button>
                    {!device.isPrimary && (
                      <Button variant="ghost" size="sm">
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="secondary" size="md" className="w-full mt-[var(--ds-space-4)]">
              Add New Device
            </Button>
          </Card>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Device Setup Help
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
              <Button variant="secondary" size="md" className="justify-start">
                <Icon name="smartphone" size="md" className="mr-[var(--ds-space-2)]" />
                Mobile App Setup
              </Button>
              <Button variant="secondary" size="md" className="justify-start">
                <Icon name="cpu" size="md" className="mr-[var(--ds-space-2)]" />
                Desktop App Setup  
              </Button>
              <Button variant="secondary" size="md" className="justify-start">
                <Icon name="phone" size="md" className="mr-[var(--ds-space-2)]" />
                IP Phone Configuration
              </Button>
              <Button variant="secondary" size="md" className="justify-start">
                <Icon name="settings" size="md" className="mr-[var(--ds-space-2)]" />
                Troubleshooting Guide
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Email Notifications
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Voicemail notifications
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Get email when you receive a voicemail
                  </p>
                </div>
                <button
                  onClick={() => updateNotification('emailVoicemail', !notifications.emailVoicemail)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.emailVoicemail ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.emailVoicemail ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Missed call notifications
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Get email when you miss a call
                  </p>
                </div>
                <button
                  onClick={() => updateNotification('emailMissedCalls', !notifications.emailMissedCalls)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.emailMissedCalls ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.emailMissedCalls ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              SMS Notifications
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Voicemail SMS
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Get text message for new voicemails
                  </p>
                </div>
                <button
                  onClick={() => updateNotification('smsVoicemail', !notifications.smsVoicemail)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.smsVoicemail ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.smsVoicemail ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Missed call SMS
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Get text message for missed calls
                  </p>
                </div>
                <button
                  onClick={() => updateNotification('smsMissedCalls', !notifications.smsMissedCalls)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.smsMissedCalls ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.smsMissedCalls ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              App Notifications
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Push notifications
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Mobile app push notifications
                  </p>
                </div>
                <button
                  onClick={() => updateNotification('pushNotifications', !notifications.pushNotifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.pushNotifications ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.pushNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Desktop notifications
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Browser/desktop app notifications
                  </p>
                </div>
                <button
                  onClick={() => updateNotification('desktopNotifications', !notifications.desktopNotifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.desktopNotifications ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.desktopNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === 'preferences' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Display Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
              <div>
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Theme
                </label>
                <select
                  value={preferences.theme}
                  onChange={(e) => updatePreference('theme', e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div>
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Language
                </label>
                <select
                  value={preferences.language}
                  onChange={(e) => updatePreference('language', e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                </select>
              </div>

              <div>
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Time Format
                </label>
                <select
                  value={preferences.timeFormat}
                  onChange={(e) => updatePreference('timeFormat', e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="12h">12 Hour</option>
                  <option value="24h">24 Hour</option>
                </select>
              </div>

              <div>
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Caller ID Display Name
                </label>
                <input
                  type="text"
                  value={preferences.callDisplayName}
                  onChange={(e) => updatePreference('callDisplayName', e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Call Settings
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div>
                <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Ringtone
                </label>
                <select
                  value={preferences.ringtone}
                  onChange={(e) => updatePreference('ringtone', e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="default">Default</option>
                  <option value="classic">Classic</option>
                  <option value="modern">Modern</option>
                  <option value="subtle">Subtle</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Auto-answer
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Automatically answer incoming calls
                  </p>
                </div>
                <button
                  onClick={() => updatePreference('autoAnswer', !preferences.autoAnswer)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    preferences.autoAnswer ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      preferences.autoAnswer ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Call waiting
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Allow incoming calls during active calls
                  </p>
                </div>
                <button
                  onClick={() => updatePreference('callWaiting', !preferences.callWaiting)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    preferences.callWaiting ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      preferences.callWaiting ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Block caller ID
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Hide your number when making calls
                  </p>
                </div>
                <button
                  onClick={() => updatePreference('callerIdBlocking', !preferences.callerIdBlocking)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    preferences.callerIdBlocking ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      preferences.callerIdBlocking ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Save Button */}
      <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="flex items-center justify-between">
          <p className="text-body-m text-[var(--ds-color-text-primary)]">
            Settings are saved automatically
          </p>
          <div className="flex space-x-[var(--ds-space-2)]">
            <Button variant="ghost" size="sm">
              Reset All Settings
            </Button>
            <Button variant="secondary" size="sm">
              Export Settings
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}