import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface Conference {
  id: string
  name: string
  host: string
  startTime: string
  duration: string
  participants: Participant[]
  maxParticipants: number
  status: 'scheduled' | 'active' | 'ended'
  hasVideo: boolean
  hasScreenShare: boolean
  isRecording: boolean
  dialInNumber: string
  accessCode: string
  webLink: string
}

interface Participant {
  id: string
  name: string
  role: 'host' | 'presenter' | 'participant'
  joinedAt: string
  connectionType: 'phone' | 'web' | 'mobile'
  isMuted: boolean
  isVideoOn: boolean
  isSpeaking: boolean
  hasScreenShare: boolean
}

interface ScheduledMeeting {
  id: string
  title: string
  date: string
  time: string
  duration: string
  recurring: boolean
  attendees: number
  dialInNumber: string
  accessCode: string
}

export const Conferencing: React.FC = () => {
  const [activeView, setActiveView] = useState<'active' | 'scheduled' | 'recordings'>('active')
  const [selectedConference, setSelectedConference] = useState<string | null>(null)
  const [showNewMeetingModal, setShowNewMeetingModal] = useState(false)

  // Mock data
  const activeConferences: Conference[] = [
    {
      id: '1',
      name: 'Q4 Planning Meeting',
      host: 'John Smith',
      startTime: '10:00 AM',
      duration: '45 min',
      participants: [
        { id: '1', name: 'John Smith', role: 'host', joinedAt: '10:00 AM', connectionType: 'web', isMuted: false, isVideoOn: true, isSpeaking: true, hasScreenShare: true },
        { id: '2', name: 'Sarah Johnson', role: 'presenter', joinedAt: '10:02 AM', connectionType: 'web', isMuted: true, isVideoOn: true, isSpeaking: false, hasScreenShare: false },
        { id: '3', name: 'Mike Chen', role: 'participant', joinedAt: '10:05 AM', connectionType: 'phone', isMuted: true, isVideoOn: false, isSpeaking: false, hasScreenShare: false },
        { id: '4', name: 'Lisa Wang', role: 'participant', joinedAt: '10:03 AM', connectionType: 'mobile', isMuted: true, isVideoOn: false, isSpeaking: false, hasScreenShare: false }
      ],
      maxParticipants: 100,
      status: 'active',
      hasVideo: true,
      hasScreenShare: true,
      isRecording: true,
      dialInNumber: '+1 (555) 123-4567',
      accessCode: '123456#',
      webLink: 'https://meet.businessvoice.com/q4-planning'
    }
  ]

  const scheduledMeetings: ScheduledMeeting[] = [
    {
      id: '1',
      title: 'Weekly Team Standup',
      date: 'Tomorrow',
      time: '9:00 AM',
      duration: '30 min',
      recurring: true,
      attendees: 8,
      dialInNumber: '+1 (555) 123-4567',
      accessCode: '789012#'
    },
    {
      id: '2',
      title: 'Client Presentation',
      date: 'Friday',
      time: '2:00 PM',
      duration: '1 hour',
      recurring: false,
      attendees: 15,
      dialInNumber: '+1 (555) 123-4567',
      accessCode: '345678#'
    },
    {
      id: '3',
      title: 'Product Demo',
      date: 'Next Monday',
      time: '11:00 AM',
      duration: '45 min',
      recurring: false,
      attendees: 25,
      dialInNumber: '+1 (555) 123-4567',
      accessCode: '901234#'
    }
  ]

  const getConnectionIcon = (type: Participant['connectionType']): string => {
    switch (type) {
      case 'phone': return 'phone'
      case 'web': return 'globe'
      case 'mobile': return 'smartphone'
      default: return 'user'
    }
  }

  const handleStartInstantMeeting = () => {
    console.log('Starting instant meeting')
  }

  const handleJoinMeeting = (conferenceId: string) => {
    console.log('Joining meeting:', conferenceId)
  }

  const handleParticipantAction = (conferenceId: string, participantId: string, action: string) => {
    console.log(`${action} participant ${participantId} in conference ${conferenceId}`)
  }

  const handleScreenShare = () => {
    console.log('Toggling screen share')
  }

  const handleRecording = (conferenceId: string) => {
    console.log('Toggling recording for conference:', conferenceId)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Audio Conferencing
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Host meetings with screen sharing and recording
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md">
            <Icon name="calendar" size="sm" />
            Schedule Meeting
          </Button>
          <Button 
            variant="primary" 
            size="md"
            onClick={handleStartInstantMeeting}
          >
            <Icon name="video" size="sm" />
            Start Instant Meeting
          </Button>
        </div>
      </div>

      {/* Quick Join */}
      <Card className="p-[var(--ds-space-6)]">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
              Quick Join
            </h3>
            <p className="text-body-m text-[var(--ds-color-text-muted)]">
              Enter a meeting ID or dial-in number to join
            </p>
          </div>
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <input
              type="text"
              placeholder="Meeting ID or Access Code"
              className="px-4 py-2 border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-m"
            />
            <Button variant="primary" size="md">
              Join
            </Button>
          </div>
        </div>
      </Card>

      {/* Navigation Tabs */}
      <div className="border-b border-[var(--ds-color-border-subtle)]">
        <div className="flex space-x-[var(--ds-space-8)]">
          {[
            { id: 'active', label: 'Active Meetings', count: activeConferences.length },
            { id: 'scheduled', label: 'Scheduled', count: scheduledMeetings.length },
            { id: 'recordings', label: 'Recordings', count: 12 }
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
              <span className="text-body-m">{tab.label}</span>
              {tab.count > 0 && (
                <Badge variant="default" size="sm">{tab.count}</Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Active Meetings View */}
      {activeView === 'active' && (
        <div className="space-y-[var(--ds-space-6)]">
          {activeConferences.length > 0 ? (
            activeConferences.map((conference) => (
              <Card key={conference.id} className="p-[var(--ds-space-6)]">
                {/* Conference Header */}
                <div className="flex items-start justify-between mb-[var(--ds-space-6)]">
                  <div>
                    <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                      <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                        {conference.name}
                      </h3>
                      <Badge variant="success" size="sm">Active</Badge>
                      {conference.isRecording && (
                        <Badge variant="destructive" size="sm">Recording</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-4)] text-body-s text-[var(--ds-color-text-muted)]">
                      <span>Host: {conference.host}</span>
                      <span>•</span>
                      <span>Started: {conference.startTime}</span>
                      <span>•</span>
                      <span>Duration: {conference.duration}</span>
                      <span>•</span>
                      <span>{conference.participants.length}/{conference.maxParticipants} participants</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button 
                      variant="secondary" 
                      size="sm"
                      onClick={() => handleRecording(conference.id)}
                    >
                      <Icon name={conference.isRecording ? 'pause' : 'play'} size="sm" />
                      {conference.isRecording ? 'Pause Recording' : 'Start Recording'}
                    </Button>
                    <Button variant="primary" size="sm">
                      <Icon name="users" size="sm" />
                      Join Meeting
                    </Button>
                  </div>
                </div>

                {/* Conference Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)] mb-[var(--ds-space-6)]">
                  <Card className="p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)]">
                    <div className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                      Dial-in Number
                    </div>
                    <div className="text-body-m text-[var(--ds-color-text-muted)]">
                      {conference.dialInNumber}
                    </div>
                  </Card>
                  <Card className="p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)]">
                    <div className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                      Access Code
                    </div>
                    <div className="text-body-m text-[var(--ds-color-text-muted)]">
                      {conference.accessCode}
                    </div>
                  </Card>
                  <Card className="p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)]">
                    <div className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                      Web Link
                    </div>
                    <div className="text-body-m text-[var(--ds-color-intent-primary)] truncate">
                      {conference.webLink}
                    </div>
                  </Card>
                </div>

                {/* Participants */}
                <div>
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                    Participants
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-3)]">
                    {conference.participants.map((participant) => (
                      <div 
                        key={participant.id}
                        className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-surface)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)]"
                      >
                        <div className="flex items-center space-x-[var(--ds-space-3)]">
                          {/* Connection Type Icon */}
                          <div className="relative">
                            <div className="w-10 h-10 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                              <Icon name={getConnectionIcon(participant.connectionType)} size="sm" />
                            </div>
                            {participant.isSpeaking && (
                              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                            )}
                          </div>
                          
                          {/* Participant Info */}
                          <div>
                            <div className="flex items-center space-x-[var(--ds-space-2)]">
                              <span className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                                {participant.name}
                              </span>
                              {participant.role === 'host' && (
                                <Badge variant="info" size="sm">Host</Badge>
                              )}
                              {participant.role === 'presenter' && (
                                <Badge variant="warning" size="sm">Presenter</Badge>
                              )}
                              {participant.hasScreenShare && (
                                <Icon name="monitor" size="sm" className="text-[var(--ds-color-intent-primary)]" />
                              )}
                            </div>
                            <div className="text-body-xs text-[var(--ds-color-text-muted)]">
                              Joined: {participant.joinedAt}
                            </div>
                          </div>
                        </div>

                        {/* Participant Controls */}
                        <div className="flex items-center space-x-[var(--ds-space-2)]">
                          <button
                            onClick={() => handleParticipantAction(conference.id, participant.id, 'mute')}
                            className={`p-2 rounded-full ${
                              participant.isMuted 
                                ? 'bg-red-100 text-red-600' 
                                : 'bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-text-muted)]'
                            }`}
                          >
                            <Icon name={participant.isMuted ? 'mic-off' : 'mic'} size="sm" />
                          </button>
                          {participant.connectionType !== 'phone' && (
                            <button
                              onClick={() => handleParticipantAction(conference.id, participant.id, 'video')}
                              className={`p-2 rounded-full ${
                                participant.isVideoOn 
                                  ? 'bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-text-primary)]' 
                                  : 'bg-red-100 text-red-600'
                              }`}
                            >
                              <Icon name="video" size="sm" />
                            </button>
                          )}
                          {participant.role === 'host' && (
                            <button
                              onClick={() => handleParticipantAction(conference.id, participant.id, 'more')}
                              className="p-2 rounded-full bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-text-muted)]"
                            >
                              <Icon name="more" size="sm" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conference Controls */}
                <div className="flex items-center justify-between mt-[var(--ds-space-6)] pt-[var(--ds-space-6)] border-t border-[var(--ds-color-border-subtle)]">
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <Button variant="secondary" size="md">
                      <Icon name="user-plus" size="sm" />
                      Invite
                    </Button>
                    <Button 
                      variant="secondary" 
                      size="md"
                      onClick={handleScreenShare}
                    >
                      <Icon name="monitor" size="sm" />
                      Share Screen
                    </Button>
                    <Button variant="secondary" size="md">
                      <Icon name="message-circle" size="sm" />
                      Chat
                    </Button>
                  </div>
                  <Button variant="destructive" size="md">
                    <Icon name="phone-off" size="sm" />
                    End Meeting
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-[var(--ds-space-12)] text-center">
              <Icon name="video" size="xl" colorToken="ds-color-text-muted" className="mx-auto mb-[var(--ds-space-4)]" />
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                No Active Meetings
              </h3>
              <p className="text-body-l text-[var(--ds-color-text-muted)] mb-[var(--ds-space-6)]">
                Start an instant meeting or join an existing one
              </p>
              <div className="flex items-center justify-center space-x-[var(--ds-space-3)]">
                <Button variant="primary" size="md" onClick={handleStartInstantMeeting}>
                  <Icon name="video" size="sm" />
                  Start Meeting
                </Button>
                <Button variant="secondary" size="md">
                  <Icon name="calendar" size="sm" />
                  Schedule
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Scheduled Meetings View */}
      {activeView === 'scheduled' && (
        <div className="space-y-[var(--ds-space-4)]">
          {scheduledMeetings.map((meeting) => (
            <Card key={meeting.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                    <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                      {meeting.title}
                    </h3>
                    {meeting.recurring && (
                      <Badge variant="info" size="sm">Recurring</Badge>
                    )}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-[var(--ds-space-4)] text-body-s">
                    <div>
                      <span className="text-[var(--ds-color-text-muted)]">Date:</span>
                      <span className="ml-2 text-[var(--ds-color-text-primary)]">{meeting.date}</span>
                    </div>
                    <div>
                      <span className="text-[var(--ds-color-text-muted)]">Time:</span>
                      <span className="ml-2 text-[var(--ds-color-text-primary)]">{meeting.time}</span>
                    </div>
                    <div>
                      <span className="text-[var(--ds-color-text-muted)]">Duration:</span>
                      <span className="ml-2 text-[var(--ds-color-text-primary)]">{meeting.duration}</span>
                    </div>
                    <div>
                      <span className="text-[var(--ds-color-text-muted)]">Attendees:</span>
                      <span className="ml-2 text-[var(--ds-color-text-primary)]">{meeting.attendees}</span>
                    </div>
                    <div>
                      <span className="text-[var(--ds-color-text-muted)]">Access:</span>
                      <span className="ml-2 text-[var(--ds-color-text-primary)]">{meeting.accessCode}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm">
                    Cancel
                  </Button>
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => handleJoinMeeting(meeting.id)}
                  >
                    Start
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Recordings View */}
      {activeView === 'recordings' && (
        <Card className="p-[var(--ds-space-12)] text-center">
          <Icon name="video" size="xl" colorToken="ds-color-text-muted" className="mx-auto mb-[var(--ds-space-4)]" />
          <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Meeting Recordings
          </h3>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Recorded meetings will appear here for playback and sharing
          </p>
        </Card>
      )}

      {/* Features */}
      <Card className="p-[var(--ds-space-6)]">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Conference Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
          <div className="flex items-start space-x-[var(--ds-space-3)]">
            <Icon name="monitor" size="lg" colorToken="ds-color-intent-primary" />
            <div>
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                Screen Sharing
              </h4>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Share your screen, window, or application with participants
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-[var(--ds-space-3)]">
            <Icon name="video" size="lg" colorToken="ds-color-intent-primary" />
            <div>
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                HD Video
              </h4>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                High-quality video conferencing with up to 100 participants
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-[var(--ds-space-3)]">
            <Icon name="shield" size="lg" colorToken="ds-color-intent-primary" />
            <div>
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                Secure Recording
              </h4>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Record meetings with encryption and secure cloud storage
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}