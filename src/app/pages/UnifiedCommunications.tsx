import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface Presence {
  status: 'available' | 'busy' | 'away' | 'do_not_disturb' | 'offline'
  statusMessage?: string
  location?: string
}

interface Contact {
  id: string
  name: string
  title: string
  department: string
  email: string
  phone: string
  presence: Presence
  avatar?: string
  isPinned: boolean
  lastActivity: string
}

interface CallQuality {
  audio: 'excellent' | 'good' | 'fair' | 'poor'
  video: 'excellent' | 'good' | 'fair' | 'poor'
  connection: 'stable' | 'unstable'
}

interface ActiveCall {
  id: string
  participant: Contact
  startTime: string
  duration: string
  type: 'voice' | 'video' | 'screen_share'
  quality: CallQuality
  isRecording: boolean
  isMuted: boolean
  isVideoOff?: boolean
}

export const UnifiedCommunications: React.FC = () => {
  const [activeView, setActiveView] = useState<'contacts' | 'calls' | 'meetings' | 'messages'>('contacts')
  const [selectedContact, setSelectedContact] = useState<string | null>(null)
  const [myPresence, setMyPresence] = useState<Presence['status']>('available')
  const [showQuickActions, setShowQuickActions] = useState(false)

  // Mock data
  const contacts: Contact[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'Marketing Director',
      department: 'Marketing',
      email: 'sarah.johnson@company.com',
      phone: '+1 (555) 456-7890',
      presence: { status: 'available', statusMessage: 'In the office', location: 'San Francisco' },
      isPinned: true,
      lastActivity: '2 min ago'
    },
    {
      id: '2',
      name: 'Mike Chen',
      title: 'Senior Developer',
      department: 'Engineering',
      email: 'mike.chen@company.com',
      phone: '+1 (555) 789-0123',
      presence: { status: 'busy', statusMessage: 'In a meeting', location: 'Remote' },
      isPinned: true,
      lastActivity: '15 min ago'
    },
    {
      id: '3',
      name: 'Dr. Lisa Wang',
      title: 'Technical Lead',
      department: 'R&D',
      email: 'lisa.wang@company.com',
      phone: '+1 (555) 234-5678',
      presence: { status: 'do_not_disturb', statusMessage: 'Focus time', location: 'Austin' },
      isPinned: false,
      lastActivity: '1 hour ago'
    }
  ]

  const activeCalls: ActiveCall[] = [
    {
      id: '1',
      participant: contacts[0],
      startTime: '14:32',
      duration: '08:45',
      type: 'video',
      quality: { audio: 'excellent', video: 'good', connection: 'stable' },
      isRecording: true,
      isMuted: false,
      isVideoOff: false
    }
  ]

  const getPresenceColor = (status: Presence['status']): string => {
    switch (status) {
      case 'available': return 'bg-green-500'
      case 'busy': return 'bg-red-500'
      case 'away': return 'bg-yellow-500'
      case 'do_not_disturb': return 'bg-purple-500'
      case 'offline': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  const getPresenceIcon = (status: Presence['status']): string => {
    switch (status) {
      case 'available': return 'check-circle'
      case 'busy': return 'phone-call'
      case 'away': return 'clock'
      case 'do_not_disturb': return 'ban'
      case 'offline': return 'x'
      default: return 'user'
    }
  }

  const handleCommunicate = (contact: Contact, method: 'call' | 'video' | 'message' | 'email') => {
    console.log(`Initiating ${method} with ${contact.name}`)
    // Integration logic would go here
  }

  const handlePresenceChange = (newStatus: Presence['status']) => {
    setMyPresence(newStatus)
    console.log(`Presence changed to: ${newStatus}`)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header with Presence */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Unified Communications
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Voice, video, and collaboration in one place
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-4)]">
          {/* My Presence */}
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="relative">
              <div className="w-10 h-10 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                <Icon name="user" size="lg" />
              </div>
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getPresenceColor(myPresence)} rounded-full border-2 border-white flex items-center justify-center`}>
                <Icon name={getPresenceIcon(myPresence)} size="sm" className="text-white" />
              </div>
            </div>
            <div>
              <select 
                value={myPresence} 
                onChange={(e) => handlePresenceChange(e.target.value as Presence['status'])}
                className="bg-transparent text-body-m text-[var(--ds-color-text-primary)] border-none outline-none cursor-pointer"
              >
                <option value="available">Available</option>
                <option value="busy">Busy</option>
                <option value="away">Away</option>
                <option value="do_not_disturb">Do Not Disturb</option>
              </select>
            </div>
          </div>

          <Button 
            variant="primary" 
            size="md"
            onClick={() => setShowQuickActions(!showQuickActions)}
          >
            <Icon name="plus" size="sm" />
            Quick Actions
          </Button>
        </div>
      </div>

      {/* Quick Actions Panel */}
      {showQuickActions && (
        <Card className="p-[var(--ds-space-6)]">
          <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)]">
            <Button variant="secondary" size="md" className="justify-start">
              <Icon name="video" size="sm" />
              Start Meeting
            </Button>
            <Button variant="secondary" size="md" className="justify-start">
              <Icon name="phone" size="sm" />
              Make Call
            </Button>
            <Button variant="secondary" size="md" className="justify-start">
              <Icon name="message-circle" size="sm" />
              Send Message
            </Button>
            <Button variant="secondary" size="md" className="justify-start">
              <Icon name="users" size="sm" />
              Join Meeting
            </Button>
          </div>
        </Card>
      )}

      {/* Navigation Tabs */}
      <div className="border-b border-[var(--ds-color-border-subtle)]">
        <div className="flex space-x-[var(--ds-space-8)]">
          {[
            { id: 'contacts', label: 'Contacts', icon: 'users' },
            { id: 'calls', label: 'Active Calls', icon: 'phone-call' },
            { id: 'meetings', label: 'Meetings', icon: 'video' },
            { id: 'messages', label: 'Messages', icon: 'message-circle' }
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
              {tab.id === 'calls' && activeCalls.length > 0 && (
                <Badge variant="info" size="sm">{activeCalls.length}</Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Contacts View */}
      {activeView === 'contacts' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--ds-space-6)]">
          {/* Contact List */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <h2 className="text-title-m text-[var(--ds-color-text-primary)]">Directory</h2>
              <div className="flex items-center space-x-[var(--ds-space-3)]">
                <div className="relative">
                  <Icon name="search" size="sm" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--ds-color-text-muted)]" />
                  <input
                    type="text"
                    placeholder="Search contacts..."
                    className="pl-10 pr-4 py-2 bg-[var(--ds-color-bg-surface)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-m text-[var(--ds-color-text-primary)]"
                  />
                </div>
                <Button variant="ghost" size="sm">
                  <Icon name="filter" size="sm" />
                </Button>
              </div>
            </div>

            <div className="space-y-[var(--ds-space-3)]">
              {contacts.map((contact) => (
                <Card 
                  key={contact.id}
                  className={`p-[var(--ds-space-4)] cursor-pointer transition-all hover:shadow-sm ${
                    selectedContact === contact.id ? 'ring-2 ring-[var(--ds-color-intent-primary)]' : ''
                  }`}
                  onClick={() => setSelectedContact(contact.id)}
                >
                  <div className="flex items-center space-x-[var(--ds-space-4)]">
                    {/* Avatar with Presence */}
                    <div className="relative">
                      <div className="w-12 h-12 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                        <Icon name="user" size="lg" />
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getPresenceColor(contact.presence.status)} rounded-full border-2 border-white`} />
                      {contact.isPinned && (
                        <div className="absolute -top-1 -left-1 w-4 h-4 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                          <Icon name="star" size="xs" className="text-white" />
                        </div>
                      )}
                    </div>

                    {/* Contact Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                        <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)] truncate">
                          {contact.name}
                        </h3>
                        <Badge variant="default" size="sm">{contact.presence.status}</Badge>
                      </div>
                      <p className="text-body-s text-[var(--ds-color-text-muted)] truncate">
                        {contact.title} • {contact.department}
                      </p>
                      {contact.presence.statusMessage && (
                        <p className="text-body-s text-[var(--ds-color-text-muted)] italic truncate">
                          {contact.presence.statusMessage}
                        </p>
                      )}
                    </div>

                    {/* Quick Actions */}
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCommunicate(contact, 'call')
                        }}
                        disabled={contact.presence.status === 'offline'}
                      >
                        <Icon name="phone" size="sm" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCommunicate(contact, 'video')
                        }}
                        disabled={contact.presence.status === 'offline' || contact.presence.status === 'do_not_disturb'}
                      >
                        <Icon name="video" size="sm" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCommunicate(contact, 'message')
                        }}
                      >
                        <Icon name="message-circle" size="sm" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Details Sidebar */}
          <div>
            {selectedContact ? (
              <Card className="p-[var(--ds-space-6)] sticky top-[var(--ds-space-6)]">
                {(() => {
                  const contact = contacts.find(c => c.id === selectedContact)!
                  return (
                    <>
                      <div className="text-center mb-[var(--ds-space-6)]">
                        <div className="w-20 h-20 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-3)]">
                          <Icon name="user" size="xl" />
                        </div>
                        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                          {contact.name}
                        </h3>
                        <p className="text-body-m text-[var(--ds-color-text-muted)]">
                          {contact.title}
                        </p>
                        <div className="flex items-center justify-center space-x-[var(--ds-space-2)] mt-[var(--ds-space-2)]">
                          <div className={`w-3 h-3 ${getPresenceColor(contact.presence.status)} rounded-full`} />
                          <span className="text-body-s capitalize">{contact.presence.status.replace('_', ' ')}</span>
                        </div>
                      </div>

                      <div className="space-y-[var(--ds-space-4)] mb-[var(--ds-space-6)]">
                        <div>
                          <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Email</label>
                          <p className="text-body-m text-[var(--ds-color-text-muted)]">{contact.email}</p>
                        </div>
                        <div>
                          <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Phone</label>
                          <p className="text-body-m text-[var(--ds-color-text-muted)]">{contact.phone}</p>
                        </div>
                        <div>
                          <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Department</label>
                          <p className="text-body-m text-[var(--ds-color-text-muted)]">{contact.department}</p>
                        </div>
                        {contact.presence.location && (
                          <div>
                            <label className="text-body-s font-medium text-[var(--ds-color-text-primary)]">Location</label>
                            <p className="text-body-m text-[var(--ds-color-text-muted)]">{contact.presence.location}</p>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-[var(--ds-space-3)]">
                        <Button 
                          variant="primary" 
                          size="md"
                          onClick={() => handleCommunicate(contact, 'call')}
                          disabled={contact.presence.status === 'offline'}
                        >
                          <Icon name="phone" size="sm" />
                          Call
                        </Button>
                        <Button 
                          variant="secondary" 
                          size="md"
                          onClick={() => handleCommunicate(contact, 'video')}
                          disabled={contact.presence.status === 'offline' || contact.presence.status === 'do_not_disturb'}
                        >
                          <Icon name="video" size="sm" />
                          Video
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="md"
                          onClick={() => handleCommunicate(contact, 'message')}
                          className="col-span-2"
                        >
                          <Icon name="message-circle" size="sm" />
                          Send Message
                        </Button>
                      </div>
                    </>
                  )
                })()}
              </Card>
            ) : (
              <Card className="p-[var(--ds-space-8)] text-center">
                <Icon name="users" size="xl" colorToken="ds-color-text-muted" className="mx-auto mb-[var(--ds-space-4)]" />
                <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Select a Contact
                </h3>
                <p className="text-body-m text-[var(--ds-color-text-muted)]">
                  Choose a contact to view details and communication options
                </p>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Active Calls View */}
      {activeView === 'calls' && (
        <div className="space-y-[var(--ds-space-6)]">
          {activeCalls.length > 0 ? (
            activeCalls.map((call) => (
              <Card key={call.id} className="p-[var(--ds-space-6)]">
                <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                  <div className="flex items-center space-x-[var(--ds-space-4)]">
                    <div className="w-12 h-12 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                      <Icon name="user" size="lg" />
                    </div>
                    <div>
                      <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                        {call.participant.name}
                      </h3>
                      <div className="flex items-center space-x-[var(--ds-space-2)] text-body-s text-[var(--ds-color-text-muted)]">
                        <Icon name={call.type} size="sm" />
                        <span>{call.duration}</span>
                        <span>•</span>
                        <span className="flex items-center space-x-[var(--ds-space-1)]">
                          <div className={`w-2 h-2 rounded-full ${
                            call.quality.connection === 'stable' ? 'bg-green-500' : 'bg-yellow-500'
                          }`} />
                          {call.quality.audio}
                        </span>
                        {call.isRecording && (
                          <>
                            <span>•</span>
                            <Badge variant="destructive" size="sm">REC</Badge>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button
                      variant={call.isMuted ? 'destructive' : 'secondary'}
                      size="md"
                    >
                      <Icon name={call.isMuted ? 'mic-off' : 'mic'} size="sm" />
                    </Button>
                    {call.type === 'video' && (
                      <Button
                        variant={call.isVideoOff ? 'destructive' : 'secondary'}
                        size="md"
                      >
                        <Icon name="video" size="sm" />
                      </Button>
                    )}
                    <Button variant="secondary" size="md">
                      <Icon name="users" size="sm" />
                    </Button>
                    <Button variant="destructive" size="md">
                      <Icon name="phone-off" size="sm" />
                    </Button>
                  </div>
                </div>

                {/* Call Quality Indicators */}
                <div className="flex items-center space-x-[var(--ds-space-6)] text-body-s">
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="volume-2" size="sm" colorToken="ds-color-text-muted" />
                    <span>Audio: {call.quality.audio}</span>
                  </div>
                  {call.type === 'video' && (
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <Icon name="video" size="sm" colorToken="ds-color-text-muted" />
                      <span>Video: {call.quality.video}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="wifi" size="sm" colorToken="ds-color-text-muted" />
                    <span>Connection: {call.quality.connection}</span>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-[var(--ds-space-12)] text-center">
              <Icon name="phone-call" size="xl" colorToken="ds-color-text-muted" className="mx-auto mb-[var(--ds-space-4)]" />
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                No Active Calls
              </h3>
              <p className="text-body-l text-[var(--ds-color-text-muted)]">
                Active calls will appear here
              </p>
            </Card>
          )}
        </div>
      )}

      {/* Meetings & Messages Views (Placeholder) */}
      {(activeView === 'meetings' || activeView === 'messages') && (
        <Card className="p-[var(--ds-space-12)] text-center">
          <Icon name={activeView === 'meetings' ? 'video' : 'message-circle'} size="xl" colorToken="ds-color-text-muted" className="mx-auto mb-[var(--ds-space-4)]" />
          <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            {activeView === 'meetings' ? 'Meetings' : 'Messages'} Coming Soon
          </h3>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            This feature will integrate with your existing {activeView === 'meetings' ? 'calendar and meeting' : 'messaging'} tools
          </p>
        </Card>
      )}
    </div>
  )
}