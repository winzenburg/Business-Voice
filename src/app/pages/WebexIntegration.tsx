import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface WebexAccount {
  id: string
  email: string
  displayName: string
  orgId: string
  orgName: string
  isConnected: boolean
  lastSync: string
  permissions: string[]
  licenseType: 'basic' | 'premium' | 'enterprise'
}

interface WebexMeeting {
  id: string
  title: string
  startTime: string
  duration: string
  hostId: string
  hostName: string
  meetingNumber: string
  password?: string
  joinUrl: string
  status: 'scheduled' | 'active' | 'ended'
  participants?: number
  maxParticipants: number
  hasRecording: boolean
}

interface WebexContact {
  id: string
  displayName: string
  email: string
  sipAddress?: string
  phoneNumber?: string
  status: 'available' | 'busy' | 'away' | 'offline'
  avatar?: string
  orgId: string
}

interface WebexIntegrationSettings {
  autoJoinMeetings: boolean
  enablePresenceSync: boolean
  syncContacts: boolean
  enableClickToCall: boolean
  useWebexForCalls: boolean
  enableRecording: boolean
  enableScreenShare: boolean
  enableBreakoutRooms: boolean
}

export const WebexIntegration: React.FC = () => {
  const [activeView, setActiveView] = useState<'overview' | 'meetings' | 'contacts' | 'settings'>('overview')
  const [webexAccount, setWebexAccount] = useState<WebexAccount | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)

  // Mock data
  const mockAccount: WebexAccount = {
    id: 'webex_user_123',
    email: 'john.doe@company.com',
    displayName: 'John Doe',
    orgId: 'org_456',
    orgName: 'Acme Corporation',
    isConnected: true,
    lastSync: '2 minutes ago',
    permissions: ['meetings:read', 'meetings:write', 'contacts:read', 'telephony:read'],
    licenseType: 'enterprise'
  }

  const webexMeetings: WebexMeeting[] = [
    {
      id: 'meeting_1',
      title: 'Weekly Team Standup',
      startTime: 'Today 9:00 AM',
      duration: '30 min',
      hostId: 'user_123',
      hostName: 'John Doe',
      meetingNumber: '123 456 7890',
      password: 'standup123',
      joinUrl: 'https://company.webex.com/meet/johndoe',
      status: 'scheduled',
      maxParticipants: 25,
      hasRecording: false
    },
    {
      id: 'meeting_2',
      title: 'Client Presentation',
      startTime: 'Tomorrow 2:00 PM',
      duration: '1 hour',
      hostId: 'user_123',
      hostName: 'John Doe',
      meetingNumber: '987 654 3210',
      password: 'client2024',
      joinUrl: 'https://company.webex.com/meet/presentation',
      status: 'scheduled',
      maxParticipants: 50,
      hasRecording: true
    },
    {
      id: 'meeting_3',
      title: 'All Hands Meeting',
      startTime: 'Yesterday 10:00 AM',
      duration: '1 hour 15 min',
      hostId: 'user_456',
      hostName: 'Sarah Johnson',
      meetingNumber: '555 123 4567',
      joinUrl: 'https://company.webex.com/meet/allhands',
      status: 'ended',
      participants: 127,
      maxParticipants: 200,
      hasRecording: true
    }
  ]

  const webexContacts: WebexContact[] = [
    {
      id: 'contact_1',
      displayName: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      sipAddress: 'sarah.johnson@company.webex.com',
      phoneNumber: '+1 (555) 456-7890',
      status: 'available',
      orgId: 'org_456'
    },
    {
      id: 'contact_2',
      displayName: 'Mike Chen',
      email: 'mike.chen@company.com',
      sipAddress: 'mike.chen@company.webex.com',
      phoneNumber: '+1 (555) 789-0123',
      status: 'busy',
      orgId: 'org_456'
    },
    {
      id: 'contact_3',
      displayName: 'Lisa Wang',
      email: 'lisa.wang@company.com',
      sipAddress: 'lisa.wang@company.webex.com',
      phoneNumber: '+1 (555) 234-5678',
      status: 'away',
      orgId: 'org_456'
    }
  ]

  const integrationSettings: WebexIntegrationSettings = {
    autoJoinMeetings: true,
    enablePresenceSync: true,
    syncContacts: true,
    enableClickToCall: true,
    useWebexForCalls: false,
    enableRecording: true,
    enableScreenShare: true,
    enableBreakoutRooms: true
  }

  const handleConnectWebex = async () => {
    setIsConnecting(true)
    // Simulate OAuth flow
    setTimeout(() => {
      setWebexAccount(mockAccount)
      setIsConnecting(false)
    }, 2000)
  }

  const handleDisconnectWebex = () => {
    setWebexAccount(null)
  }

  const handleJoinMeeting = (meetingId: string) => {
    const meeting = webexMeetings.find(m => m.id === meetingId)
    if (meeting) {
      window.open(meeting.joinUrl, '_blank')
    }
  }

  const handleCallContact = (contactId: string) => {
    const contact = webexContacts.find(c => c.id === contactId)
    if (contact) {
      console.log('Initiating call to:', contact.displayName)
    }
  }

  const getStatusColor = (status: WebexContact['status']): string => {
    switch (status) {
      case 'available': return 'bg-green-500'
      case 'busy': return 'bg-red-500'
      case 'away': return 'bg-yellow-500'
      case 'offline': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Webex Integration
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Connect your Business Voice with Cisco Webex
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          {webexAccount ? (
            <>
              <Button variant="secondary" size="md">
                <Icon name="refresh" size="sm" />
                Sync Now
              </Button>
              <Button 
                variant="destructive" 
                size="md"
                onClick={handleDisconnectWebex}
              >
                <Icon name="x" size="sm" />
                Disconnect
              </Button>
            </>
          ) : (
            <Button 
              variant="primary" 
              size="md"
              onClick={handleConnectWebex}
              disabled={isConnecting}
            >
              <Icon name={isConnecting ? 'refresh' : 'globe'} size="sm" />
              {isConnecting ? 'Connecting...' : 'Connect Webex'}
            </Button>
          )}
        </div>
      </div>

      {/* Connection Status */}
      <Card className="p-[var(--ds-space-6)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-[var(--ds-space-4)]">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              webexAccount ? 'bg-green-100' : 'bg-gray-100'
            }`}>
              <Icon name="globe" size="lg" className={webexAccount ? 'text-green-600' : 'text-gray-600'} />
            </div>
            <div>
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                {webexAccount ? 'Connected to Webex' : 'Not Connected'}
              </h3>
              {webexAccount ? (
                <div className="space-y-[var(--ds-space-1)] text-body-s text-[var(--ds-color-text-muted)]">
                  <p>Account: {webexAccount.email}</p>
                  <p>Organization: {webexAccount.orgName}</p>
                  <p>License: {webexAccount.licenseType}</p>
                  <p>Last sync: {webexAccount.lastSync}</p>
                </div>
              ) : (
                <p className="text-body-m text-[var(--ds-color-text-muted)]">
                  Connect your Webex account to access meetings, contacts, and calling features
                </p>
              )}
            </div>
          </div>
          
          {webexAccount && (
            <div className="text-right">
              <Badge variant="success" size="sm" className="mb-[var(--ds-space-2)]">
                {webexAccount.permissions.length} permissions
              </Badge>
              <div className="text-body-xs text-[var(--ds-color-text-muted)]">
                {webexAccount.permissions.join(', ')}
              </div>
            </div>
          )}
        </div>
      </Card>

      {webexAccount ? (
        <>
          {/* Navigation Tabs */}
          <div className="border-b border-[var(--ds-color-border-subtle)]">
            <div className="flex space-x-[var(--ds-space-8)]">
              {[
                { id: 'overview', label: 'Overview', icon: 'bar-chart' },
                { id: 'meetings', label: 'Meetings', icon: 'video' },
                { id: 'contacts', label: 'Contacts', icon: 'users' },
                { id: 'settings', label: 'Settings', icon: 'settings' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveView(tab.id as any)}
                  className={`flex items-center space-x-[var(--ds-space-2)] pb-[var(--ds-space-4)] border-b-2 transition-colors ${
                    activeView === tab.id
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
          {activeView === 'overview' && (
            <div className="space-y-[var(--ds-space-6)]">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
                <Card className="p-[var(--ds-space-6)] text-center">
                  <Icon name="video" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
                  <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                    {webexMeetings.filter(m => m.status === 'scheduled').length}
                  </div>
                  <div className="text-body-s text-[var(--ds-color-text-muted)]">Upcoming Meetings</div>
                </Card>

                <Card className="p-[var(--ds-space-6)] text-center">
                  <Icon name="users" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
                  <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                    {webexContacts.length}
                  </div>
                  <div className="text-body-s text-[var(--ds-color-text-muted)]">Synced Contacts</div>
                </Card>

                <Card className="p-[var(--ds-space-6)] text-center">
                  <Icon name="activity" size="xl" colorToken="ds-color-intent-success" className="mx-auto mb-[var(--ds-space-2)]" />
                  <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                    {webexContacts.filter(c => c.status === 'available').length}
                  </div>
                  <div className="text-body-s text-[var(--ds-color-text-muted)]">Available</div>
                </Card>

                <Card className="p-[var(--ds-space-6)] text-center">
                  <Icon name="hard-drive" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-2)]" />
                  <div className="text-title-l font-bold text-[var(--ds-color-text-primary)]">
                    {webexMeetings.filter(m => m.hasRecording).length}
                  </div>
                  <div className="text-body-s text-[var(--ds-color-text-muted)]">Recordings</div>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="p-[var(--ds-space-6)]">
                <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
                  <Button variant="secondary" size="lg" className="justify-start h-auto p-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <Icon name="video" size="lg" />
                      <div className="text-left">
                        <div className="text-body-m font-medium">Start Instant Meeting</div>
                        <div className="text-body-s text-[var(--ds-color-text-muted)]">Launch a Webex meeting now</div>
                      </div>
                    </div>
                  </Button>
                  <Button variant="secondary" size="lg" className="justify-start h-auto p-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <Icon name="calendar" size="lg" />
                      <div className="text-left">
                        <div className="text-body-m font-medium">Schedule Meeting</div>
                        <div className="text-body-s text-[var(--ds-color-text-muted)]">Plan a future Webex meeting</div>
                      </div>
                    </div>
                  </Button>
                  <Button variant="secondary" size="lg" className="justify-start h-auto p-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <Icon name="phone" size="lg" />
                      <div className="text-left">
                        <div className="text-body-m font-medium">Make Call</div>
                        <div className="text-body-s text-[var(--ds-color-text-muted)]">Call via Webex Calling</div>
                      </div>
                    </div>
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Meetings Tab */}
          {activeView === 'meetings' && (
            <div className="space-y-[var(--ds-space-4)]">
              {webexMeetings.map((meeting) => (
                <Card key={meeting.id} className="p-[var(--ds-space-6)]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                        <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                          {meeting.title}
                        </h3>
                        <Badge 
                          variant={
                            meeting.status === 'active' ? 'success' : 
                            meeting.status === 'scheduled' ? 'info' : 'default'
                          } 
                          size="sm"
                        >
                          {meeting.status}
                        </Badge>
                        {meeting.hasRecording && (
                          <Badge variant="warning" size="sm">Recorded</Badge>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] mb-[var(--ds-space-3)]">
                        <div>
                          <span className="text-body-s text-[var(--ds-color-text-muted)]">Host</span>
                          <p className="text-body-s font-medium">{meeting.hostName}</p>
                        </div>
                        <div>
                          <span className="text-body-s text-[var(--ds-color-text-muted)]">Start Time</span>
                          <p className="text-body-s font-medium">{meeting.startTime}</p>
                        </div>
                        <div>
                          <span className="text-body-s text-[var(--ds-color-text-muted)]">Duration</span>
                          <p className="text-body-s font-medium">{meeting.duration}</p>
                        </div>
                        <div>
                          <span className="text-body-s text-[var(--ds-color-text-muted)]">Meeting Number</span>
                          <p className="text-body-s font-medium font-mono">{meeting.meetingNumber}</p>
                        </div>
                      </div>

                      {meeting.password && (
                        <div className="text-body-s text-[var(--ds-color-text-muted)]">
                          Password: <span className="font-mono">{meeting.password}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      {meeting.status === 'scheduled' && (
                        <Button 
                          variant="primary" 
                          size="sm"
                          onClick={() => handleJoinMeeting(meeting.id)}
                        >
                          <Icon name="video" size="sm" />
                          Join
                        </Button>
                      )}
                      {meeting.hasRecording && meeting.status === 'ended' && (
                        <Button variant="secondary" size="sm">
                          <Icon name="play" size="sm" />
                          Watch Recording
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <Icon name="copy" size="sm" />
                        Copy Link
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Contacts Tab */}
          {activeView === 'contacts' && (
            <div className="space-y-[var(--ds-space-4)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                  Webex Contacts
                </h3>
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <input
                    type="text"
                    placeholder="Search contacts..."
                    className="px-3 py-2 border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-s"
                  />
                  <Button variant="ghost" size="sm">
                    <Icon name="refresh" size="sm" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
                {webexContacts.map((contact) => (
                  <Card key={contact.id} className="p-[var(--ds-space-4)]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <div className="relative">
                          <div className="w-10 h-10 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                            <Icon name="user" size="lg" />
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${getStatusColor(contact.status)} rounded-full border-2 border-white`} />
                        </div>
                        <div>
                          <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                            {contact.displayName}
                          </h4>
                          <div className="text-body-s text-[var(--ds-color-text-muted)]">
                            {contact.email}
                          </div>
                          {contact.phoneNumber && (
                            <div className="text-body-s text-[var(--ds-color-text-muted)]">
                              {contact.phoneNumber}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleCallContact(contact.id)}
                          disabled={contact.status === 'offline'}
                        >
                          <Icon name="phone" size="sm" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Icon name="video" size="sm" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Icon name="message-circle" size="sm" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeView === 'settings' && (
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Integration Settings
              </h3>
              <div className="space-y-[var(--ds-space-6)]">
                {/* Meeting Settings */}
                <div>
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Meeting Settings
                  </h4>
                  <div className="space-y-[var(--ds-space-4)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-join scheduled meetings</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically join Webex meetings when they start</p>
                      </div>
                      <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        integrationSettings.autoJoinMeetings ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          integrationSettings.autoJoinMeetings ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable recording</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">Allow recording of Webex meetings</p>
                      </div>
                      <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        integrationSettings.enableRecording ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          integrationSettings.enableRecording ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Contact Settings */}
                <div>
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Contact Settings
                  </h4>
                  <div className="space-y-[var(--ds-space-4)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-body-m text-[var(--ds-color-text-primary)]">Sync Webex contacts</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">Import and sync contacts from Webex directory</p>
                      </div>
                      <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        integrationSettings.syncContacts ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          integrationSettings.syncContacts ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable presence sync</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">Show Webex presence status in Business Voice</p>
                      </div>
                      <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        integrationSettings.enablePresenceSync ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          integrationSettings.enablePresenceSync ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Calling Settings */}
                <div>
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Calling Settings
                  </h4>
                  <div className="space-y-[var(--ds-space-4)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-body-m text-[var(--ds-color-text-primary)]">Use Webex for calls</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">Route calls through Webex Calling when available</p>
                      </div>
                      <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        integrationSettings.useWebexForCalls ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          integrationSettings.useWebexForCalls ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-body-m text-[var(--ds-color-text-primary)]">Enable click-to-call</span>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">Click phone numbers to call via Webex</p>
                      </div>
                      <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        integrationSettings.enableClickToCall ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          integrationSettings.enableClickToCall ? 'translate-x-6' : 'translate-x-1'
                        }`} />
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
          )}
        </>
      ) : (
        /* Not Connected State */
        <Card className="p-[var(--ds-space-12)] text-center">
          <Icon name="globe" size="xl" colorToken="ds-color-text-muted" className="mx-auto mb-[var(--ds-space-4)]" />
          <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Connect to Webex
          </h3>
          <p className="text-body-l text-[var(--ds-color-text-muted)] mb-[var(--ds-space-6)] max-w-lg mx-auto">
            Integrate your Business Voice system with Cisco Webex to access meetings, contacts, calling, and collaboration features.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-6)] mb-[var(--ds-space-8)]">
            <div className="text-center">
              <Icon name="video" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-3)]" />
              <h4 className="text-body-l font-medium mb-[var(--ds-space-1)]">Meetings</h4>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Join and schedule Webex meetings directly from Business Voice
              </p>
            </div>
            <div className="text-center">
              <Icon name="users" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-3)]" />
              <h4 className="text-body-l font-medium mb-[var(--ds-space-1)]">Contacts</h4>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Sync your Webex directory and see real-time presence
              </p>
            </div>
            <div className="text-center">
              <Icon name="phone" size="xl" colorToken="ds-color-intent-primary" className="mx-auto mb-[var(--ds-space-3)]" />
              <h4 className="text-body-l font-medium mb-[var(--ds-space-1)]">Calling</h4>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Use Webex Calling as your primary or backup calling service
              </p>
            </div>
          </div>
          <Button 
            variant="primary" 
            size="lg"
            onClick={handleConnectWebex}
            disabled={isConnecting}
          >
            <Icon name={isConnecting ? 'refresh' : 'globe'} size="sm" />
            {isConnecting ? 'Connecting to Webex...' : 'Connect Your Webex Account'}
          </Button>
        </Card>
      )}
    </div>
  )
}