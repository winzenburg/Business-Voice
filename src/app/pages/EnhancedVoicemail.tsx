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
  hasTranscription: boolean
  transcription?: string
  transcriptionConfidence?: number
  emailSent?: boolean
  sentiment?: 'positive' | 'neutral' | 'negative' | 'urgent'
  priority?: 'high' | 'normal' | 'low'
  category?: 'business' | 'personal' | 'appointment' | 'sales' | 'support'
  actionRequired?: boolean
  summary?: string
  keywords?: string[]
}

interface EmailSettings {
  enableEmail: boolean
  emailAddress: string
  instantNotify: boolean
  dailyDigest: boolean
  transcriptionRequired: boolean
  includeAudio: boolean
  summaryOnly: boolean
  highPriorityOnly: boolean
}

export const EnhancedVoicemail: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'messages' | 'transcription' | 'email' | 'analytics'>('messages')
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<'all' | 'new' | 'transcribed' | 'high_priority'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const [emailSettings, setEmailSettings] = useState<EmailSettings>({
    enableEmail: true,
    emailAddress: 'john.doe@company.com',
    instantNotify: true,
    dailyDigest: true,
    transcriptionRequired: false,
    includeAudio: true,
    summaryOnly: false,
    highPriorityOnly: false
  })

  // Enhanced voicemail data with AI features
  const voicemails: VoicemailMessage[] = [
    {
      id: '1',
      caller: 'Sarah Wilson - Marketing',
      number: '+1 (555) 123-4567',
      timestamp: 'Today 2:30 PM',
      duration: '1:23',
      isNew: true,
      hasTranscription: true,
      transcription: 'Hi John, this is Sarah from the marketing team. I wanted to follow up on the campaign proposal we discussed yesterday. The client loved the creative concepts, but they want to adjust the budget allocation. Could you give me a call back when you have a moment? We need to finalize this by end of week. Thanks!',
      transcriptionConfidence: 98,
      emailSent: true,
      sentiment: 'positive',
      priority: 'high',
      category: 'business',
      actionRequired: true,
      summary: 'Marketing follow-up on campaign proposal - client feedback, budget adjustments needed by EOW',
      keywords: ['campaign', 'proposal', 'budget', 'end of week', 'client feedback']
    },
    {
      id: '2',
      caller: 'Dr. Smith Office',
      number: '+1 (555) 234-5678',
      timestamp: 'Yesterday 3:45 PM',
      duration: '0:45',
      isNew: true,
      hasTranscription: true,
      transcription: 'This is a reminder about your appointment tomorrow at 2 PM with Dr. Smith for your annual physical. Please call if you need to reschedule. We\'re located at 123 Medical Plaza, Suite 200.',
      transcriptionConfidence: 95,
      emailSent: true,
      sentiment: 'neutral',
      priority: 'high',
      category: 'appointment',
      actionRequired: true,
      summary: 'Appointment reminder - Dr. Smith annual physical tomorrow 2 PM',
      keywords: ['appointment', 'reminder', 'annual physical', 'tomorrow', '2 PM']
    },
    {
      id: '3',
      caller: 'Mike Chen - Project Lead',
      number: '+1 (555) 789-0123',
      timestamp: 'Yesterday 11:30 AM',
      duration: '2:15',
      isNew: false,
      hasTranscription: true,
      transcription: 'Hey John, Mike here. Just wanted to touch base about the project timeline. The client wants to move the deadline up by a week, which is going to be tight. I need to know if your team can accommodate this change. Also, we might need additional resources. Let me know what you think and if you have any concerns. Talk soon!',
      transcriptionConfidence: 92,
      emailSent: true,
      sentiment: 'urgent',
      priority: 'high',
      category: 'business',
      actionRequired: true,
      summary: 'Urgent: Project timeline change - deadline moved up by 1 week, resource needs',
      keywords: ['project', 'deadline', 'timeline', 'urgent', 'resources', 'one week']
    },
    {
      id: '4',
      caller: 'Jennifer - Enterprise Sales',
      number: '+1 (555) 888-7777',
      timestamp: '2 days ago',
      duration: '3:45',
      isNew: false,
      hasTranscription: true,
      transcription: 'Good morning John, this is Jennifer from Enterprise Solutions. I understand you might be interested in upgrading your current telecommunication system. I have some exciting new packages that could save you up to 30% on your monthly costs while providing enhanced features like advanced call analytics, improved security, and better integration capabilities. I would love to schedule a 15-minute demo at your convenience to show you what we can offer. Please give me a call back at your convenience.',
      transcriptionConfidence: 89,
      emailSent: true,
      sentiment: 'positive',
      priority: 'normal',
      category: 'sales',
      actionRequired: false,
      summary: 'Sales call - telecom system upgrade, 30% savings, demo offer',
      keywords: ['upgrade', 'telecommunications', '30% savings', 'demo', 'enterprise solutions']
    },
    {
      id: '5',
      caller: 'Unknown Caller',
      number: '+1 (555) 999-8888',
      timestamp: '3 days ago',
      duration: '0:12',
      isNew: false,
      hasTranscription: false,
      emailSent: false,
      sentiment: 'neutral',
      priority: 'low',
      category: 'personal'
    }
  ]

  const filteredVoicemails = voicemails.filter(vm => {
    const matchesFilter = 
      filterType === 'all' || 
      (filterType === 'new' && vm.isNew) ||
      (filterType === 'transcribed' && vm.hasTranscription) ||
      (filterType === 'high_priority' && vm.priority === 'high')
    
    const matchesSearch = !searchTerm || 
      vm.caller.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vm.transcription?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vm.keywords?.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesFilter && matchesSearch
  })

  const newCount = voicemails.filter(vm => vm.isNew).length
  const highPriorityCount = voicemails.filter(vm => vm.priority === 'high').length
  const actionRequiredCount = voicemails.filter(vm => vm.actionRequired).length

  const getSentimentColor = (sentiment?: string) => {
    switch (sentiment) {
      case 'positive': return 'success'
      case 'urgent': return 'error'
      case 'negative': return 'warning'
      default: return 'info'
    }
  }

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'business': return 'briefcase'
      case 'appointment': return 'calendar'
      case 'sales': return 'trending-up'
      case 'support': return 'headphones'
      case 'personal': return 'user'
      default: return 'phone'
    }
  }

  const handleEmailSettingChange = (key: keyof EmailSettings, value: boolean | string) => {
    setEmailSettings(prev => ({ ...prev, [key]: value }))
  }

  const sendTestEmail = () => {
    console.log('Sending test email to:', emailSettings.emailAddress)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header with Smart Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-[var(--ds-space-4)]">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Smart Voicemail
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            AI-powered transcription and insights
          </p>
        </div>

        <Card className="p-[var(--ds-space-4)]">
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="w-10 h-10 bg-[var(--ds-color-intent-info)] rounded-full flex items-center justify-center">
              <Icon name="voicemail" size="md" className="text-white" />
            </div>
            <div>
              <p className="text-title-m text-[var(--ds-color-intent-info)]">{newCount}</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">New Messages</p>
            </div>
          </div>
        </Card>

        <Card className="p-[var(--ds-space-4)]">
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="w-10 h-10 bg-[var(--ds-color-intent-error)] rounded-full flex items-center justify-center">
              <Icon name="alert-circle" size="md" className="text-white" />
            </div>
            <div>
              <p className="text-title-m text-[var(--ds-color-intent-error)]">{highPriorityCount}</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">High Priority</p>
            </div>
          </div>
        </Card>

        <Card className="p-[var(--ds-space-4)]">
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="w-10 h-10 bg-[var(--ds-color-intent-warning)] rounded-full flex items-center justify-center">
              <Icon name="check-circle" size="md" className="text-white" />
            </div>
            <div>
              <p className="text-title-m text-[var(--ds-color-intent-warning)]">{actionRequiredCount}</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Need Action</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-[var(--ds-color-border-default)]">
        <nav className="-mb-px flex space-x-[var(--ds-space-8)]" role="tablist">
          {[
            { id: 'messages', label: 'Messages', count: voicemails.length },
            { id: 'transcription', label: 'Transcription Settings' },
            { id: 'email', label: 'Email Notifications' },
            { id: 'analytics', label: 'Analytics' }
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

      {/* Messages Tab */}
      {activeTab === 'messages' && (
        <div className="space-y-[var(--ds-space-4)]">
          {/* Filters and Search */}
          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center justify-between flex-wrap gap-[var(--ds-space-4)]">
              <div className="flex items-center space-x-[var(--ds-space-4)]">
                <div className="flex space-x-[var(--ds-space-2)]">
                  {([
                    { id: 'all', label: 'All Messages' },
                    { id: 'new', label: 'New' },
                    { id: 'transcribed', label: 'Transcribed' },
                    { id: 'high_priority', label: 'High Priority' }
                  ] as const).map((filter) => (
                    <Button
                      key={filter.id}
                      variant={filterType === filter.id ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setFilterType(filter.id)}
                    >
                      {filter.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <div className="relative">
                  <Icon 
                    name="search" 
                    size="md" 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--ds-color-text-muted)]" 
                  />
                  <input
                    type="text"
                    placeholder="Search messages, transcriptions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] w-80"
                  />
                </div>
                <Button variant="ghost" size="sm">
                  <Icon name="filter" size="sm" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Message List */}
          <div className="space-y-[var(--ds-space-3)]">
            {filteredVoicemails.map((vm) => (
              <Card 
                key={vm.id} 
                className={`p-[var(--ds-space-4)] cursor-pointer transition-colors ${
                  selectedMessage === vm.id ? 'border-[var(--ds-color-intent-primary)] bg-blue-50' : 'hover:bg-[var(--ds-color-bg-muted)]'
                }`}
                onClick={() => setSelectedMessage(selectedMessage === vm.id ? null : vm.id)}
              >
                <div className="flex items-start justify-between mb-[var(--ds-space-3)]">
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      {vm.isNew && (
                        <div className="w-2 h-2 bg-[var(--ds-color-intent-primary)] rounded-full" />
                      )}
                      <Icon name={getCategoryIcon(vm.category)} size="md" />
                    </div>
                    <div>
                      <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                        {vm.caller}
                      </h4>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {vm.number} • {vm.timestamp} • {vm.duration}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    {vm.emailSent && (
                      <Badge variant="info" size="sm">
                        <Icon name="mail" size="sm" className="mr-[var(--ds-space-1)]" />
                        Email Sent
                      </Badge>
                    )}
                    {vm.priority === 'high' && (
                      <Badge variant="error" size="sm">High Priority</Badge>
                    )}
                    {vm.actionRequired && (
                      <Badge variant="warning" size="sm">Action Required</Badge>
                    )}
                    {vm.sentiment && (
                      <Badge variant={getSentimentColor(vm.sentiment)} size="sm">
                        {vm.sentiment}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* AI Summary */}
                {vm.summary && (
                  <div className="mb-[var(--ds-space-3)]">
                    <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                      <Icon name="sparkles" size="sm" colorToken="ds-color-intent-info" />
                      <span className="text-body-s font-medium text-[var(--ds-color-intent-info)]">
                        AI Summary
                      </span>
                    </div>
                    <p className="text-body-s text-[var(--ds-color-text-primary)] bg-[var(--ds-color-bg-info-subtle)] p-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)]">
                      {vm.summary}
                    </p>
                  </div>
                )}

                {/* Keywords */}
                {vm.keywords && vm.keywords.length > 0 && (
                  <div className="mb-[var(--ds-space-3)]">
                    <div className="flex items-center space-x-[var(--ds-space-1)] flex-wrap">
                      <span className="text-body-xs text-[var(--ds-color-text-muted)]">Keywords:</span>
                      {vm.keywords.map((keyword, index) => (
                        <Badge key={index} variant="ghost" size="sm" className="text-body-xs">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Full Transcription (when expanded) */}
                {selectedMessage === vm.id && vm.hasTranscription && (
                  <div className="border-t border-[var(--ds-color-border-subtle)] pt-[var(--ds-space-3)] mt-[var(--ds-space-3)]">
                    <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                      <h5 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        Full Transcription
                      </h5>
                      {vm.transcriptionConfidence && (
                        <Badge variant="info" size="sm">
                          {vm.transcriptionConfidence}% confidence
                        </Badge>
                      )}
                    </div>
                    <p className="text-body-m text-[var(--ds-color-text-primary)] leading-relaxed">
                      {vm.transcription}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-between mt-[var(--ds-space-3)] pt-[var(--ds-space-3)] border-t border-[var(--ds-color-border-subtle)]">
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button variant="primary" size="sm">
                      <Icon name="play" size="sm" className="mr-[var(--ds-space-1)]" />
                      Play
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Icon name="phone" size="sm" className="mr-[var(--ds-space-1)]" />
                      Call Back
                    </Button>
                    {vm.hasTranscription && (
                      <Button variant="ghost" size="sm">
                        <Icon name="mail" size="sm" className="mr-[var(--ds-space-1)]" />
                        Forward Email
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button variant="ghost" size="sm">
                      <Icon name="download" size="sm" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Icon name="trash" size="sm" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredVoicemails.length === 0 && (
            <Card className="p-[var(--ds-space-12)] text-center">
              <div className="w-16 h-16 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-4)]">
                <Icon name="voicemail" size="lg" colorToken="ds-color-text-muted" />
              </div>
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                No messages found
              </h3>
              <p className="text-body-l text-[var(--ds-color-text-muted)]">
                {searchTerm ? `No messages match "${searchTerm}"` : 'No voicemails match your current filter'}
              </p>
            </Card>
          )}
        </div>
      )}

      {/* Email Settings Tab */}
      {activeTab === 'email' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <div>
                <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                  Email Transcription Settings
                </h3>
                <p className="text-body-m text-[var(--ds-color-text-muted)]">
                  Automatically receive voicemail transcriptions via email
                </p>
              </div>
              <button
                onClick={() => handleEmailSettingChange('enableEmail', !emailSettings.enableEmail)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  emailSettings.enableEmail ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    emailSettings.enableEmail ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="space-y-[var(--ds-space-4)]">
              {/* Email Address */}
              <div>
                <label htmlFor="email-address" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Email Address
                </label>
                <input
                  id="email-address"
                  type="email"
                  value={emailSettings.emailAddress}
                  onChange={(e) => handleEmailSettingChange('emailAddress', e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                  disabled={!emailSettings.enableEmail}
                />
              </div>

              {/* Notification Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
                {[
                  {
                    key: 'instantNotify' as keyof EmailSettings,
                    label: 'Instant Notifications',
                    description: 'Send email immediately when voicemail received'
                  },
                  {
                    key: 'dailyDigest' as keyof EmailSettings,
                    label: 'Daily Digest',
                    description: 'Daily summary of all voicemails'
                  },
                  {
                    key: 'transcriptionRequired' as keyof EmailSettings,
                    label: 'Transcription Required',
                    description: 'Only send emails for transcribed messages'
                  },
                  {
                    key: 'includeAudio' as keyof EmailSettings,
                    label: 'Include Audio Attachment',
                    description: 'Attach WAV file to email'
                  },
                  {
                    key: 'summaryOnly' as keyof EmailSettings,
                    label: 'Summary Only',
                    description: 'Send AI summary instead of full transcription'
                  },
                  {
                    key: 'highPriorityOnly' as keyof EmailSettings,
                    label: 'High Priority Only',
                    description: 'Only send emails for urgent messages'
                  }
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
                      onClick={() => handleEmailSettingChange(setting.key, !(emailSettings[setting.key] as boolean))}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        emailSettings[setting.key] && emailSettings.enableEmail 
                          ? 'bg-[var(--ds-color-intent-primary)]' 
                          : 'bg-[var(--ds-color-bg-muted)]'
                      }`}
                      disabled={!emailSettings.enableEmail}
                    >
                      <span
                        className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                          emailSettings[setting.key] && emailSettings.enableEmail ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-[var(--ds-space-2)] mt-[var(--ds-space-6)]">
              <Button 
                variant="secondary" 
                size="md" 
                onClick={sendTestEmail}
                disabled={!emailSettings.enableEmail}
              >
                <Icon name="mail" size="sm" className="mr-[var(--ds-space-1)]" />
                Send Test Email
              </Button>
              <Button variant="primary" size="md">
                Save Settings
              </Button>
            </div>
          </Card>

          {/* Email Preview */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Email Preview
            </h3>
            <div className="bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-4)] rounded-[var(--ds-radius-md)] text-body-s">
              <div className="space-y-[var(--ds-space-2)]">
                <p><strong>From:</strong> Business Voice System &lt;noreply@businessvoice.com&gt;</p>
                <p><strong>To:</strong> {emailSettings.emailAddress}</p>
                <p><strong>Subject:</strong> New Voicemail from Sarah Wilson - Marketing</p>
              </div>
              
              <hr className="my-[var(--ds-space-4)] border-[var(--ds-color-border-subtle)]" />
              
              <div className="space-y-[var(--ds-space-3)]">
                <h4 className="font-medium">Voicemail Details</h4>
                <ul className="space-y-[var(--ds-space-1)]">
                  <li>Caller: Sarah Wilson - Marketing</li>
                  <li>Number: +1 (555) 123-4567</li>
                  <li>Time: Today 2:30 PM</li>
                  <li>Duration: 1:23</li>
                  <li>Priority: High</li>
                </ul>
                
                {emailSettings.summaryOnly ? (
                  <div>
                    <h4 className="font-medium">AI Summary</h4>
                    <p>Marketing follow-up on campaign proposal - client feedback, budget adjustments needed by EOW</p>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-medium">Transcription (98% confidence)</h4>
                    <p>Hi John, this is Sarah from the marketing team. I wanted to follow up on the campaign proposal we discussed yesterday...</p>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-[var(--ds-space-6)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Transcription Rate
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-success)]">94.2%</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">+5.2% this month</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Avg Confidence
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">93.8%</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Industry avg: 87%</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Email Delivery Rate
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-success)]">99.1%</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">Excellent delivery</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Response Time
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-info)]">1.2h</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Avg time to respond</p>
            </Card>
          </div>

          {/* Charts Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Message Volume Trends
              </h3>
              <div className="h-64 bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                <p className="text-body-l text-[var(--ds-color-text-muted)]">
                  Chart: Daily voicemail volume over time
                </p>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Category Distribution
              </h3>
              <div className="h-64 bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                <p className="text-body-l text-[var(--ds-color-text-muted)]">
                  Chart: Business vs Personal vs Sales categories
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}