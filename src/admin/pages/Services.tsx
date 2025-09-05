import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Badge } from '../../ds/components/common/Badge'
import { Button } from '../../ds/components/common/Button'
import { mockCallRoutingRules, mockVoicemailConfigs } from '../../core/data/mockData'

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'routing' | 'voicemail' | 'integrations' | 'analytics'>('routing')

  const tabs = [
    { id: 'routing', label: 'Call Routing' },
    { id: 'voicemail', label: 'Voicemail' },
    { id: 'integrations', label: 'Integrations' },
    { id: 'analytics', label: 'Analytics' }
  ]

  return (
    <div className="space-y-[var(--ds-space-6)]">
      <div>
        <h1 className="text-[var(--ds-font-size-4xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Service Management
        </h1>
        <p className="text-[var(--ds-color-text-muted)]">
          Configure and manage your telecommunications services
        </p>
      </div>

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
        {activeTab === 'routing' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                  Call Routing Rules
                </h2>
                <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                  Manage intelligent call routing with AI optimization
                </p>
              </div>
              <Button variant="primary" size="sm">
                Apply AI Optimization
              </Button>
            </div>
            
            {/* AI Optimization Alert */}
            <div className="bg-[var(--ds-color-bg-info)] border border-[var(--ds-color-border-info)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-[var(--ds-space-5)] h-[var(--ds-space-5)] bg-[var(--ds-color-status-info)] rounded-full flex items-center justify-center">
                    <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-white rounded-full" />
                  </div>
                  <div>
                    <h4 className="text-[var(--ds-font-size-xl)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-status-info)] mb-[var(--ds-space-1)]">
                      AI Optimization Available
                    </h4>
                    <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-status-info)]">
                      Routing technical calls to Agent Sarah K. could reduce handle time by 23%. Est. savings: $4,200/month
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="ghost" size="sm">
                    Review Details
                  </Button>
                  <Button variant="primary" size="sm">
                    Apply Now
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Call Forwarding Controls */}
            <Card className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <div>
                  <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    Call Forwarding Controls
                  </h3>
                  <p className="text-body-m text-[var(--ds-color-text-muted)]">
                    Configure when and where your calls are forwarded
                  </p>
                </div>
                <Button variant="primary" size="sm">
                  Add Forwarding Rule
                </Button>
              </div>

              <div className="space-y-[var(--ds-space-6)]">
                {/* Always Forward */}
                <div className="border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-lg)] p-[var(--ds-space-4)]">
                  <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-[var(--ds-color-status-positive)] rounded-full"></div>
                      <div>
                        <h4 className="text-title-s text-[var(--ds-color-text-primary)]">
                          Forward All Calls
                        </h4>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          All incoming calls are immediately forwarded
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <Badge variant="success" size="sm">Active</Badge>
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm">Disable</Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)] pl-[var(--ds-space-6)]">
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Forward to:</span>
                      <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">+1 (555) 123-4567</p>
                    </div>
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Active hours:</span>
                      <p className="text-body-l text-[var(--ds-color-text-primary)]">24/7</p>
                    </div>
                  </div>
                </div>

                {/* Forward When Busy */}
                <div className="border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-lg)] p-[var(--ds-space-4)]">
                  <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-[var(--ds-color-border-default)] rounded-full"></div>
                      <div>
                        <h4 className="text-title-s text-[var(--ds-color-text-primary)]">
                          Forward When Busy
                        </h4>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Forward calls when your line is busy
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <Badge variant="default" size="sm">Inactive</Badge>
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="primary" size="sm">Enable</Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)] pl-[var(--ds-space-6)]">
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Forward to:</span>
                      <p className="text-body-l text-[var(--ds-color-text-muted)]">Not configured</p>
                    </div>
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Ring attempts:</span>
                      <p className="text-body-l text-[var(--ds-color-text-muted)]">Not set</p>
                    </div>
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Active hours:</span>
                      <p className="text-body-l text-[var(--ds-color-text-muted)]">Not set</p>
                    </div>
                  </div>
                </div>

                {/* Forward When No Answer */}
                <div className="border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-lg)] p-[var(--ds-space-4)]">
                  <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-[var(--ds-color-status-warning)] rounded-full"></div>
                      <div>
                        <h4 className="text-title-s text-[var(--ds-color-text-primary)]">
                          Forward When No Answer
                        </h4>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Forward calls after specified ring time
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <Badge variant="warning" size="sm">Partial</Badge>
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm">Disable</Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)] pl-[var(--ds-space-6)]">
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Forward to:</span>
                      <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">Voicemail</p>
                    </div>
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Ring duration:</span>
                      <p className="text-body-l text-[var(--ds-color-text-primary)]">20 seconds</p>
                    </div>
                    <div>
                      <span className="text-label-m text-[var(--ds-color-text-muted)]">Active hours:</span>
                      <p className="text-body-l text-[var(--ds-color-text-primary)]">Business hours only</p>
                    </div>
                  </div>
                </div>

                {/* Sequential Forwarding */}
                <div className="border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-lg)] p-[var(--ds-space-4)]">
                  <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className="w-[var(--ds-space-3)] h-[var(--ds-space-3)] bg-[var(--ds-color-intent-primary)] rounded-full"></div>
                      <div>
                        <h4 className="text-title-s text-[var(--ds-color-text-primary)]">
                          Sequential Forwarding
                        </h4>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Try multiple numbers in sequence
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <Badge variant="info" size="sm">Configured</Badge>
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm">Test</Button>
                    </div>
                  </div>
                  <div className="pl-[var(--ds-space-6)]">
                    <div className="space-y-[var(--ds-space-3)]">
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <span className="text-label-s text-[var(--ds-color-text-muted)] w-8">1.</span>
                        <span className="text-body-l text-[var(--ds-color-text-primary)]">Mobile: +1 (555) 987-6543</span>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">(Ring for 15 seconds)</span>
                      </div>
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <span className="text-label-s text-[var(--ds-color-text-muted)] w-8">2.</span>
                        <span className="text-body-l text-[var(--ds-color-text-primary)]">Home: +1 (555) 555-1234</span>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">(Ring for 20 seconds)</span>
                      </div>
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <span className="text-label-s text-[var(--ds-color-text-muted)] w-8">3.</span>
                        <span className="text-body-l text-[var(--ds-color-text-primary)]">Voicemail</span>
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">(Final destination)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            
            <div className="space-y-[var(--ds-space-4)]">
              {mockCallRoutingRules.map((rule) => (
                <Card key={rule.id} className="p-[var(--ds-space-6)]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                        <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                          {rule.name}
                        </h3>
                        <Badge variant={rule.enabled ? 'success' : 'default'} size="sm">
                          {rule.enabled ? 'Active' : 'Inactive'}
                        </Badge>
                        {rule.aiOptimized && (
                          <Badge variant="info" size="sm">
                            AI Optimized
                          </Badge>
                        )}
                        <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                          Priority: {rule.priority}
                        </span>
                      </div>
                      <div className="space-y-[var(--ds-space-2)]">
                        <div>
                          <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                            Condition:
                          </span>
                          <span className="ml-[var(--ds-space-2)] text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">
                            {rule.condition}
                          </span>
                        </div>
                        <div>
                          <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                            Action:
                          </span>
                          <span className="ml-[var(--ds-space-2)] text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">
                            {rule.action}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm">
                        {rule.enabled ? 'Disable' : 'Enable'}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'voicemail' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-title-l text-[var(--ds-color-text-primary)]">
                  Voicemail Configuration
                </h2>
                <p className="text-body-m text-[var(--ds-color-text-muted)]">
                  Configure voicemail settings with AI transcription and email delivery
                </p>
              </div>
              <Button variant="primary" size="sm">
                Add Configuration
              </Button>
            </div>
            
            {/* AI Transcription & Email Settings */}
            <Card className="p-[var(--ds-space-6)] mb-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <h3 className="text-title-m text-[var(--ds-color-text-primary)]">
                  AI Transcription & Email Settings
                </h3>
                <Button variant="primary" size="sm">
                  Save Settings
                </Button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
                {/* Transcription Settings */}
                <div className="space-y-[var(--ds-space-4)]">
                  <h4 className="text-title-s text-[var(--ds-color-text-primary)] pb-[var(--ds-space-2)] border-b border-[var(--ds-color-border-default)]">
                    Transcription Settings
                  </h4>
                  
                  <div className="space-y-[var(--ds-space-3)]">
                    <div className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <div>
                        <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">
                          Enable AI Transcription
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Convert voicemail to readable text using AI
                        </p>
                      </div>
                      <Badge variant="success" size="sm">Enabled</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <div>
                        <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">
                          Keyword Detection
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Extract important keywords and topics
                        </p>
                      </div>
                      <Badge variant="success" size="sm">Enabled</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <div>
                        <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">
                          Sentiment Analysis
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Detect caller emotion and urgency
                        </p>
                      </div>
                      <Badge variant="success" size="sm">Enabled</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <div>
                        <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">
                          Confidence Threshold
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Minimum accuracy for transcription display
                        </p>
                      </div>
                      <span className="text-body-l text-[var(--ds-color-text-primary)] font-medium">85%</span>
                    </div>
                  </div>
                </div>
                
                {/* Email Settings */}
                <div className="space-y-[var(--ds-space-4)]">
                  <h4 className="text-title-s text-[var(--ds-color-text-primary)] pb-[var(--ds-space-2)] border-b border-[var(--ds-color-border-default)]">
                    Email Notification Settings
                  </h4>
                  
                  <div className="space-y-[var(--ds-space-3)]">
                    <div className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <div>
                        <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">
                          Instant Email Delivery
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Send transcription immediately via email
                        </p>
                      </div>
                      <Badge variant="success" size="sm">Enabled</Badge>
                    </div>
                    
                    <div className="p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium mb-[var(--ds-space-2)]">
                        Email Recipients
                      </p>
                      <div className="space-y-[var(--ds-space-2)]">
                        <div className="flex items-center justify-between">
                          <span className="text-body-m text-[var(--ds-color-text-primary)]">manager@company.com</span>
                          <Badge variant="info" size="sm">All Messages</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-body-m text-[var(--ds-color-text-primary)]">support@company.com</span>
                          <Badge variant="warning" size="sm">High Priority Only</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-body-m text-[var(--ds-color-text-primary)]">executives@company.com</span>
                          <Badge variant="danger" size="sm">Critical Only</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <div>
                        <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">
                          Include Audio Attachment
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Attach original voicemail file to email
                        </p>
                      </div>
                      <Badge variant="default" size="sm">Disabled</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                      <div>
                        <p className="text-body-l text-[var(--ds-color-text-primary)] font-medium">
                          Smart Subject Lines
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          AI-generated subjects based on content
                        </p>
                      </div>
                      <Badge variant="success" size="sm">Enabled</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            
            <div className="space-y-[var(--ds-space-4)]">
              {mockVoicemailConfigs.map((config) => (
                <Card key={config.id} className="p-[var(--ds-space-6)]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-3)]">
                        <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                          {config.name}
                        </h3>
                        <Badge variant={config.enabled ? 'success' : 'default'} size="sm">
                          {config.enabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>
                      <div className="space-y-[var(--ds-space-3)]">
                        <div>
                          <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-muted)]">
                            Greeting:
                          </span>
                          <p className="mt-[var(--ds-space-1)] text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)] bg-[var(--ds-color-bg-canvas)] p-[var(--ds-space-3)] rounded-[var(--ds-radius-sm)]">
                            {config.greeting}
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
                          <div className="flex items-center space-x-[var(--ds-space-2)]">
                            <div className={`w-[var(--ds-space-4)] h-[var(--ds-space-4)] rounded-full ${config.transcription ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">
                              Transcription
                            </span>
                          </div>
                          <div className="flex items-center space-x-[var(--ds-space-2)]">
                            <div className={`w-[var(--ds-space-4)] h-[var(--ds-space-4)] rounded-full ${config.emailNotification ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">
                              Email Notification
                            </span>
                          </div>
                          <div className="flex items-center space-x-[var(--ds-space-2)]">
                            <div className={`w-[var(--ds-space-4)] h-[var(--ds-space-4)] rounded-full ${config.aiSummary ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <span className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)]">
                              AI Summary
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <Button variant="ghost" size="sm">
                        Configure
                      </Button>
                      <Button variant="ghost" size="sm">
                        Test
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'integrations' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                  System Integrations
                </h2>
                <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                  Connect with CRM, helpdesk, and business applications
                </p>
              </div>
              <Button variant="primary" size="sm">
                Add Integration
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--ds-space-6)]">
              {[
                { name: 'Salesforce CRM', status: 'connected', description: 'Customer data sync and call logging', logo: 'salesforce', color: '#00A1E0' },
                { name: 'Microsoft Teams', status: 'connected', description: 'Unified communications platform', logo: 'microsoft', color: '#5059C9' },
                { name: 'Zendesk', status: 'available', description: 'Customer support ticketing system', logo: 'zendesk', color: '#03363D' },
                { name: 'Slack', status: 'available', description: 'Team messaging and notifications', logo: 'slack', color: '#4A154B' },
                { name: 'HubSpot', status: 'available', description: 'Marketing and sales automation', logo: 'hubspot', color: '#FF5C35' },
                { name: 'Webhook API', status: 'configured', description: 'Custom integrations and workflows', logo: 'webhook', color: '#6366F1' }
              ].map((integration, index) => (
                <Card key={index} className="p-[var(--ds-space-6)]">
                  <div className="space-y-[var(--ds-space-4)]">
                    <div className="flex items-center justify-between">
                      <div className="w-[var(--ds-space-12)] h-[var(--ds-space-12)] bg-[var(--ds-color-bg-canvas)] rounded-[var(--ds-radius-md)] flex items-center justify-center border border-[var(--ds-color-border-subtle)]">
                        {integration.logo === 'salesforce' && (
                          <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] rounded-[var(--ds-radius-sm)] flex items-center justify-center" style={{ backgroundColor: integration.color }}>
                            <span className="text-white font-bold text-[var(--ds-font-size-sm)]">SF</span>
                          </div>
                        )}
                        {integration.logo === 'microsoft' && (
                          <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] grid grid-cols-2 gap-[1px]">
                            <div className="bg-[#F35325] rounded-tl-[2px]"></div>
                            <div className="bg-[#81BC06] rounded-tr-[2px]"></div>
                            <div className="bg-[#05A6F0] rounded-bl-[2px]"></div>
                            <div className="bg-[#FFBA08] rounded-br-[2px]"></div>
                          </div>
                        )}
                        {integration.logo === 'zendesk' && (
                          <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] rounded-[var(--ds-radius-sm)] flex items-center justify-center" style={{ backgroundColor: integration.color }}>
                            <span className="text-white font-bold text-[var(--ds-font-size-sm)]">Z</span>
                          </div>
                        )}
                        {integration.logo === 'slack' && (
                          <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] rounded-[var(--ds-radius-sm)] flex items-center justify-center" style={{ backgroundColor: integration.color }}>
                            <span className="text-white font-bold text-[var(--ds-font-size-sm)]">#</span>
                          </div>
                        )}
                        {integration.logo === 'hubspot' && (
                          <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] rounded-[var(--ds-radius-sm)] flex items-center justify-center" style={{ backgroundColor: integration.color }}>
                            <span className="text-white font-bold text-[var(--ds-font-size-sm)]">H</span>
                          </div>
                        )}
                        {integration.logo === 'webhook' && (
                          <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] rounded-[var(--ds-radius-sm)] flex items-center justify-center" style={{ backgroundColor: integration.color }}>
                            <span className="text-white font-bold text-[var(--ds-font-size-sm)]">{'{}'}</span>
                          </div>
                        )}
                      </div>
                      <Badge 
                        variant={
                          integration.status === 'connected' ? 'success' : 
                          integration.status === 'configured' ? 'info' : 'default'
                        }
                        size="sm"
                      >
                        {integration.status}
                      </Badge>
                    </div>
                    <div>
                      <h3 className="text-[var(--ds-font-size-2xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                        {integration.name}
                      </h3>
                      <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                        {integration.description}
                      </p>
                    </div>
                    <Button 
                      variant={integration.status === 'available' ? 'primary' : 'secondary'} 
                      size="sm" 
                      className="w-full"
                    >
                      {integration.status === 'available' ? 'Connect' : 
                       integration.status === 'connected' ? 'Manage' : 'Configure'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-[var(--ds-space-6)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[var(--ds-font-size-3xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                  Analytics & Reporting
                </h2>
                <p className="text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-muted)]">
                  Configure data collection and reporting preferences
                </p>
              </div>
              <Button variant="primary" size="sm">
                Create Report
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
              <Card className="p-[var(--ds-space-6)]">
                <div className="space-y-[var(--ds-space-4)]">
                  <h3 className="text-[var(--ds-font-size-xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                    Data Collection Settings
                  </h3>
                  <div className="space-y-[var(--ds-space-4)]">
                    {[
                      { label: 'Call Quality Metrics', enabled: true, description: 'Track call duration, quality scores, and drop rates' },
                      { label: 'Customer Satisfaction', enabled: true, description: 'Post-call surveys and feedback collection' },
                      { label: 'Agent Performance', enabled: true, description: 'Handle time, resolution rates, and coaching metrics' },
                      { label: 'Cost Analytics', enabled: false, description: 'Usage costs and optimization recommendations' },
                      { label: 'Security Monitoring', enabled: true, description: 'Fraud detection and compliance tracking' }
                    ].map((setting, index) => (
                      <div key={index} className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-canvas)] rounded-[var(--ds-radius-sm)]">
                        <div className="flex-1">
                          <div className="flex items-center space-x-[var(--ds-space-3)]">
                            <div className={`w-[var(--ds-space-4)] h-[var(--ds-space-4)] rounded-full ${setting.enabled ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <div>
                              <p className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                                {setting.label}
                              </p>
                              <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                                {setting.description}
                              </p>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          {setting.enabled ? 'Configure' : 'Enable'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="p-[var(--ds-space-6)]">
                <div className="space-y-[var(--ds-space-4)]">
                  <h3 className="text-[var(--ds-font-size-xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                    Scheduled Reports
                  </h3>
                  <div className="space-y-[var(--ds-space-3)]">
                    {[
                      { name: 'Daily Operations Summary', frequency: 'Daily at 9 AM', recipients: '3 recipients' },
                      { name: 'Weekly Performance Report', frequency: 'Mondays at 8 AM', recipients: '5 recipients' },
                      { name: 'Monthly Cost Analysis', frequency: '1st of each month', recipients: '2 recipients' }
                    ].map((report, index) => (
                      <div key={index} className="flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-sm)]">
                        <div>
                          <p className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                            {report.name}
                          </p>
                          <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                            {report.frequency} • {report.recipients}
                          </p>
                        </div>
                        <div className="flex items-center space-x-[var(--ds-space-2)]">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            Send Now
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}