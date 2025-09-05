import React, { useState, useEffect } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface ActiveCall {
  id: string
  caller: string
  number: string
  startTime: Date
  status: 'active' | 'holding' | 'transferring' | 'conferencing'
  direction: 'inbound' | 'outbound'
  line: number
  transferTarget?: string
  holdDuration?: number
  isRecording?: boolean
}

interface Extension {
  id: string
  number: string
  name: string
  department: string
  status: 'available' | 'busy' | 'dnd' | 'offline'
  isTransferTarget: boolean
}

interface TransferContact {
  id: string
  name: string
  number: string
  category: 'internal' | 'external' | 'department' | 'hunt_group'
  quickAccess: boolean
}

export const CallControl: React.FC = () => {
  const [activeCalls, setActiveCalls] = useState<ActiveCall[]>([])
  const [selectedCall, setSelectedCall] = useState<string | null>(null)
  const [transferMode, setTransferMode] = useState<'blind' | 'attended' | null>(null)
  const [transferNumber, setTransferNumber] = useState('')
  const [showTransferPanel, setShowTransferPanel] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  // Mock active calls
  useEffect(() => {
    setActiveCalls([
      {
        id: '1',
        caller: 'Sarah Wilson',
        number: '+1 (555) 123-4567',
        startTime: new Date(Date.now() - 180000), // 3 minutes ago
        status: 'active',
        direction: 'inbound',
        line: 1,
        isRecording: true
      },
      {
        id: '2', 
        caller: 'Mike Chen',
        number: '+1 (555) 789-0123',
        startTime: new Date(Date.now() - 450000), // 7.5 minutes ago
        status: 'holding',
        direction: 'outbound',
        line: 2,
        holdDuration: 120 // 2 minutes on hold
      }
    ])
  }, [])

  // Update timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Mock extensions and contacts
  const extensions: Extension[] = [
    { id: '1', number: '1001', name: 'John Doe', department: 'Sales', status: 'available', isTransferTarget: true },
    { id: '2', number: '1002', name: 'Jane Smith', department: 'Support', status: 'busy', isTransferTarget: true },
    { id: '3', number: '1003', name: 'Bob Johnson', department: 'Engineering', status: 'available', isTransferTarget: true },
    { id: '4', number: '1004', name: 'Lisa Chen', department: 'Marketing', status: 'dnd', isTransferTarget: false },
  ]

  const transferContacts: TransferContact[] = [
    { id: '1', name: 'Sales Department', number: '2000', category: 'hunt_group', quickAccess: true },
    { id: '2', name: 'Support Queue', number: '2001', category: 'hunt_group', quickAccess: true },
    { id: '3', name: 'Reception', number: '1000', category: 'internal', quickAccess: true },
    { id: '4', name: 'IT Helpdesk', number: '2002', category: 'department', quickAccess: true },
    { id: '5', name: 'Emergency Line', number: '911', category: 'external', quickAccess: true },
  ]

  const formatDuration = (startTime: Date) => {
    const duration = Math.floor((currentTime.getTime() - startTime.getTime()) / 1000)
    const minutes = Math.floor(duration / 60)
    const seconds = duration % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleHold = (callId: string) => {
    setActiveCalls(prev => prev.map(call => 
      call.id === callId 
        ? { ...call, status: call.status === 'holding' ? 'active' : 'holding', holdDuration: 0 }
        : call
    ))
  }

  const handleTransfer = (callId: string, type: 'blind' | 'attended') => {
    setSelectedCall(callId)
    setTransferMode(type)
    setShowTransferPanel(true)
  }

  const executeTransfer = () => {
    if (!selectedCall || !transferNumber) return

    setActiveCalls(prev => prev.map(call => 
      call.id === selectedCall 
        ? { ...call, status: 'transferring', transferTarget: transferNumber }
        : call
    ))

    // Simulate transfer completion after 2 seconds
    setTimeout(() => {
      setActiveCalls(prev => prev.filter(call => call.id !== selectedCall))
      setShowTransferPanel(false)
      setSelectedCall(null)
      setTransferMode(null)
      setTransferNumber('')
    }, 2000)
  }

  const handleEndCall = (callId: string) => {
    setActiveCalls(prev => prev.filter(call => call.id !== callId))
  }

  const handleMute = (callId: string) => {
    console.log(`Toggle mute for call ${callId}`)
  }

  const handleRecord = (callId: string) => {
    setActiveCalls(prev => prev.map(call => 
      call.id === callId 
        ? { ...call, isRecording: !call.isRecording }
        : call
    ))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'success'
      case 'holding': return 'warning'
      case 'transferring': return 'info'
      case 'conferencing': return 'secondary'
      default: return 'info'
    }
  }

  const getExtensionStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'success'
      case 'busy': return 'error'
      case 'dnd': return 'warning'
      case 'offline': return 'ghost'
      default: return 'info'
    }
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div>
        <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Call Control Center
        </h1>
        <p className="text-body-l text-[var(--ds-color-text-muted)]">
          Manage active calls with one-touch hold and transfer
        </p>
      </div>

      {/* Active Calls Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
        <Card className="p-[var(--ds-space-4)]">
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="w-12 h-12 bg-[var(--ds-color-intent-success)] rounded-full flex items-center justify-center">
              <Icon name="phone" size="lg" className="text-white" />
            </div>
            <div>
              <p className="text-title-l text-[var(--ds-color-intent-success)]">
                {activeCalls.filter(c => c.status === 'active').length}
              </p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Active Calls</p>
            </div>
          </div>
        </Card>

        <Card className="p-[var(--ds-space-4)]">
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="w-12 h-12 bg-[var(--ds-color-intent-warning)] rounded-full flex items-center justify-center">
              <Icon name="pause" size="lg" className="text-white" />
            </div>
            <div>
              <p className="text-title-l text-[var(--ds-color-intent-warning)]">
                {activeCalls.filter(c => c.status === 'holding').length}
              </p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">On Hold</p>
            </div>
          </div>
        </Card>

        <Card className="p-[var(--ds-space-4)]">
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <div className="w-12 h-12 bg-[var(--ds-color-intent-info)] rounded-full flex items-center justify-center">
              <Icon name="phone-forwarded" size="lg" className="text-white" />
            </div>
            <div>
              <p className="text-title-l text-[var(--ds-color-intent-info)]">
                {activeCalls.filter(c => c.status === 'transferring').length}
              </p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Transferring</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Active Calls List */}
      <div className="space-y-[var(--ds-space-4)]">
        {activeCalls.map((call) => (
          <Card key={call.id} className="p-[var(--ds-space-6)]">
            <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
              <div className="flex items-center space-x-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <div className={`w-3 h-3 rounded-full ${
                    call.status === 'active' ? 'bg-green-500 animate-pulse' : 
                    call.status === 'holding' ? 'bg-yellow-500 animate-pulse' : 
                    'bg-blue-500 animate-pulse'
                  }`} />
                  <span className="text-body-s font-medium text-[var(--ds-color-text-muted)]">
                    Line {call.line}
                  </span>
                </div>
                <div>
                  <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                    {call.caller}
                  </h3>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <span className="text-body-s text-[var(--ds-color-text-muted)]">
                      {call.number}
                    </span>
                    <Badge variant={getStatusColor(call.status)} size="sm">
                      {call.status === 'holding' ? 'On Hold' : 
                       call.status === 'transferring' ? 'Transferring' : 'Active'}
                    </Badge>
                    {call.direction === 'inbound' && (
                      <Badge variant="ghost" size="sm">
                        <Icon name="phone-incoming" size="sm" className="mr-[var(--ds-space-1)]" />
                        Inbound
                      </Badge>
                    )}
                    {call.direction === 'outbound' && (
                      <Badge variant="ghost" size="sm">
                        <Icon name="phone-outgoing" size="sm" className="mr-[var(--ds-space-1)]" />
                        Outbound
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-[var(--ds-space-4)]">
                <div className="text-right">
                  <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                    {formatDuration(call.startTime)}
                  </p>
                  {call.status === 'holding' && call.holdDuration && (
                    <p className="text-body-s text-[var(--ds-color-text-warning)]">
                      Hold: {Math.floor(call.holdDuration / 60)}:{(call.holdDuration % 60).toString().padStart(2, '0')}
                    </p>
                  )}
                  {call.transferTarget && (
                    <p className="text-body-s text-[var(--ds-color-text-info)]">
                      → {call.transferTarget}
                    </p>
                  )}
                </div>
                {call.isRecording && (
                  <div className="flex items-center space-x-[var(--ds-space-1)] text-red-600">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-body-xs">REC</span>
                  </div>
                )}
              </div>
            </div>

            {/* Call Control Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-[var(--ds-space-2)]">
              {/* Primary Actions */}
              <Button
                variant={call.status === 'holding' ? 'primary' : 'secondary'}
                size="md"
                onClick={() => handleHold(call.id)}
                disabled={call.status === 'transferring'}
              >
                <Icon 
                  name={call.status === 'holding' ? 'play' : 'pause'} 
                  size="sm" 
                  className="mr-[var(--ds-space-1)]" 
                />
                {call.status === 'holding' ? 'Resume' : 'Hold'}
              </Button>

              <Button
                variant="secondary"
                size="md"
                onClick={() => handleTransfer(call.id, 'blind')}
                disabled={call.status === 'transferring'}
              >
                <Icon name="phone-forwarded" size="sm" className="mr-[var(--ds-space-1)]" />
                Transfer
              </Button>

              <Button
                variant="ghost"
                size="md"
                onClick={() => handleTransfer(call.id, 'attended')}
                disabled={call.status === 'transferring'}
              >
                <Icon name="users" size="sm" className="mr-[var(--ds-space-1)]" />
                Consult
              </Button>

              <Button
                variant="ghost"
                size="md"
                onClick={() => handleMute(call.id)}
                disabled={call.status === 'transferring'}
              >
                <Icon name="mic-off" size="sm" className="mr-[var(--ds-space-1)]" />
                Mute
              </Button>

              <Button
                variant={call.isRecording ? 'error' : 'ghost'}
                size="md"
                onClick={() => handleRecord(call.id)}
                disabled={call.status === 'transferring'}
              >
                <Icon name="activity" size="sm" className="mr-[var(--ds-space-1)]" />
                {call.isRecording ? 'Stop Rec' : 'Record'}
              </Button>

              <Button
                variant="error"
                size="md"
                onClick={() => handleEndCall(call.id)}
              >
                <Icon name="phone-off" size="sm" className="mr-[var(--ds-space-1)]" />
                End Call
              </Button>
            </div>
          </Card>
        ))}

        {/* No Active Calls */}
        {activeCalls.length === 0 && (
          <Card className="p-[var(--ds-space-12)] text-center">
            <div className="w-16 h-16 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center mx-auto mb-[var(--ds-space-4)]">
              <Icon name="phone" size="lg" colorToken="ds-color-text-muted" />
            </div>
            <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
              No Active Calls
            </h3>
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Call controls will appear here when you have active calls
            </p>
          </Card>
        )}
      </div>

      {/* Transfer Panel Modal */}
      {showTransferPanel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-[var(--ds-space-4)] p-[var(--ds-space-6)]">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <h3 className="text-title-l text-[var(--ds-color-text-primary)]">
                {transferMode === 'attended' ? 'Attended Transfer' : 'Blind Transfer'}
              </h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowTransferPanel(false)}
              >
                <Icon name="x" size="sm" />
              </Button>
            </div>

            {/* Transfer Number Input */}
            <div className="mb-[var(--ds-space-4)]">
              <label htmlFor="transfer-number" className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Transfer To
              </label>
              <div className="flex space-x-[var(--ds-space-2)]">
                <input
                  id="transfer-number"
                  type="tel"
                  value={transferNumber}
                  onChange={(e) => setTransferNumber(e.target.value)}
                  placeholder="Extension or phone number"
                  className="flex-1 px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
                <Button 
                  variant="primary" 
                  size="md" 
                  onClick={executeTransfer}
                  disabled={!transferNumber}
                >
                  Transfer
                </Button>
              </div>
            </div>

            {/* Quick Transfer Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
              {/* Internal Extensions */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Extensions
                </h4>
                <div className="space-y-[var(--ds-space-2)] max-h-48 overflow-y-auto">
                  {extensions.map((ext) => (
                    <button
                      key={ext.id}
                      onClick={() => setTransferNumber(ext.number)}
                      disabled={!ext.isTransferTarget || ext.status === 'offline'}
                      className={`w-full flex items-center justify-between p-[var(--ds-space-3)] border rounded-[var(--ds-radius-md)] text-left transition-colors ${
                        ext.isTransferTarget && ext.status !== 'offline'
                          ? 'border-[var(--ds-color-border-default)] hover:bg-[var(--ds-color-bg-muted)]'
                          : 'border-[var(--ds-color-border-subtle)] opacity-50'
                      }`}
                    >
                      <div>
                        <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                          {ext.name}
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Ext {ext.number} • {ext.department}
                        </p>
                      </div>
                      <Badge variant={getExtensionStatusColor(ext.status)} size="sm">
                        {ext.status}
                      </Badge>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Access Contacts */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Quick Access
                </h4>
                <div className="space-y-[var(--ds-space-2)] max-h-48 overflow-y-auto">
                  {transferContacts.filter(c => c.quickAccess).map((contact) => (
                    <button
                      key={contact.id}
                      onClick={() => setTransferNumber(contact.number)}
                      className="w-full flex items-center justify-between p-[var(--ds-space-3)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] text-left hover:bg-[var(--ds-color-bg-muted)] transition-colors"
                    >
                      <div>
                        <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                          {contact.name}
                        </p>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          {contact.number}
                        </p>
                      </div>
                      <Badge 
                        variant={
                          contact.category === 'hunt_group' ? 'info' :
                          contact.category === 'department' ? 'secondary' :
                          contact.category === 'external' ? 'warning' : 'ghost'
                        } 
                        size="sm"
                      >
                        {contact.category.replace('_', ' ')}
                      </Badge>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Transfer Mode Info */}
            <div className="mt-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-[var(--ds-color-bg-info-subtle)] rounded-[var(--ds-radius-md)]">
              <div className="flex items-start space-x-[var(--ds-space-2)]">
                <Icon name="info" size="sm" colorToken="ds-color-intent-info" className="mt-0.5" />
                <div>
                  <p className="text-body-s text-[var(--ds-color-intent-info)] font-medium">
                    {transferMode === 'attended' ? 'Attended Transfer' : 'Blind Transfer'}
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {transferMode === 'attended' 
                      ? 'You will speak with the transfer target before completing the transfer'
                      : 'The call will be transferred immediately without consultation'
                    }
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}