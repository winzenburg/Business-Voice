import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface VoicemailMessage {
  id: string
  caller: string
  number: string
  timestamp: string
  duration: string
  isNew: boolean
  transcription?: string
  hasTranscription: boolean
}

export const Voicemail: React.FC = () => {
  const [transcriptionEnabled, setTranscriptionEnabled] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null)

  // Mock voicemail data
  const voicemails: VoicemailMessage[] = [
    {
      id: '1',
      caller: 'Sarah Johnson',
      number: '+1 (555) 456-7890',
      timestamp: '2 hours ago',
      duration: '1:23',
      isNew: true,
      hasTranscription: true,
      transcription: 'Hi John, this is Sarah from the marketing team. I wanted to follow up on the campaign proposal we discussed yesterday. Could you give me a call back when you have a moment? Thanks!'
    },
    {
      id: '2',
      caller: 'Dr. Smith Office',
      number: '+1 (555) 234-5678',
      timestamp: 'Yesterday 3:45 PM',
      duration: '0:45',
      isNew: true,
      hasTranscription: true,
      transcription: 'This is a reminder about your appointment tomorrow at 2 PM. Please call if you need to reschedule.'
    },
    {
      id: '3',
      caller: 'Mike Chen',
      number: '+1 (555) 789-0123',
      timestamp: 'Yesterday 11:30 AM',
      duration: '2:15',
      isNew: false,
      hasTranscription: true,
      transcription: 'Hey John, Mike here. Just wanted to touch base about the project timeline. The client wants to move the deadline up by a week. Let me know what you think. Talk soon!'
    },
    {
      id: '4',
      caller: 'Unknown',
      number: '+1 (555) 999-8888',
      timestamp: '2 days ago',
      duration: '0:12',
      isNew: false,
      hasTranscription: false
    }
  ]

  const newCount = voicemails.filter(vm => vm.isNew).length

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Voicemail
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            You have {newCount} new message{newCount !== 1 ? 's' : ''}
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-4)]">
          <Button variant="ghost" size="sm">
            Change Greeting
          </Button>
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <span className="text-body-m text-[var(--ds-color-text-primary)]">
              Transcription
            </span>
            <button
              onClick={() => setTranscriptionEnabled(!transcriptionEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                transcriptionEnabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  transcriptionEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Voicemail List */}
      <div className="space-y-[var(--ds-space-4)]">
        {voicemails.map((voicemail) => (
          <Card 
            key={voicemail.id} 
            className={`p-[var(--ds-space-6)] cursor-pointer transition-all hover:shadow-md ${
              selectedMessage === voicemail.id ? 'ring-2 ring-[var(--ds-color-intent-primary)]' : ''
            }`}
            onClick={() => setSelectedMessage(selectedMessage === voicemail.id ? null : voicemail.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-[var(--ds-space-4)]">
                {/* Play Button */}
                <button className="w-12 h-12 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                  <span className="text-body-l">▶</span>
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                    <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                      {voicemail.caller}
                    </h3>
                    {voicemail.isNew && (
                      <Badge variant="info" size="sm">New</Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-[var(--ds-space-4)] text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
                    <span>{voicemail.number}</span>
                    <span>•</span>
                    <span>{voicemail.timestamp}</span>
                    <span>•</span>
                    <span>{voicemail.duration}</span>
                  </div>

                  {/* Transcription */}
                  {transcriptionEnabled && voicemail.hasTranscription && voicemail.transcription && (
                    <div className="bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-3)] rounded-[var(--ds-radius-md)] mt-[var(--ds-space-3)]">
                      <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
                        <span className="text-body-xs font-medium text-[var(--ds-color-text-muted)]">
                          TRANSCRIPTION
                        </span>
                      </div>
                      <p className="text-body-m text-[var(--ds-color-text-primary)]">
                        {voicemail.transcription}
                      </p>
                    </div>
                  )}

                  {transcriptionEnabled && voicemail.hasTranscription === false && (
                    <div className="text-body-s text-[var(--ds-color-text-muted)] italic mt-[var(--ds-space-2)]">
                      Transcription not available
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <Button variant="ghost" size="sm">
                  Call Back
                </Button>
                <Button variant="ghost" size="sm">
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {voicemails.length === 0 && (
        <Card className="p-[var(--ds-space-12)] text-center">
          <div className="w-16 h-16 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-4)]">
            <Icon name="voicemail" size="lg" colorToken="ds-color-text-muted" />
          </div>
          <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            No voicemails
          </h3>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            New voicemails will appear here
          </p>
        </Card>
      )}

      {/* Quick Actions */}
      <Card className="p-[var(--ds-space-6)]">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Voicemail Settings
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
          <Button variant="secondary" size="md" className="justify-start">
            Record Greeting
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            Notification Settings
          </Button>
          <Button variant="secondary" size="md" className="justify-start">
            Email Integration
          </Button>
        </div>
      </Card>
    </div>
  )
}