import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'

interface CallRecord {
  id: string
  name: string
  number: string
  type: 'inbound' | 'outbound' | 'missed'
  timestamp: string
  duration: string
  date: string
  // AI insights
  sentiment?: 'positive' | 'neutral' | 'negative' | 'urgent'
  priority?: 'high' | 'normal' | 'low'
  frequentContact?: boolean
  callQuality?: 'excellent' | 'good' | 'fair' | 'poor'
  keywords?: string[]
  summary?: string
  actionRequired?: boolean
}

interface ParkedCall {
  id: string
  caller: string
  number: string
  parkSlot: string
  parkedAt: string
  duration: string
}

export const Calls: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recent' | 'parked' | 'dial'>('recent')
  const [dialNumber, setDialNumber] = useState('')

  // Mock call history data with AI insights
  const callHistory: CallRecord[] = [
    { 
      id: '1', 
      name: 'Sarah Johnson', 
      number: '+1 (555) 456-7890', 
      type: 'outbound', 
      timestamp: '10:30 AM', 
      duration: '12:45', 
      date: 'Today',
      sentiment: 'positive',
      priority: 'high',
      frequentContact: true,
      callQuality: 'excellent',
      keywords: ['project', 'deadline', 'approval'],
      summary: 'Discussed project timeline and received approval for next phase',
      actionRequired: true
    },
    { 
      id: '2', 
      name: 'Mike Chen', 
      number: '+1 (555) 789-0123', 
      type: 'inbound', 
      timestamp: '9:15 AM', 
      duration: '5:23', 
      date: 'Today',
      sentiment: 'neutral',
      priority: 'normal',
      frequentContact: true,
      callQuality: 'good',
      keywords: ['meeting', 'schedule'],
      summary: 'Quick check-in about meeting schedule'
    },
    { 
      id: '3', 
      name: 'Dr. Smith Office', 
      number: '+1 (555) 234-5678', 
      type: 'missed', 
      timestamp: '8:45 AM', 
      duration: '0:00', 
      date: 'Today',
      sentiment: 'urgent',
      priority: 'high',
      frequentContact: false,
      actionRequired: true,
      summary: 'Missed call from medical office - likely appointment related'
    },
    { 
      id: '4', 
      name: 'John Smith', 
      number: '+1 (555) 987-6543', 
      type: 'inbound', 
      timestamp: '4:20 PM', 
      duration: '8:12', 
      date: 'Yesterday',
      sentiment: 'positive',
      priority: 'normal',
      frequentContact: true,
      callQuality: 'excellent',
      keywords: ['support', 'resolution'],
      summary: 'Customer support call with positive resolution'
    },
    { 
      id: '5', 
      name: 'Conference Bridge', 
      number: '+1 (555) 100-2000', 
      type: 'outbound', 
      timestamp: '2:00 PM', 
      duration: '45:30', 
      date: 'Yesterday',
      sentiment: 'neutral',
      priority: 'normal',
      frequentContact: false,
      callQuality: 'good',
      keywords: ['conference', 'team', 'updates'],
      summary: 'Weekly team conference call with updates and planning'
    },
    { 
      id: '6', 
      name: 'Unknown', 
      number: '+1 (555) 999-8888', 
      type: 'missed', 
      timestamp: '11:30 AM', 
      duration: '0:00', 
      date: 'Yesterday',
      sentiment: 'negative',
      priority: 'low',
      frequentContact: false,
      summary: 'Unknown caller - possibly spam'
    }
  ]

  // Mock parked calls data
  const parkedCalls: ParkedCall[] = [
    { id: '1', caller: 'Client Services', number: '+1 (555) 400-5000', parkSlot: '701', parkedAt: '5 min ago', duration: '2:15' },
    { id: '2', caller: 'Regional Manager', number: '+1 (555) 300-4000', parkSlot: '702', parkedAt: '12 min ago', duration: '7:45' }
  ]

  const dialPadNumbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['*', '0', '#']
  ]

  const handleDial = (digit: string) => {
    setDialNumber(prev => prev + digit)
  }

  const handleCall = () => {
    if (dialNumber) {
      console.log('Calling:', dialNumber)
      // Implement call logic
    }
  }

  const clearNumber = () => {
    setDialNumber('')
  }

  const backspace = () => {
    setDialNumber(prev => prev.slice(0, -1))
  }

  const pickupParkedCall = (parkSlot: string) => {
    console.log('Picking up parked call from slot:', parkSlot)
    // Implement pickup logic
  }

  const groupedCalls = callHistory.reduce((acc, call) => {
    if (!acc[call.date]) {
      acc[call.date] = []
    }
    acc[call.date].push(call)
    return acc
  }, {} as Record<string, CallRecord[]>)

  const getCallIcon = (type: string) => {
    switch (type) {
      case 'inbound': return '↙'
      case 'outbound': return '↗'
      case 'missed': return '✗'
      default: return '—'
    }
  }

  const getCallColor = (type: string) => {
    switch (type) {
      case 'inbound': return 'bg-blue-100 text-blue-700'
      case 'outbound': return 'bg-green-100 text-green-700'
      case 'missed': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div>
        <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Calls
        </h1>
        <p className="text-body-l text-[var(--ds-color-text-muted)]">
          Manage your call activity and dial new numbers
        </p>
      </div>

      {/* AI Call Analysis Summary */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-4)]">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-body-l">AI</span>
          </div>
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
              Call Analysis
            </h3>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              AI-powered insights from your recent conversations
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="text-title-m text-green-700 font-bold mb-[var(--ds-space-1)]">3</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Positive calls today</p>
            <Badge variant="success" size="sm" className="mt-[var(--ds-space-1)]">+2 from yesterday</Badge>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="text-title-m text-red-700 font-bold mb-[var(--ds-space-1)]">2</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Actions required</p>
            <Badge variant="error" size="sm" className="mt-[var(--ds-space-1)]">High priority</Badge>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="text-title-m text-blue-700 font-bold mb-[var(--ds-space-1)]">4</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">VIP contacts called</p>
            <Badge variant="info" size="sm" className="mt-[var(--ds-space-1)]">Frequent</Badge>
          </div>
          
          <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)]">
            <div className="text-title-m text-purple-700 font-bold mb-[var(--ds-space-1)]">Excellent</div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Average call quality</p>
            <Badge variant="success" size="sm" className="mt-[var(--ds-space-1)]">HD Audio</Badge>
          </div>
        </div>
      </Card>

      {/* Tab Navigation */}
      <div className="flex space-x-[var(--ds-space-1)] bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-md)]">
        {(['recent', 'parked', 'dial'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] text-body-m font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-[var(--ds-color-intent-primary)] shadow-sm'
                : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
            }`}
          >
            {tab === 'recent' && 'Recent Calls'}
            {tab === 'parked' && `Parked Calls ${parkedCalls.length > 0 ? `(${parkedCalls.length})` : ''}`}
            {tab === 'dial' && 'Dial'}
          </button>
        ))}
      </div>

      {/* Recent Calls Tab */}
      {activeTab === 'recent' && (
        <div className="space-y-[var(--ds-space-6)]">
          {Object.entries(groupedCalls).map(([date, calls]) => (
            <div key={date}>
              <h2 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                {date}
              </h2>
              <Card className="divide-y divide-[var(--ds-color-border-subtle)]">
                {calls.map((call) => (
                  <div key={call.id} className="p-[var(--ds-space-4)] hover:bg-[var(--ds-color-bg-muted)] transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-[var(--ds-space-4)]">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getCallColor(call.type)}`}>
                          <span className="text-body-s font-bold">
                            {getCallIcon(call.type)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                              {call.name}
                            </p>
                            {call.priority === 'high' && (
                              <Badge variant="warning" size="sm">Priority</Badge>
                            )}
                            {call.frequentContact && (
                              <Badge variant="info" size="sm">VIP</Badge>
                            )}
                            {call.actionRequired && (
                              <Badge variant="error" size="sm">Action Required</Badge>
                            )}
                          </div>
                          <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                            <p className="text-body-s text-[var(--ds-color-text-muted)]">
                              {call.number} • {call.timestamp}
                            </p>
                            {call.sentiment && (
                              <span className={`text-body-xs px-[var(--ds-space-1)] py-[var(--ds-space-0-5)] rounded-[var(--ds-radius-sm)] ${
                                call.sentiment === 'positive' ? 'bg-green-100 text-green-700' :
                                call.sentiment === 'urgent' ? 'bg-red-100 text-red-700' :
                                call.sentiment === 'negative' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                              }`}>
                                AI: {call.sentiment}
                              </span>
                            )}
                            {call.callQuality && (
                              <span className={`text-body-xs px-[var(--ds-space-1)] py-[var(--ds-space-0-5)] rounded-[var(--ds-radius-sm)] ${
                                call.callQuality === 'excellent' ? 'bg-green-100 text-green-700' :
                                call.callQuality === 'good' ? 'bg-blue-100 text-blue-700' :
                                call.callQuality === 'fair' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {call.callQuality} quality
                              </span>
                            )}
                          </div>
                          {call.summary && (
                            <p className="text-body-s text-[var(--ds-color-text-muted)] italic">
                              "{call.summary}"
                            </p>
                          )}
                          {call.keywords && call.keywords.length > 0 && (
                            <div className="flex flex-wrap gap-[var(--ds-space-1)] mt-[var(--ds-space-1)]">
                              {call.keywords.map((keyword, index) => (
                                <span key={index} className="text-body-xs px-[var(--ds-space-1)] py-[var(--ds-space-0-5)] bg-[var(--ds-color-bg-subtle)] text-[var(--ds-color-text-muted)] rounded-[var(--ds-radius-sm)]">
                                  {keyword}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">
                          {call.duration}
                        </span>
                        <Button variant="ghost" size="sm">
                          Call Back
                        </Button>
                        <Button variant="ghost" size="sm">
                          Add to Contacts
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          ))}
        </div>
      )}

      {/* Parked Calls Tab */}
      {activeTab === 'parked' && (
        <div>
          {parkedCalls.length > 0 ? (
            <Card className="divide-y divide-[var(--ds-color-border-subtle)]">
              {parkedCalls.map((call) => (
                <div key={call.id} className="p-[var(--ds-space-6)]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-[var(--ds-space-4)]">
                      <div className="w-12 h-12 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center">
                        <span className="text-body-l font-bold">P</span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                          <p className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                            {call.caller}
                          </p>
                          <Badge variant="warning" size="sm">
                            Slot {call.parkSlot}
                          </Badge>
                        </div>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          {call.number} • Parked {call.parkedAt} • Duration: {call.duration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <Button 
                        variant="primary" 
                        size="sm"
                        onClick={() => pickupParkedCall(call.parkSlot)}
                      >
                        Pickup Call
                      </Button>
                      <Button variant="ghost" size="sm">
                        Transfer
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </Card>
          ) : (
            <Card className="p-[var(--ds-space-12)] text-center">
              <div className="w-16 h-16 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-4)]">
                <span className="text-[var(--ds-color-text-muted)] text-title-m">P</span>
              </div>
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                No parked calls
              </h3>
              <p className="text-body-l text-[var(--ds-color-text-muted)]">
                Parked calls will appear here for easy pickup
              </p>
            </Card>
          )}
        </div>
      )}

      {/* Dial Tab */}
      {activeTab === 'dial' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-8)]">
          {/* Click-to-Call Entry */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Enter Number
            </h3>
            <div className="mb-[var(--ds-space-6)]">
              <input
                type="tel"
                value={dialNumber}
                onChange={(e) => setDialNumber(e.target.value)}
                placeholder="Enter phone number or extension"
                className="w-full px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-center text-title-l border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] mb-[var(--ds-space-4)]"
              />
              <div className="flex space-x-[var(--ds-space-2)]">
                <Button 
                  variant="primary" 
                  size="md" 
                  className="flex-1"
                  onClick={handleCall}
                  disabled={!dialNumber}
                >
                  Call
                </Button>
                <Button 
                  variant="ghost" 
                  size="md"
                  onClick={clearNumber}
                >
                  Clear
                </Button>
              </div>
            </div>
            
            {/* Quick Dial Shortcuts */}
            <div className="border-t border-[var(--ds-color-border-default)] pt-[var(--ds-space-4)]">
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                Quick Dial
              </h4>
              <div className="grid grid-cols-2 gap-[var(--ds-space-2)]">
                <Button variant="secondary" size="sm" onClick={() => setDialNumber('911')}>
                  Emergency (911)
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setDialNumber('0')}>
                  Operator (0)
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setDialNumber('*97')}>
                  Voicemail (*97)
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setDialNumber('*70')}>
                  Park Pickup (*70)
                </Button>
              </div>
            </div>
          </Card>

          {/* Dial Pad */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Dial Pad
            </h3>
            <div className="space-y-[var(--ds-space-3)]">
              {dialPadNumbers.map((row, rowIndex) => (
                <div key={rowIndex} className="grid grid-cols-3 gap-[var(--ds-space-3)]">
                  {row.map((digit) => (
                    <button
                      key={digit}
                      onClick={() => handleDial(digit)}
                      className="h-12 bg-[var(--ds-color-bg-muted)] hover:bg-[var(--ds-color-bg-subtle)] rounded-[var(--ds-radius-md)] text-title-m font-medium text-[var(--ds-color-text-primary)] transition-colors"
                    >
                      {digit}
                    </button>
                  ))}
                </div>
              ))}
              <div className="grid grid-cols-3 gap-[var(--ds-space-3)]">
                <div></div>
                <button
                  onClick={backspace}
                  className="h-12 bg-[var(--ds-color-bg-muted)] hover:bg-[var(--ds-color-bg-subtle)] rounded-[var(--ds-radius-md)] text-title-m font-medium text-[var(--ds-color-text-primary)] transition-colors"
                >
                  ⌫
                </button>
                <div></div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Call Controls - Always Visible */}
      <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="flex items-center justify-between">
          <div className="text-[var(--ds-color-text-primary)]">
            <p className="text-body-m font-medium">Extension: 1234</p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              Direct: +1 (555) 123-4567
            </p>
          </div>
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <div className="flex items-center space-x-[var(--ds-space-1)]">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-body-s text-[var(--ds-color-text-muted)]">Available</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}