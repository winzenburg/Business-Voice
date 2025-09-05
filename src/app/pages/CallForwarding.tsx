import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface ForwardingRule {
  id: string
  name: string
  type: 'always' | 'busy' | 'no_answer' | 'unreachable'
  enabled: boolean
  destination: string
  destinationType: 'internal' | 'external' | 'voicemail'
  ringCount?: number
  schedule?: 'always' | 'business_hours' | 'custom'
  conditions: string[]
}

interface ForwardingDestination {
  id: string
  label: string
  number: string
  type: 'mobile' | 'home' | 'office' | 'voicemail' | 'extension'
  verified: boolean
}

export const CallForwarding: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rules' | 'destinations' | 'schedule' | 'history'>('rules')
  const [isAddingRule, setIsAddingRule] = useState(false)
  const [isAddingDestination, setIsAddingDestination] = useState(false)

  // Mock data - Current forwarding rules
  const [forwardingRules, setForwardingRules] = useState<ForwardingRule[]>([
    {
      id: '1',
      name: 'Forward to Mobile',
      type: 'always',
      enabled: false,
      destination: '+1 (555) 123-4567',
      destinationType: 'external',
      schedule: 'always',
      conditions: ['All calls']
    },
    {
      id: '2', 
      name: 'Busy Line Forward',
      type: 'busy',
      enabled: true,
      destination: 'Voicemail',
      destinationType: 'voicemail',
      schedule: 'always',
      conditions: ['When line is busy']
    },
    {
      id: '3',
      name: 'No Answer Forward',
      type: 'no_answer',
      enabled: true,
      destination: '+1 (555) 987-6543',
      destinationType: 'external',
      ringCount: 4,
      schedule: 'business_hours',
      conditions: ['After 4 rings during business hours']
    }
  ])

  // Mock data - Saved destinations
  const [destinations, setDestinations] = useState<ForwardingDestination[]>([
    { id: '1', label: 'Mobile Phone', number: '+1 (555) 123-4567', type: 'mobile', verified: true },
    { id: '2', label: 'Home Office', number: '+1 (555) 987-6543', type: 'home', verified: true },
    { id: '3', label: 'Assistant (Ext 5678)', number: '5678', type: 'extension', verified: true },
    { id: '4', label: 'Emergency Mobile', number: '+1 (555) 456-7890', type: 'mobile', verified: false }
  ])

  const [newRule, setNewRule] = useState<Partial<ForwardingRule>>({
    type: 'always',
    enabled: true,
    schedule: 'always',
    ringCount: 3
  })

  const [newDestination, setNewDestination] = useState<Partial<ForwardingDestination>>({
    type: 'mobile'
  })

  const toggleRule = (ruleId: string) => {
    setForwardingRules(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
    ))
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'always': return 'phone-forwarded'
      case 'busy': return 'phone-missed' 
      case 'no_answer': return 'phone-incoming'
      case 'unreachable': return 'phone-off'
      default: return 'phone'
    }
  }

  const getTypeColor = (type: string, enabled: boolean) => {
    if (!enabled) return 'ghost'
    switch (type) {
      case 'always': return 'info'
      case 'busy': return 'warning'
      case 'no_answer': return 'secondary'
      case 'unreachable': return 'error'
      default: return 'info'
    }
  }

  const getDestinationIcon = (type: string) => {
    switch (type) {
      case 'mobile': return 'smartphone'
      case 'home': return 'phone'
      case 'office': return 'building'
      case 'voicemail': return 'voicemail'
      case 'extension': return 'users'
      default: return 'phone'
    }
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div>
        <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Call Forwarding
        </h1>
        <p className="text-body-l text-[var(--ds-color-text-muted)]">
          Manage your call forwarding rules and destinations
        </p>
      </div>

      {/* Quick Status */}
      <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="w-12 h-12 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
              <Icon name="phone-forwarded" size="lg" className="text-white" />
            </div>
            <div>
              <p className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Forwarding Status
              </p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">
                {forwardingRules.filter(r => r.enabled).length} active rules
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            {forwardingRules.some(r => r.enabled && r.type === 'always') && (
              <Badge variant="info" size="md">All Calls Forwarded</Badge>
            )}
            <Button variant="primary" size="sm" onClick={() => setIsAddingRule(true)}>
              Add Rule
            </Button>
          </div>
        </div>
      </Card>

      {/* Tab Navigation */}
      <div className="border-b border-[var(--ds-color-border-default)]">
        <nav className="-mb-px flex space-x-[var(--ds-space-8)]" role="tablist">
          {[
            { id: 'rules', label: 'Forwarding Rules', count: forwardingRules.length },
            { id: 'destinations', label: 'Destinations', count: destinations.length },
            { id: 'schedule', label: 'Schedule' },
            { id: 'history', label: 'Activity' }
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-[var(--ds-space-3)] px-[var(--ds-space-1)] text-body-m font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[var(--ds-color-intent-primary)] text-[var(--ds-color-intent-primary)]'
                  : 'border-transparent text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] hover:border-[var(--ds-color-border-default)]'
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

      {/* Rules Tab */}
      {activeTab === 'rules' && (
        <div className="space-y-[var(--ds-space-4)]">
          {forwardingRules.map((rule) => (
            <Card key={rule.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-10 h-10 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                    <Icon name={getTypeIcon(rule.type)} size="md" />
                  </div>
                  <div>
                    <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                      {rule.name}
                    </h3>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {rule.conditions.join(', ')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Badge 
                    variant={getTypeColor(rule.type, rule.enabled)} 
                    size="sm"
                  >
                    {rule.enabled ? 'Active' : 'Inactive'}
                  </Badge>
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      rule.enabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                    }`}
                    aria-label={`${rule.enabled ? 'Disable' : 'Enable'} ${rule.name}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        rule.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
                  <div>
                    <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                      Forward To
                    </p>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <Icon name={getDestinationIcon(rule.destinationType)} size="sm" />
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">
                        {rule.destination}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                      Schedule
                    </p>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {rule.schedule === 'always' ? 'Always active' : 
                       rule.schedule === 'business_hours' ? 'Business hours only' : 'Custom schedule'}
                    </p>
                  </div>
                  {rule.ringCount && (
                    <div>
                      <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                        Ring Count
                      </p>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {rule.ringCount} rings
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end space-x-[var(--ds-space-2)] mt-[var(--ds-space-4)]">
                <Button variant="ghost" size="sm">
                  <Icon name="edit" size="sm" className="mr-[var(--ds-space-1)]" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="copy" size="sm" className="mr-[var(--ds-space-1)]" />
                  Duplicate
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="trash" size="sm" className="mr-[var(--ds-space-1)]" />
                  Delete
                </Button>
              </div>
            </Card>
          ))}

          {/* Add Rule Form */}
          {isAddingRule && (
            <Card className="p-[var(--ds-space-6)] border-[var(--ds-color-intent-primary)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Add Forwarding Rule
              </h3>
              
              <div className="space-y-[var(--ds-space-4)]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
                  <div>
                    <label htmlFor="rule-name" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                      Rule Name
                    </label>
                    <input
                      id="rule-name"
                      type="text"
                      placeholder="e.g., Forward to Mobile"
                      className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                      value={newRule.name || ''}
                      onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="rule-type" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                      Forward Type
                    </label>
                    <select
                      id="rule-type"
                      className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                      value={newRule.type}
                      onChange={(e) => setNewRule(prev => ({ ...prev, type: e.target.value as any }))}
                    >
                      <option value="always">Always Forward</option>
                      <option value="busy">When Busy</option>
                      <option value="no_answer">No Answer</option>
                      <option value="unreachable">When Unreachable</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-[var(--ds-space-2)]">
                  <Button variant="ghost" size="md" onClick={() => setIsAddingRule(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" size="md">
                    Create Rule
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Destinations Tab */}
      {activeTab === 'destinations' && (
        <div className="space-y-[var(--ds-space-4)]">
          <div className="flex items-center justify-between">
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Manage your saved forwarding destinations
            </p>
            <Button variant="primary" size="sm" onClick={() => setIsAddingDestination(true)}>
              Add Destination
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
            {destinations.map((destination) => (
              <Card key={destination.id} className="p-[var(--ds-space-4)]">
                <div className="flex items-start justify-between mb-[var(--ds-space-3)]">
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className="w-10 h-10 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                      <Icon name={getDestinationIcon(destination.type)} size="md" />
                    </div>
                    <div>
                      <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                        {destination.label}
                      </h4>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {destination.number}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={destination.verified ? 'success' : 'warning'} 
                    size="sm"
                  >
                    {destination.verified ? 'Verified' : 'Pending'}
                  </Badge>
                </div>
                
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="ghost" size="sm">
                    <Icon name="edit" size="sm" className="mr-[var(--ds-space-1)]" />
                    Edit
                  </Button>
                  {!destination.verified && (
                    <Button variant="secondary" size="sm">
                      <Icon name="phone" size="sm" className="mr-[var(--ds-space-1)]" />
                      Verify
                    </Button>
                  )}
                  <Button variant="ghost" size="sm">
                    <Icon name="trash" size="sm" className="mr-[var(--ds-space-1)]" />
                    Remove
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Schedule Tab */}
      {activeTab === 'schedule' && (
        <Card className="p-[var(--ds-space-6)]">
          <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
            Business Hours Schedule
          </h3>
          <p className="text-body-m text-[var(--ds-color-text-muted)] mb-[var(--ds-space-6)]">
            Define your business hours to control when schedule-based forwarding rules are active
          </p>
          
          <div className="space-y-[var(--ds-space-4)]">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
              <div key={day} className="flex items-center justify-between p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                <div className="flex items-center space-x-[var(--ds-space-4)]">
                  <span className="text-body-m font-medium text-[var(--ds-color-text-primary)] w-20">
                    {day}
                  </span>
                  <button
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      index < 5 ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        index < 5 ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                {index < 5 && (
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <input
                      type="time"
                      defaultValue="09:00"
                      className="px-[var(--ds-space-2)] py-[var(--ds-space-1)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-sm)]"
                    />
                    <span className="text-[var(--ds-color-text-muted)]">to</span>
                    <input
                      type="time"
                      defaultValue="17:00"
                      className="px-[var(--ds-space-2)] py-[var(--ds-space-1)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-sm)]"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end mt-[var(--ds-space-6)]">
            <Button variant="primary" size="md">
              Save Schedule
            </Button>
          </div>
        </Card>
      )}

      {/* Activity History Tab */}
      {activeTab === 'history' && (
        <Card className="p-[var(--ds-space-6)]">
          <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
            Forwarding Activity
          </h3>
          
          <div className="space-y-[var(--ds-space-3)]">
            {[
              { time: '2:30 PM', action: 'Call forwarded to +1 (555) 123-4567', rule: 'Forward to Mobile', status: 'success' },
              { time: '1:45 PM', action: 'Call forwarded to Voicemail', rule: 'No Answer Forward', status: 'success' },
              { time: '12:15 PM', action: 'Forward to +1 (555) 987-6543 failed - busy', rule: 'Forward to Mobile', status: 'error' },
              { time: '11:30 AM', action: 'Call forwarded to +1 (555) 123-4567', rule: 'Forward to Mobile', status: 'success' }
            ].map((entry, index) => (
              <div key={index} className="flex items-start space-x-[var(--ds-space-3)] p-[var(--ds-space-3)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)]">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  entry.status === 'success' ? 'bg-[var(--ds-color-intent-success)]' : 'bg-[var(--ds-color-intent-error)]'
                }`} />
                <div className="flex-1">
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    {entry.action}
                  </p>
                  <div className="flex items-center space-x-[var(--ds-space-2)] mt-[var(--ds-space-1)]">
                    <span className="text-body-s text-[var(--ds-color-text-muted)]">
                      {entry.time}
                    </span>
                    <span className="text-body-s text-[var(--ds-color-text-muted)]">•</span>
                    <span className="text-body-s text-[var(--ds-color-text-muted)]">
                      {entry.rule}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}