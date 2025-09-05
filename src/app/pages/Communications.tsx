import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Badge } from '../../ds/components/common/Badge'
import { Button } from '../../ds/components/common/Button'
import { Icon } from '../../ds/components/common/Icon'
import { 
  mockRecentCalls, 
  mockMessages, 
  mockVideoConferences,
  mockAgentPerformance,
  mockVoicemails,
  mockActiveCalls,
  mockExtensions,
  mockUnifiedCommunications,
  mockBeAnywhereDevices,
  mockConferencing
} from '../../core/data/mockData'

export const Communications: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calls' | 'messages' | 'voicemail' | 'video' | 'agents' | 'unified' | 'beanywhere' | 'conferencing'>('calls')

  const tabs = [
    { id: 'calls', label: 'Call Management' },
    { id: 'messages', label: 'Messages' },
    { id: 'voicemail', label: 'Voicemail' },
    { id: 'video', label: 'Video Conferences' },
    { id: 'unified', label: 'Unified Communications' },
    { id: 'beanywhere', label: 'Be Anywhere' },
    { id: 'conferencing', label: 'Audio Conferencing' },
    { id: 'agents', label: 'Agent Performance' }
  ]

  return (
    <div className="space-y-[var(--ds-space-6)]">
      <div>
        <h1 className="text-[var(--ds-font-size-4xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Communications Hub
        </h1>
        <p className="text-[var(--ds-color-text-muted)]">
          Manage calls, messages, video conferences, and agent performance
        </p>
      </div>

      {/* AI Communications Dashboard */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-4)]">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-body-l">AI</span>
          </div>
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              Communications Intelligence
            </h3>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              AI-powered insights across all communication channels
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center">
                <Icon name="MessageSquare" size="sm" />
              </div>
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Message Analysis
              </h4>
            </div>
            <div className="text-title-m text-blue-700 font-bold mb-[var(--ds-space-1)]">85%</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              Positive sentiment across channels
            </p>
            <Badge variant="success" size="sm">+12% this week</Badge>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                <Icon name="Clock" size="sm" />
              </div>
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Response Time
              </h4>
            </div>
            <div className="text-title-m text-green-700 font-bold mb-[var(--ds-space-1)]">2.3min</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              Average response time
            </p>
            <Badge variant="success" size="sm">35s faster</Badge>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className="w-8 h-8 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size="sm" />
              </div>
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Escalations
              </h4>
            </div>
            <div className="text-title-m text-orange-700 font-bold mb-[var(--ds-space-1)]">3</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              AI-detected issues today
            </p>
            <Badge variant="warning" size="sm">Needs attention</Badge>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-2)]">
              <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center">
                <Icon name="Users" size="sm" />
              </div>
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Team Performance
              </h4>
            </div>
            <div className="text-title-m text-purple-700 font-bold mb-[var(--ds-space-1)]">94%</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
              Customer satisfaction score
            </p>
            <Badge variant="success" size="sm">Above target</Badge>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="mt-[var(--ds-space-6)] p-[var(--ds-space-4)] bg-white rounded-[var(--ds-radius-md)] border border-[var(--ds-color-border-subtle)]">
          <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
            AI Recommendations
          </h4>
          <div className="space-y-[var(--ds-space-2)]">
            <div className="flex items-center space-x-[var(--ds-space-2)]">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Consider proactive outreach to 3 clients showing decreased engagement
              </p>
            </div>
            <div className="flex items-center space-x-[var(--ds-space-2)]">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Team training opportunity: Advanced conflict resolution techniques
              </p>
            </div>
            <div className="flex items-center space-x-[var(--ds-space-2)]">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                Peak call volume expected at 2-4 PM today - consider staff adjustment
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="border-b border-[var(--ds-color-border-default)]">
        <nav className="-mb-px flex space-x-[var(--ds-space-8)]" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-[var(--ds-space-3)] px-[var(--ds-space-1)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[var(--ds-color-intent-primary)] text-[var(--ds-color-intent-primary)]'
                  : 'border-transparent text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] hover:border-[var(--ds-color-border-default)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div role="tabpanel">
        {activeTab === 'calls' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                Call Management
              </h2>
              <Button variant="primary" size="sm">
                Start New Call
              </Button>
            </div>
            
            {/* Live Call Panel */}
            <Card className="p-[var(--ds-space-6)] bg-green-50 border border-green-200">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[var(--ds-font-size-lg)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                    Live Call - Innovation Labs
                  </span>
                  <Badge variant="success" size="sm">2:15 Active</Badge>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Badge variant="success" size="sm">
                    <Icon name="smile" size="sm" className="mr-[var(--ds-space-1)]" />
                    Positive
                  </Badge>
                  <Badge variant="info" size="sm">
                    <Icon name="volume-2" size="sm" className="mr-[var(--ds-space-1)]" />
                    Clear Audio
                  </Badge>
                  <Button variant="secondary" size="sm">End Call</Button>
                </div>
              </div>
              <div className="bg-white p-[var(--ds-space-4)] rounded-[var(--ds-radius-md)] border">
                <h4 className="text-[var(--ds-font-size-xl)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Live Transcription
                </h4>
                <div className="space-y-[var(--ds-space-2)] text-[var(--ds-font-size-sm)]">
                  <p><span className="font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">Customer:</span> <span className="text-[var(--ds-color-text-muted)]">I'm having issues with my phone system setup...</span></p>
                  <p><span className="font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">Agent:</span> <span className="text-[var(--ds-color-text-muted)]">I understand your concern. Let me help you troubleshoot that right away.</span> <Badge variant="success" size="sm">95% confidence</Badge></p>
                  <div className="flex items-center space-x-[var(--ds-space-2)] text-[var(--ds-color-text-muted)]">
                    <div className="w-[var(--ds-space-2)] h-[var(--ds-space-2)] bg-[var(--ds-color-intent-primary)] rounded-full animate-pulse" />
                    <span>Transcribing...</span>
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Active Calls - One-Touch Hold/Transfer */}
            <Card className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <h3 className="text-title-m text-[var(--ds-color-text-primary)]">
                  Active Calls
                </h3>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Badge variant="info" size="sm">{mockActiveCalls.length} Active</Badge>
                  <Button variant="secondary" size="sm">
                    Extension Directory
                  </Button>
                </div>
              </div>
              
              <div className="space-y-[var(--ds-space-4)]">
                {mockActiveCalls.map((call) => (
                  <div key={call.id} className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                    <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <div className="flex items-center space-x-[var(--ds-space-2)]">
                          <div className={`w-[var(--ds-space-3)] h-[var(--ds-space-3)] rounded-full ${
                            call.onHold ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'
                          }`} />
                          <span className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                            {call.caller}
                          </span>
                        </div>
                        {call.company && (
                          <Badge variant="ghost" size="sm">{call.company}</Badge>
                        )}
                        <Badge variant={
                          call.priority === 'high' ? 'error' : 
                          call.priority === 'medium' ? 'warning' : 'ghost'
                        } size="sm">
                          {call.priority}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-[var(--ds-space-2)] text-body-s text-[var(--ds-color-text-muted)]">
                        <span>{call.duration}</span>
                        <span>•</span>
                        <span>Ext {call.agentExtension}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">
                          {call.assignedAgent}
                        </span>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">•</span>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">
                          {call.callerNumber}
                        </span>
                        {call.onHold && (
                          <>
                            <span className="text-body-s text-[var(--ds-color-text-muted)]">•</span>
                            <Badge variant="warning" size="sm">On Hold</Badge>
                          </>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        {/* Hold Button */}
                        <Button 
                          variant={call.onHold ? "warning" : "secondary"} 
                          size="sm"
                          disabled={!call.canHold}
                        >
                          {call.onHold ? 'Resume' : 'Hold'}
                        </Button>
                        
                        {/* Transfer Button with Dropdown */}
                        <div className="relative">
                          <Button 
                            variant="secondary" 
                            size="sm"
                            disabled={!call.canTransfer}
                          >
                            Transfer ▼
                          </Button>
                        </div>
                        
                        {/* Quick Transfer Buttons */}
                        <div className="flex items-center space-x-[var(--ds-space-1)]">
                          {mockExtensions
                            .filter(ext => ext.canReceiveTransfers)
                            .slice(0, 3)
                            .map(ext => (
                              <Button
                                key={ext.extension}
                                variant="ghost"
                                size="sm"
                                className="text-body-xs px-[var(--ds-space-2)]"
                                title={`Transfer to ${ext.agent} (${ext.extension})`}
                              >
                                {ext.extension}
                              </Button>
                            ))}
                        </div>
                        
                        <Button variant="error" size="sm">
                          End Call
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Extension Directory */}
              <div className="mt-[var(--ds-space-6)] pt-[var(--ds-space-6)] border-t border-[var(--ds-color-border-default)]">
                <h4 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                  Extension Directory
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--ds-space-3)]">
                  {mockExtensions.map(ext => (
                    <div 
                      key={ext.extension}
                      className={`p-[var(--ds-space-3)] rounded-[var(--ds-radius-sm)] border ${
                        ext.canReceiveTransfers 
                          ? 'border-[var(--ds-color-border-default)] bg-white hover:bg-[var(--ds-color-bg-muted)] cursor-pointer' 
                          : 'border-[var(--ds-color-border-subtle)] bg-[var(--ds-color-bg-subtle)] opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-[var(--ds-space-1)]">
                        <span className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                          {ext.extension}
                        </span>
                        <div className={`w-[var(--ds-space-2)] h-[var(--ds-space-2)] rounded-full ${
                          ext.status === 'available' ? 'bg-green-500' :
                          ext.status === 'busy' ? 'bg-red-500' : 'bg-gray-400'
                        }`} />
                      </div>
                      <p className="text-body-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                        {ext.agent}
                      </p>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                        {ext.department} • {ext.location}
                      </p>
                      {ext.skills && ext.skills.length > 0 && (
                        <div className="flex flex-wrap gap-[var(--ds-space-1)] mt-[var(--ds-space-2)]">
                          {ext.skills.slice(0, 2).map(skill => (
                            <Badge key={skill} variant="ghost" size="sm" className="text-body-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
            
            <Card className="p-[var(--ds-space-6)]">
              <div className="space-y-[var(--ds-space-4)]">
                {mockRecentCalls.map((call) => (
                  <div key={call.id} className="flex items-center justify-between py-[var(--ds-space-3)] border-b border-[var(--ds-color-border-subtle)] last:border-b-0">
                    <div className="flex items-center space-x-[var(--ds-space-4)]">
                      <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-bg-canvas)] rounded-full flex items-center justify-center">
                        <div className="w-[var(--ds-space-6)] h-[var(--ds-space-6)] bg-[var(--ds-color-intent-primary)] rounded-full" />
                      </div>
                      <div>
                        <p className="text-[var(--ds-font-size-md)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                          {call.customer}
                        </p>
                        <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                          {call.type} call • {call.timestamp}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                        {call.duration}
                      </span>
                      <Badge 
                        variant={
                          call.status === 'completed' ? 'success' : 
                          call.status === 'ongoing' ? 'warning' : 'error'
                        }
                        size="sm"
                      >
                        {call.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                Messages
              </h2>
              <Button variant="primary" size="sm">
                New Message
              </Button>
            </div>
            
            <Card className="p-[var(--ds-space-6)]">
              <div className="space-y-[var(--ds-space-4)]">
                {mockMessages.map((message) => (
                  <div key={message.id} className="flex items-start space-x-[var(--ds-space-4)] py-[var(--ds-space-3)] border-b border-[var(--ds-color-border-subtle)] last:border-b-0">
                    <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center text-white text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)]">
                      {message.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-[var(--ds-space-1)]">
                        <p className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                          {message.from}
                        </p>
                        <div className="flex items-center space-x-[var(--ds-space-2)]">
                          {message.unread && (
                            <div className="w-[var(--ds-space-2)] h-[var(--ds-space-2)] bg-[var(--ds-color-intent-primary)] rounded-full" />
                          )}
                          <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                            {message.timestamp}
                          </span>
                        </div>
                      </div>
                      <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                        {message.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'voicemail' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-title-l text-[var(--ds-color-text-primary)]">
                  Voicemail & Transcriptions
                </h2>
                <p className="text-body-m text-[var(--ds-color-text-muted)] mt-[var(--ds-space-1)]">
                  AI-powered transcriptions with email delivery
                </p>
              </div>
              <div className="flex items-center space-x-[var(--ds-space-3)]">
                <Badge variant="info" size="sm">
                  {mockVoicemails.filter(vm => vm.isNew).length} New
                </Badge>
                <Button variant="ghost" size="sm">
                  Settings
                </Button>
                <Button variant="primary" size="sm">
                  Listen All
                </Button>
              </div>
            </div>
            
            {/* Voicemail Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)] mb-[var(--ds-space-6)]">
              <Card className="p-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                    <div className="w-[var(--ds-space-5)] h-[var(--ds-space-5)] bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-title-s text-[var(--ds-color-text-primary)]">{mockVoicemails.length}</p>
                    <p className="text-label-m text-[var(--ds-color-text-muted)]">Total Messages</p>
                  </div>
                </div>
              </Card>
              <Card className="p-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-status-positive)] rounded-full flex items-center justify-center">
                    <div className="w-[var(--ds-space-5)] h-[var(--ds-space-5)] bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-title-s text-[var(--ds-color-text-primary)]">{mockVoicemails.filter(vm => vm.hasTranscription && vm.transcription.confidence > 90).length}</p>
                    <p className="text-label-m text-[var(--ds-color-text-muted)]">High Quality Transcriptions</p>
                  </div>
                </div>
              </Card>
              <Card className="p-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-status-warning)] rounded-full flex items-center justify-center">
                    <div className="w-[var(--ds-space-5)] h-[var(--ds-space-5)] bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-title-s text-[var(--ds-color-text-primary)]">{mockVoicemails.filter(vm => vm.hasEmailSent).length}</p>
                    <p className="text-label-m text-[var(--ds-color-text-muted)]">Email Notifications Sent</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Voicemail List */}
            <Card className="p-[var(--ds-space-6)]">
              <div className="space-y-[var(--ds-space-6)]">
                {mockVoicemails.map((voicemail) => (
                  <div key={voicemail.id} className={`border rounded-[var(--ds-radius-lg)] p-[var(--ds-space-5)] transition-all hover:border-[var(--ds-color-intent-primary)] ${
                    voicemail.isNew ? 'border-[var(--ds-color-intent-primary)] bg-[var(--ds-color-bg-canvas)]' : 'border-[var(--ds-color-border-default)]'
                  }`}>
                    {/* Voicemail Header */}
                    <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                      <div className="flex items-start space-x-[var(--ds-space-4)]">
                        <div className={`w-[var(--ds-space-12)] h-[var(--ds-space-12)] rounded-full flex items-center justify-center text-white font-medium ${
                          voicemail.priority === 'high' ? 'bg-[var(--ds-color-status-negative)]' :
                          voicemail.priority === 'medium' ? 'bg-[var(--ds-color-status-warning)]' :
                          'bg-[var(--ds-color-intent-primary)]'
                        }`}>
                          {voicemail.caller.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-1)]">
                            <h4 className="text-title-s text-[var(--ds-color-text-primary)]">
                              {voicemail.caller}
                            </h4>
                            {voicemail.isNew && (
                              <Badge variant="primary" size="sm">New</Badge>
                            )}
                            <Badge 
                              variant={
                                voicemail.priority === 'high' ? 'danger' :
                                voicemail.priority === 'medium' ? 'warning' : 'default'
                              } 
                              size="sm"
                            >
                              {voicemail.priority} priority
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-[var(--ds-space-4)] text-body-m text-[var(--ds-color-text-muted)]">
                            <span>{voicemail.callerNumber}</span>
                            {voicemail.company && <span>• {voicemail.company}</span>}
                            <span>• {new Date(voicemail.timestamp).toLocaleDateString()} {new Date(voicemail.timestamp).toLocaleTimeString()}</span>
                            <span>• {voicemail.duration}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <Button variant="ghost" size="sm">
                          Play
                        </Button>
                        <Button variant="ghost" size="sm">
                          Download
                        </Button>
                        <Button variant="ghost" size="sm">
                          Delete
                        </Button>
                      </div>
                    </div>

                    {/* Transcription Section */}
                    {voicemail.hasTranscription && voicemail.transcription.confidence > 0 && (
                      <div className="space-y-[var(--ds-space-4)]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-[var(--ds-space-3)]">
                            <h5 className="text-label-l text-[var(--ds-color-text-primary)]">AI Transcription</h5>
                            <Badge 
                              variant={voicemail.transcription.confidence >= 95 ? 'success' : voicemail.transcription.confidence >= 85 ? 'info' : 'warning'} 
                              size="sm"
                            >
                              {voicemail.transcription.confidence}% confidence
                            </Badge>
                            {voicemail.transcription.sentiment !== 'unknown' && (
                              <Badge 
                                variant={
                                  voicemail.transcription.sentiment.includes('positive') ? 'success' :
                                  voicemail.transcription.sentiment === 'frustrated' ? 'danger' : 'info'
                                } 
                                size="sm"
                              >
                                {voicemail.transcription.sentiment}
                              </Badge>
                            )}
                          </div>
                          {voicemail.transcription.urgency && voicemail.transcription.urgency !== 'unknown' && (
                            <Badge 
                              variant={
                                voicemail.transcription.urgency === 'critical' ? 'danger' :
                                voicemail.transcription.urgency === 'high' ? 'warning' : 'info'
                              } 
                              size="sm"
                            >
                              {voicemail.transcription.urgency} urgency
                            </Badge>
                          )}
                        </div>
                        
                        <div className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                          <p className="text-body-l text-[var(--ds-color-text-primary)] leading-relaxed">
                            {voicemail.transcription.text}
                          </p>
                        </div>
                        
                        {voicemail.transcription.keywords.length > 0 && (
                          <div className="flex items-center space-x-[var(--ds-space-2)]">
                            <span className="text-label-m text-[var(--ds-color-text-muted)]">Keywords:</span>
                            <div className="flex flex-wrap gap-[var(--ds-space-2)]">
                              {voicemail.transcription.keywords.map((keyword, idx) => (
                                <Badge key={idx} variant="secondary" size="sm">
                                  {keyword}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {!voicemail.hasTranscription || voicemail.transcription.confidence === 0 && (
                      <div className="bg-[var(--ds-color-bg-warning)] border border-[var(--ds-color-border-warning)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-3)]">
                        <p className="text-body-m text-[var(--ds-color-status-warning)] flex items-center">
                          <Icon name="alert-triangle" size="sm" className="mr-[var(--ds-space-1)]" />
                          Transcription unavailable - audio quality too low for AI processing
                        </p>
                      </div>
                    )}

                    {/* Email Notification Status */}
                    {voicemail.hasEmailSent && voicemail.emailSent && (
                      <div className="mt-[var(--ds-space-4)] pt-[var(--ds-space-4)] border-t border-[var(--ds-color-border-subtle)]">
                        <div className="flex items-center space-x-[var(--ds-space-3)]">
                          <Badge variant="success" size="sm">Email Sent</Badge>
                          <span className="text-body-s text-[var(--ds-color-text-muted)]">
                            to {voicemail.emailSent.to} • {new Date(voicemail.emailSent.sentAt).toLocaleString()}
                          </span>
                          <Button variant="ghost" size="sm">
                            Resend Email
                          </Button>
                        </div>
                        <p className="text-body-s text-[var(--ds-color-text-muted)] mt-[var(--ds-space-1)]">
                          Subject: {voicemail.emailSent.subject}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'video' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                Video Conferences
              </h2>
              <Button variant="primary" size="sm">
                Schedule Meeting
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--ds-space-4)]">
              {mockVideoConferences.map((conference) => (
                <Card key={conference.id} className="p-[var(--ds-space-6)]">
                  <div className="space-y-[var(--ds-space-4)]">
                    <div>
                      <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                        {conference.title}
                      </h3>
                      <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                        Host: {conference.host}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                          {conference.participants} participants
                        </p>
                        <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                          Duration: {conference.duration}
                        </p>
                      </div>
                      <Badge 
                        variant={
                          conference.status === 'live' ? 'success' : 
                          conference.status === 'scheduled' ? 'warning' : 'default'
                        }
                        size="sm"
                      >
                        {conference.status}
                      </Badge>
                    </div>
                    <Button 
                      variant={conference.status === 'live' ? 'primary' : 'secondary'} 
                      size="sm" 
                      className="w-full"
                    >
                      {conference.status === 'live' ? 'Join Meeting' : 
                       conference.status === 'scheduled' ? 'View Details' : 'View Recording'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'beanywhere' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-title-l text-[var(--ds-color-text-primary)]">
                Be Anywhere - Multi-Device Calling
              </h2>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <Badge variant="success" size="sm">
                  {mockBeAnywhereDevices.userDevices.filter(d => d.status === 'online').length} Online
                </Badge>
                <Button variant="secondary" size="sm">
                  Add Device
                </Button>
              </div>
            </div>

            {/* Active Call with Device Options */}
            {mockBeAnywhereDevices.activeCallSessions.length > 0 && (
              <Card className="p-[var(--ds-space-6)] bg-green-50 border border-green-200">
                {mockBeAnywhereDevices.activeCallSessions.map((call) => (
                  <div key={call.id}>
                    <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-green-500 rounded-full animate-pulse" />
                        <div>
                          <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                            Active Call - {call.caller}
                          </h3>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">
                            {call.callerNumber} • {call.duration}
                          </p>
                        </div>
                        <Badge variant="success" size="sm">{call.callQuality}</Badge>
                      </div>
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <Button variant="warning" size="sm">Park Call</Button>
                        <Button variant="error" size="sm">End Call</Button>
                      </div>
                    </div>

                    <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                      <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                        Move Call To Device
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-3)]">
                        {mockBeAnywhereDevices.userDevices
                          .filter(device => call.availableDevices.includes(device.id) || device.id === call.currentDevice)
                          .map(device => (
                            <div
                              key={device.id}
                              className={`p-[var(--ds-space-3)] rounded-[var(--ds-radius-sm)] border cursor-pointer transition-colors ${
                                device.id === call.currentDevice
                                  ? 'border-green-500 bg-green-50'
                                  : device.status === 'online'
                                  ? 'border-[var(--ds-color-border-default)] hover:border-[var(--ds-color-intent-primary)] hover:bg-[var(--ds-color-bg-muted)]'
                                  : 'border-[var(--ds-color-border-subtle)] bg-[var(--ds-color-bg-subtle)] opacity-50'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                                <div className="flex items-center space-x-[var(--ds-space-2)]">
                                  {/* Device Type Icons */}
                                  {device.type === 'desk_phone' && (
                                    <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-blue-500 rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                                      <span className="text-white font-semibold text-body-s">📞</span>
                                    </div>
                                  )}
                                  {device.type === 'mobile_app' && (
                                    <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-green-500 rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                                      <span className="text-white font-semibold text-body-s">📱</span>
                                    </div>
                                  )}
                                  {device.type === 'desktop_app' && (
                                    <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-purple-500 rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                                      <span className="text-white font-semibold text-body-s">💻</span>
                                    </div>
                                  )}
                                  {device.type === 'web_browser' && (
                                    <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-orange-500 rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                                      <span className="text-white font-semibold text-body-s">🌐</span>
                                    </div>
                                  )}
                                  <div className={`w-[var(--ds-space-2)] h-[var(--ds-space-2)] rounded-full ${
                                    device.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                                  }`} />
                                </div>
                                {device.id === call.currentDevice && (
                                  <Badge variant="success" size="sm">Current</Badge>
                                )}
                              </div>
                              <h5 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                                {device.name}
                              </h5>
                              <p className="text-body-xs text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
                                {device.location}
                              </p>
                              <div className="flex items-center justify-between text-body-xs">
                                <span className="text-[var(--ds-color-text-muted)]">Quality:</span>
                                <Badge
                                  variant={
                                    device.networkInfo.quality === 'excellent' ? 'success' :
                                    device.networkInfo.quality === 'good' ? 'info' :
                                    device.networkInfo.quality === 'fair' ? 'warning' : 'error'
                                  }
                                  size="sm"
                                >
                                  {device.networkInfo.quality}
                                </Badge>
                              </div>
                              {device.id !== call.currentDevice && device.status === 'online' && (
                                <Button variant="ghost" size="sm" className="w-full mt-[var(--ds-space-2)]">
                                  Move Here
                                </Button>
                              )}
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Call History */}
                    <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                      <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                        Call Movement History
                      </h4>
                      <div className="space-y-[var(--ds-space-2)]">
                        {call.callHistory.map((history, index) => (
                          <div key={index} className="flex items-center space-x-[var(--ds-space-3)] text-body-s">
                            <div className="w-[var(--ds-space-4)] h-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-full flex-shrink-0" />
                            <div className="flex-1">
                              <span className="text-[var(--ds-color-text-primary)]">
                                {history.action.replace(/_/g, ' ')} {mockBeAnywhereDevices.userDevices.find(d => d.id === history.device)?.name}
                              </span>
                              <span className="text-[var(--ds-color-text-muted)] ml-[var(--ds-space-2)]">
                                {new Date(history.timestamp).toLocaleTimeString()}
                                {history.duration && ` • ${history.duration}`}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
            )}

            {/* Device Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--ds-space-6)]">
              {/* Device List */}
              <div className="lg:col-span-2">
                <Card className="p-[var(--ds-space-6)]">
                  <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                    My Devices
                  </h3>
                  
                  <div className="space-y-[var(--ds-space-4)]">
                    {mockBeAnywhereDevices.userDevices.map((device) => (
                      <div key={device.id} className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                        <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                          <div className="flex items-center space-x-[var(--ds-space-3)]">
                            {/* Device Icons */}
                            {device.type === 'desk_phone' && (
                              <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-blue-500 rounded-[var(--ds-radius-md)] flex items-center justify-center">
                                <span className="text-white text-title-xs">📞</span>
                              </div>
                            )}
                            {device.type === 'mobile_app' && (
                              <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-green-500 rounded-[var(--ds-radius-md)] flex items-center justify-center">
                                <span className="text-white text-title-xs">📱</span>
                              </div>
                            )}
                            {device.type === 'desktop_app' && (
                              <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-purple-500 rounded-[var(--ds-radius-md)] flex items-center justify-center">
                                <span className="text-white text-title-xs">💻</span>
                              </div>
                            )}
                            {device.type === 'web_browser' && (
                              <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-orange-500 rounded-[var(--ds-radius-md)] flex items-center justify-center">
                                <span className="text-white text-title-xs">🌐</span>
                              </div>
                            )}
                            {device.type === 'conference_phone' && (
                              <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-gray-500 rounded-[var(--ds-radius-md)] flex items-center justify-center">
                                <span className="text-white text-title-xs">🎙️</span>
                              </div>
                            )}
                            <div>
                              <div className="flex items-center space-x-[var(--ds-space-2)]">
                                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                                  {device.name}
                                </h4>
                                {device.isPrimary && <Badge variant="info" size="sm">Primary</Badge>}
                                {device.currentCall && <Badge variant="warning" size="sm">In Call</Badge>}
                              </div>
                              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                                {device.model} • {device.location}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-[var(--ds-space-2)]">
                            <Badge
                              variant={device.status === 'online' ? 'success' : 'error'}
                              size="sm"
                            >
                              {device.status}
                            </Badge>
                            <Button variant="ghost" size="sm">Settings</Button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-3)] mb-[var(--ds-space-3)]">
                          <div className="text-center">
                            <p className="text-body-xs text-[var(--ds-color-text-muted)]">Signal</p>
                            <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                              {device.networkInfo.signalStrength}%
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-body-xs text-[var(--ds-color-text-muted)]">Quality</p>
                            <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                              {device.networkInfo.quality}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-body-xs text-[var(--ds-color-text-muted)]">IP Address</p>
                            <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                              {device.networkInfo.ipAddress}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-body-xs text-[var(--ds-color-text-muted)]">Last Active</p>
                            <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                              {new Date(device.lastActivity).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-[var(--ds-space-1)]">
                          {device.capabilities.map(capability => (
                            <Badge key={capability} variant="ghost" size="sm" className="text-body-xs">
                              {capability.replace(/_/g, ' ')}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Settings & Activity Panel */}
              <div className="space-y-[var(--ds-space-4)]">
                {/* Device Preferences */}
                <Card className="p-[var(--ds-space-4)]">
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Preferences
                  </h4>
                  <div className="space-y-[var(--ds-space-3)]">
                    <div className="flex items-center justify-between">
                      <span className="text-body-s text-[var(--ds-color-text-primary)]">Simultaneous Ring</span>
                      <Badge variant={mockBeAnywhereDevices.devicePreferences.simultaneousRing.enabled ? 'success' : 'ghost'} size="sm">
                        {mockBeAnywhereDevices.devicePreferences.simultaneousRing.enabled ? 'On' : 'Off'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-s text-[var(--ds-color-text-primary)]">Auto Answer</span>
                      <Badge variant={mockBeAnywhereDevices.devicePreferences.autoAnswer.enabled ? 'success' : 'ghost'} size="sm">
                        {mockBeAnywhereDevices.devicePreferences.autoAnswer.enabled ? 'On' : 'Off'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-s text-[var(--ds-color-text-primary)]">Call Parking</span>
                      <Badge variant={mockBeAnywhereDevices.devicePreferences.callParking.enabled ? 'success' : 'ghost'} size="sm">
                        {mockBeAnywhereDevices.devicePreferences.callParking.enabled ? 'On' : 'Off'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-body-s text-[var(--ds-color-text-primary)]">Presence Sync</span>
                      <Badge variant={mockBeAnywhereDevices.devicePreferences.presenceSync.enabled ? 'success' : 'ghost'} size="sm">
                        {mockBeAnywhereDevices.devicePreferences.presenceSync.enabled ? 'On' : 'Off'}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full mt-[var(--ds-space-3)]">
                    Edit Preferences
                  </Button>
                </Card>

                {/* Recent Activity */}
                <Card className="p-[var(--ds-space-4)]">
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Recent Activity
                  </h4>
                  <div className="space-y-[var(--ds-space-3)]">
                    {mockBeAnywhereDevices.recentDeviceActivity.slice(0, 4).map((activity, index) => (
                      <div key={index} className="flex items-start space-x-[var(--ds-space-2)]">
                        <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-[var(--ds-color-intent-primary)] rounded-full flex-shrink-0 mt-[var(--ds-space-1)]" />
                        <div className="flex-1">
                          <p className="text-body-xs font-medium text-[var(--ds-color-text-primary)]">
                            {activity.details}
                          </p>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            {mockBeAnywhereDevices.userDevices.find(d => d.id === activity.deviceId)?.name} • {activity.location}
                          </p>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            {new Date(activity.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Network Status */}
                <Card className="p-[var(--ds-space-4)]">
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Network Status
                  </h4>
                  <div className="space-y-[var(--ds-space-2)]">
                    <div className="flex items-center justify-between">
                      <span className="text-body-s text-[var(--ds-color-text-primary)]">Overall</span>
                      <Badge
                        variant={
                          mockBeAnywhereDevices.networkStatus.overall === 'excellent' ? 'success' :
                          mockBeAnywhereDevices.networkStatus.overall === 'good' ? 'info' : 'warning'
                        }
                        size="sm"
                      >
                        {mockBeAnywhereDevices.networkStatus.overall}
                      </Badge>
                    </div>
                    {Object.entries(mockBeAnywhereDevices.networkStatus.devices).map(([deviceId, stats]) => {
                      const device = mockBeAnywhereDevices.userDevices.find(d => d.id === deviceId);
                      return device?.status === 'online' ? (
                        <div key={deviceId} className="text-body-xs">
                          <div className="flex items-center justify-between mb-[var(--ds-space-1)]">
                            <span className="text-[var(--ds-color-text-muted)]">{device?.name}</span>
                            <span className="text-[var(--ds-color-text-primary)]">{stats.latency}</span>
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'conferencing' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-title-l text-[var(--ds-color-text-primary)]">
                Audio Conferencing & Screen Sharing
              </h2>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <Badge variant="success" size="sm">
                  {mockConferencing.conferencingMetrics.totalActiveConferences} Active
                </Badge>
                <Button variant="primary" size="sm">
                  Start Conference
                </Button>
              </div>
            </div>

            {/* Active Conferences */}
            <div className="space-y-[var(--ds-space-4)]">
              {mockConferencing.activeConferences.map((conference) => (
                <Card key={conference.id} className="p-[var(--ds-space-6)] bg-green-50 border border-green-200">
                  <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-green-500 rounded-full animate-pulse" />
                      <div>
                        <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                          {conference.title}
                        </h3>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Hosted by {conference.organizer} • {conference.duration}
                        </p>
                      </div>
                      <Badge variant="success" size="sm">{conference.type}</Badge>
                      {conference.features.recording.isRecording && (
                        <Badge variant="error" size="sm">🔴 Recording</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <Button variant="primary" size="sm">Join Conference</Button>
                      <Button variant="ghost" size="sm">Settings</Button>
                    </div>
                  </div>

                  {/* Participants & Screen Share */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)] mb-[var(--ds-space-4)]">
                    {/* Participants */}
                    <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                      <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                        Participants ({conference.participants.length})
                      </h4>
                      <div className="space-y-[var(--ds-space-3)]">
                        {conference.participants.map((participant) => (
                          <div key={participant.id} className="flex items-center justify-between">
                            <div className="flex items-center space-x-[var(--ds-space-3)]">
                              <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                                <span className="text-white font-medium text-body-s">
                                  {participant.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                                  {participant.name}
                                  {participant.role === 'host' && ' (Host)'}
                                  {participant.role === 'presenter' && ' (Presenter)'}
                                </p>
                                <div className="flex items-center space-x-[var(--ds-space-2)]">
                                  <span className="text-body-xs text-[var(--ds-color-text-muted)]">
                                    {participant.device.replace(/_/g, ' ')}
                                  </span>
                                  {participant.isScreenSharing && (
                                    <Badge variant="info" size="sm" className="text-body-xs">
                                      Sharing: {participant.screenShareApp}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-[var(--ds-space-1)]">
                              <div className={`w-[var(--ds-space-4)] h-[var(--ds-space-4)] rounded-[var(--ds-radius-sm)] flex items-center justify-center ${
                                participant.isMuted ? 'bg-red-100' : 'bg-green-100'
                              }`}>
                                <span className="text-body-xs">
                                  {participant.isMuted ? '🔇' : '🎤'}
                                </span>
                              </div>
                              <div className={`w-[var(--ds-space-4)] h-[var(--ds-space-4)] rounded-[var(--ds-radius-sm)] flex items-center justify-center ${
                                participant.isVideoOn ? 'bg-blue-100' : 'bg-gray-100'
                              }`}>
                                <span className="text-body-xs">
                                  {participant.isVideoOn ? '📹' : '📷'}
                                </span>
                              </div>
                              <Badge
                                variant={
                                  participant.status === 'speaking' ? 'success' :
                                  participant.status === 'presenting' ? 'warning' : 'ghost'
                                }
                                size="sm"
                              >
                                {participant.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {conference.features.waitingRoom.waitingCount > 0 && (
                        <div className="mt-[var(--ds-space-4)] pt-[var(--ds-space-4)] border-t border-[var(--ds-color-border-default)]">
                          <div className="flex items-center justify-between">
                            <span className="text-body-s text-[var(--ds-color-text-muted)]">
                              Waiting Room ({conference.features.waitingRoom.waitingCount})
                            </span>
                            <Button variant="ghost" size="sm">Admit All</Button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Screen Share & Features */}
                    <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                      <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                        Active Features
                      </h4>
                      
                      {/* Screen Share Status */}
                      {conference.features.screenShare.enabled && conference.features.screenShare.activeSharer && (
                        <div className="mb-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-blue-50 rounded-[var(--ds-radius-sm)] border border-blue-200">
                          <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                            <h5 className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                              🖥️ Screen Share Active
                            </h5>
                            <Badge variant="info" size="sm">
                              {conference.features.screenShare.shareType}
                            </Badge>
                          </div>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            {mockConferencing.screenShareSessions
                              .find(s => s.conferenceId === conference.id)?.sharer.name} is sharing: 
                            <strong> {conference.features.screenShare.shareApp}</strong>
                          </p>
                          <div className="flex items-center space-x-[var(--ds-space-2)] mt-[var(--ds-space-2)]">
                            <Button variant="ghost" size="sm">Request Control</Button>
                            <Button variant="ghost" size="sm">Annotate</Button>
                          </div>
                        </div>
                      )}

                      {/* Recording Status */}
                      {conference.features.recording.isRecording && (
                        <div className="mb-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-red-50 rounded-[var(--ds-radius-sm)] border border-red-200">
                          <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                            <h5 className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                              🔴 Recording in Progress
                            </h5>
                            <Badge variant="error" size="sm">
                              {mockConferencing.recordingSessions
                                .find(r => r.conferenceId === conference.id)?.quality}
                            </Badge>
                          </div>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            Started: {new Date(conference.features.recording.startTime).toLocaleTimeString()}
                            <br />
                            Size: {mockConferencing.recordingSessions
                              .find(r => r.conferenceId === conference.id)?.fileSize}
                          </p>
                          <div className="flex items-center space-x-[var(--ds-space-2)] mt-[var(--ds-space-2)]">
                            <Button variant="ghost" size="sm">Pause Recording</Button>
                            <Button variant="error" size="sm">Stop Recording</Button>
                          </div>
                        </div>
                      )}

                      {/* Chat Status */}
                      {conference.features.chat.enabled && (
                        <div className="mb-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-gray-50 rounded-[var(--ds-radius-sm)]">
                          <div className="flex items-center justify-between mb-[var(--ds-space-2)]">
                            <h5 className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                              💬 Conference Chat
                            </h5>
                            <Badge variant="ghost" size="sm">
                              {conference.features.chat.messageCount} messages
                            </Badge>
                          </div>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            <strong>{conference.features.chat.lastMessage.from}:</strong> {conference.features.chat.lastMessage.text}
                          </p>
                          <Button variant="ghost" size="sm" className="mt-[var(--ds-space-2)]">
                            Open Chat
                          </Button>
                        </div>
                      )}

                      {/* Conference Controls */}
                      <div className="space-y-[var(--ds-space-2)]">
                        <h5 className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                          Host Controls
                        </h5>
                        <div className="grid grid-cols-2 gap-[var(--ds-space-2)]">
                          <Button variant="ghost" size="sm">Mute All</Button>
                          <Button variant="ghost" size="sm">Start Recording</Button>
                          <Button variant="ghost" size="sm">Share Screen</Button>
                          <Button variant="ghost" size="sm">Lock Meeting</Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Conference Details */}
                  <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
                      <div>
                        <p className="text-body-xs text-[var(--ds-color-text-muted)]">Meeting Room</p>
                        <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                          {conference.meetingRoom}
                        </p>
                      </div>
                      <div>
                        <p className="text-body-xs text-[var(--ds-color-text-muted)]">Dial-in Number</p>
                        <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                          {conference.dialInNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-body-xs text-[var(--ds-color-text-muted)]">Access Code</p>
                        <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                          {conference.accessCode}
                        </p>
                      </div>
                      <div>
                        <p className="text-body-xs text-[var(--ds-color-text-muted)]">Web Meeting</p>
                        <p className="text-body-s font-medium text-[var(--ds-color-intent-primary)] cursor-pointer hover:underline">
                          Join via Web
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Conference Rooms & Scheduled Meetings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
              {/* Conference Rooms */}
              <Card className="p-[var(--ds-space-6)]">
                <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                  Conference Rooms
                </h3>
                
                <div className="space-y-[var(--ds-space-4)]">
                  {mockConferencing.conferenceRooms.map((room) => (
                    <div key={room.id} className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                      <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                        <div className="flex items-center space-x-[var(--ds-space-3)]">
                          <div className={`w-[var(--ds-space-8)] h-[var(--ds-space-8)] rounded-[var(--ds-radius-md)] flex items-center justify-center ${
                            room.status === 'available' ? 'bg-green-500' : 
                            room.status === 'occupied' ? 'bg-red-500' : 'bg-gray-500'
                          }`}>
                            <span className="text-white text-body-s">
                              {room.status === 'available' ? '✅' : 
                               room.status === 'occupied' ? '🔴' : '⚠️'}
                            </span>
                          </div>
                          <div>
                            <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                              {room.name}
                            </h4>
                            <p className="text-body-s text-[var(--ds-color-text-muted)]">
                              {room.location} • Capacity: {room.capacity}
                            </p>
                          </div>
                        </div>
                        <Badge
                          variant={
                            room.status === 'available' ? 'success' :
                            room.status === 'occupied' ? 'error' : 'warning'
                          }
                          size="sm"
                        >
                          {room.status}
                        </Badge>
                      </div>

                      {room.currentBooking && (
                        <div className="mb-[var(--ds-space-3)] p-[var(--ds-space-2)] bg-red-50 rounded-[var(--ds-radius-sm)]">
                          <p className="text-body-xs font-medium text-[var(--ds-color-text-primary)]">
                            Current: {room.currentBooking.title}
                          </p>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            {room.currentBooking.organizer} • {room.currentBooking.participants} participants
                          </p>
                        </div>
                      )}

                      {room.nextBooking && (
                        <div className="mb-[var(--ds-space-3)] p-[var(--ds-space-2)] bg-blue-50 rounded-[var(--ds-radius-sm)]">
                          <p className="text-body-xs font-medium text-[var(--ds-color-text-primary)]">
                            Next: {room.nextBooking.title}
                          </p>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                            {room.nextBooking.organizer} • {new Date(room.nextBooking.start).toLocaleTimeString()}
                          </p>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-[var(--ds-space-1)] mb-[var(--ds-space-3)]">
                        {room.features.slice(0, 3).map(feature => (
                          <Badge key={feature} variant="ghost" size="sm" className="text-body-xs">
                            {feature}
                          </Badge>
                        ))}
                        {room.features.length > 3 && (
                          <Badge variant="ghost" size="sm" className="text-body-xs">
                            +{room.features.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex justify-between items-center">
                        <Button 
                          variant={room.status === 'available' ? 'primary' : 'ghost'} 
                          size="sm"
                          disabled={room.status !== 'available'}
                        >
                          {room.status === 'available' ? 'Book Room' : 'View Details'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Scheduled Conferences */}
              <Card className="p-[var(--ds-space-6)]">
                <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                  <h3 className="text-title-m text-[var(--ds-color-text-primary)]">
                    Scheduled Conferences
                  </h3>
                  <Button variant="secondary" size="sm">
                    Schedule New
                  </Button>
                </div>
                
                <div className="space-y-[var(--ds-space-4)]">
                  {mockConferencing.scheduledConferences.map((conference) => (
                    <div key={conference.id} className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                      <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                        <div>
                          <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                            {conference.title}
                          </h4>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">
                            {conference.organizer} • {new Date(conference.scheduledTime).toLocaleString()}
                          </p>
                        </div>
                        <Badge variant="info" size="sm">
                          {conference.type.replace(/_/g, ' ')}
                        </Badge>
                      </div>

                      <div className="mb-[var(--ds-space-3)]">
                        <p className="text-body-xs text-[var(--ds-color-text-muted)] mb-[var(--ds-space-1)]">
                          Invitees ({conference.invitees.length}):
                        </p>
                        <p className="text-body-xs text-[var(--ds-color-text-primary)]">
                          {conference.invitees.slice(0, 3).join(', ')}
                          {conference.invitees.length > 3 && ` +${conference.invitees.length - 3} more`}
                        </p>
                        {conference.externalAttendees && (
                          <p className="text-body-xs text-[var(--ds-color-text-muted)] mt-[var(--ds-space-1)]">
                            External: {conference.externalAttendees.join(', ')}
                          </p>
                        )}
                      </div>

                      {conference.agenda && (
                        <div className="mb-[var(--ds-space-3)]">
                          <p className="text-body-xs font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                            Agenda:
                          </p>
                          <ul className="text-body-xs text-[var(--ds-color-text-muted)] list-disc list-inside">
                            {conference.agenda.slice(0, 2).map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                            {conference.agenda.length > 2 && (
                              <li>+{conference.agenda.length - 2} more items...</li>
                            )}
                          </ul>
                        </div>
                      )}

                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <Button variant="primary" size="sm">
                          Join Early
                        </Button>
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm">
                          Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Conferencing Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Active Participants
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  {mockConferencing.conferencingMetrics.totalParticipants}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">
                  Across {mockConferencing.conferencingMetrics.totalActiveConferences} conferences
                </p>
              </Card>
              
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Screen Sharing
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  {mockConferencing.conferencingMetrics.screenSharingSessions}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">
                  Active sessions
                </p>
              </Card>
              
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Audio Quality
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  {mockConferencing.conferencingMetrics.audioQualityScore}%
                </p>
                <p className="text-body-s text-[var(--ds-color-text-success)]">
                  Excellent
                </p>
              </Card>
              
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Room Utilization
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  {mockConferencing.conferencingMetrics.roomUtilization}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">
                  Peak efficiency
                </p>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'agents' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                Agent Performance
              </h2>
              <Button variant="ghost" size="sm">
                Export Report
              </Button>
            </div>
            
            <Card className="p-[var(--ds-space-6)]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--ds-color-border-default)]">
                      <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                        Agent
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                        Handle Time
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                        Satisfaction
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                        Calls
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                        Risk
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockAgentPerformance.map((agent) => (
                      <tr key={agent.id} className="border-b border-[var(--ds-color-border-subtle)] last:border-b-0">
                        <td className="py-[var(--ds-space-4)]">
                          <p className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                            {agent.name}
                          </p>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                            {agent.handleTime}
                          </span>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                            {agent.satisfaction}%
                          </span>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                            {agent.callsHandled}
                          </span>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <Badge 
                            variant={
                              agent.churnRisk === 'low' ? 'success' : 
                              agent.churnRisk === 'medium' ? 'warning' : 'error'
                            }
                            size="sm"
                          >
                            {agent.churnRisk}
                          </Badge>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <div className="flex items-center space-x-[var(--ds-space-2)]">
                            {agent.coachingNeeded && (
                              <Button variant="ghost" size="sm">
                                Coach
                              </Button>
                            )}
                            <Button variant="ghost" size="sm">
                              Details
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'unified' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <h2 className="text-title-l text-[var(--ds-color-text-primary)]">
                Unified Communications
              </h2>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <Badge variant="success" size="sm">
                  {mockUnifiedCommunications.integrationMetrics.activeIntegrations} Active
                </Badge>
                <Button variant="secondary" size="sm">
                  Add Integration
                </Button>
              </div>
            </div>

            {/* Integration Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
              {mockUnifiedCommunications.integrations.map((integration) => (
                <Card key={integration.id} className="p-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      {/* Platform Icons */}
                      {integration.icon === 'teams' && (
                        <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-primary)] rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                          <span className="text-white font-semibold text-body-s">T</span>
                        </div>
                      )}
                      {integration.icon === 'slack' && (
                        <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-secondary)] rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                          <span className="text-white font-semibold text-body-s">S</span>
                        </div>
                      )}
                      {integration.icon === 'zoom' && (
                        <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-info)] rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                          <span className="text-white font-semibold text-body-s">Z</span>
                        </div>
                      )}
                      {integration.icon === 'webex' && (
                        <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-info)] rounded-[var(--ds-radius-sm)] flex items-center justify-center">
                          <span className="text-white font-semibold text-body-s">W</span>
                        </div>
                      )}
                      <div className={`w-[var(--ds-space-3)] h-[var(--ds-space-3)] rounded-full ${
                        integration.status === 'connected' ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                    </div>
                  </div>
                  
                  <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    {integration.name}
                  </h4>
                  <p className="text-body-s text-[var(--ds-color-text-muted)] mb-[var(--ds-space-3)]">
                    {integration.activeUsers} active users
                  </p>

                  <div className="space-y-[var(--ds-space-2)] mb-[var(--ds-space-3)]">
                    <div className="flex justify-between text-body-xs">
                      <span className="text-[var(--ds-color-text-muted)]">Voice Calls</span>
                      <span className="text-[var(--ds-color-text-primary)] font-medium">
                        {integration.dailyUsage.voiceCalls}
                      </span>
                    </div>
                    <div className="flex justify-between text-body-xs">
                      <span className="text-[var(--ds-color-text-muted)]">Video Meetings</span>
                      <span className="text-[var(--ds-color-text-primary)] font-medium">
                        {integration.dailyUsage.videoMeetings}
                      </span>
                    </div>
                    <div className="flex justify-between text-body-xs">
                      <span className="text-[var(--ds-color-text-muted)]">Messages</span>
                      <span className="text-[var(--ds-color-text-primary)] font-medium">
                        {integration.dailyUsage.chatMessages}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-[var(--ds-space-1)]">
                    {integration.integration.clickToDial && (
                      <Badge variant="ghost" size="sm" className="text-body-xs">Click-to-Dial</Badge>
                    )}
                    {integration.integration.presenceSync && (
                      <Badge variant="ghost" size="sm" className="text-body-xs">Presence</Badge>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            {/* Active Collaborations */}
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Active Collaborations
              </h3>
              
              <div className="space-y-[var(--ds-space-4)]">
                {mockUnifiedCommunications.activeCollaborations.map((collab) => (
                  <div key={collab.id} className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                    <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <div className={`w-[var(--ds-space-3)] h-[var(--ds-space-3)] rounded-full ${
                          collab.status === 'active' ? 'bg-green-500' : 
                          collab.status === 'scheduled' ? 'bg-blue-500' : 'bg-gray-400'
                        } ${collab.status === 'active' ? 'animate-pulse' : ''}`} />
                        <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                          {collab.title}
                        </h4>
                        {collab.priority === 'critical' && (
                          <Badge variant="error" size="sm">Critical</Badge>
                        )}
                        <Badge variant={
                          collab.type === 'voice-to-video-escalation' ? 'warning' :
                          collab.type === 'multi-platform-session' ? 'info' : 'error'
                        } size="sm">
                          {collab.type.replace(/-/g, ' ')}
                        </Badge>
                      </div>
                      <div className="text-body-s text-[var(--ds-color-text-muted)]">
                        {collab.duration || 'Scheduled'}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">Participants:</span>
                        <div className="flex -space-x-1">
                          {collab.participants.slice(0, 3).map((participant, index) => (
                            <div
                              key={index}
                              className="w-[var(--ds-space-6)] h-[var(--ds-space-6)] bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center border-2 border-white"
                              title={participant}
                            >
                              <span className="text-white text-body-xs font-medium">
                                {participant.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                          ))}
                          {collab.participants.length > 3 && (
                            <div className="w-[var(--ds-space-6)] h-[var(--ds-space-6)] bg-gray-400 rounded-full flex items-center justify-center border-2 border-white">
                              <span className="text-white text-body-xs">+{collab.participants.length - 3}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        {collab.features?.map(feature => (
                          <Badge key={feature} variant="ghost" size="sm" className="text-body-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-body-s text-[var(--ds-color-text-muted)]">
                        {collab.platform && (
                          <>Platform: {collab.platform}</>
                        )}
                        {collab.platforms && (
                          <>Platforms: {collab.platforms.join(', ')}</>
                        )}
                        {collab.customerContext && (
                          <> • {collab.customerContext.company} ({collab.customerContext.tier})</>
                        )}
                      </div>

                      <div className="flex items-center space-x-[var(--ds-space-2)]">
                        {collab.status === 'active' && (
                          <Button variant="secondary" size="sm">Join</Button>
                        )}
                        {collab.status === 'scheduled' && (
                          <Button variant="secondary" size="sm">View Details</Button>
                        )}
                        <Button variant="ghost" size="sm">History</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Presence Dashboard */}
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Multi-Platform Presence
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--ds-color-border-default)]">
                      <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Agent
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Voice
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Teams
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Slack
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Zoom
                      </th>
                      <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUnifiedCommunications.presenceStatus.map((agent, index) => (
                      <tr key={index} className="border-b border-[var(--ds-color-border-subtle)] last:border-b-0">
                        <td className="py-[var(--ds-space-4)]">
                          <span className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                            {agent.agent}
                          </span>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <Badge
                            variant={
                              agent.voice === 'available' ? 'success' :
                              agent.voice === 'busy' ? 'warning' :
                              agent.voice === 'away' ? 'ghost' : 'error'
                            }
                            size="sm"
                          >
                            {agent.voice}
                          </Badge>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <Badge
                            variant={
                              agent.teams === 'available' ? 'success' :
                              agent.teams === 'busy' || agent.teams === 'in-meeting' ? 'warning' :
                              agent.teams === 'offline' ? 'error' : 'ghost'
                            }
                            size="sm"
                          >
                            {agent.teams}
                          </Badge>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <Badge
                            variant={
                              agent.slack === 'active' ? 'success' :
                              agent.slack === 'away' ? 'ghost' : 'error'
                            }
                            size="sm"
                          >
                            {agent.slack}
                          </Badge>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <Badge
                            variant={
                              agent.zoom === 'available' ? 'success' :
                              agent.zoom === 'in-meeting' ? 'warning' : 'error'
                            }
                            size="sm"
                          >
                            {agent.zoom}
                          </Badge>
                        </td>
                        <td className="py-[var(--ds-space-4)]">
                          <div className="flex items-center space-x-[var(--ds-space-2)]">
                            <Button variant="ghost" size="sm">
                              Call
                            </Button>
                            <Button variant="ghost" size="sm">
                              Message
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Integration Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Daily Collaborations
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  {mockUnifiedCommunications.integrationMetrics.dailyCollaborations}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">
                  Voice + Video + Chat
                </p>
              </Card>
              
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Voice to Video Escalations
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  {mockUnifiedCommunications.integrationMetrics.voiceToVideoEscalations}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">
                  Today
                </p>
              </Card>
              
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Resolution Time
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  {mockUnifiedCommunications.integrationMetrics.averageResolutionTime}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-success)]">
                  {mockUnifiedCommunications.integrationMetrics.efficiencyGain} faster
                </p>
              </Card>
              
              <Card className="p-[var(--ds-space-4)]">
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Customer Satisfaction
                </h4>
                <p className="text-title-m text-[var(--ds-color-intent-primary)]">
                  94%
                </p>
                <p className="text-body-s text-[var(--ds-color-text-success)]">
                  {mockUnifiedCommunications.integrationMetrics.customerSatisfactionIncrease} increase
                </p>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}