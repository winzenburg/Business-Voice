import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'

interface ForwardingRule {
  id: string
  name: string
  condition: 'always' | 'busy' | 'no_answer' | 'unavailable'
  destination: string
  enabled: boolean
}

interface SequentialRingDevice {
  id: string
  name: string
  number: string
  ringDelay: number
  enabled: boolean
}

export const Forwarding: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'basic' | 'sequential' | 'find_me'>('basic')
  const [forwardingEnabled, setForwardingEnabled] = useState(false)
  const [forwardingNumber, setForwardingNumber] = useState('')
  
  // Sequential Ring state
  const [sequentialRingEnabled, setSequentialRingEnabled] = useState(false)
  const [devices, setDevices] = useState<SequentialRingDevice[]>([
    { id: '1', name: 'Desk Phone', number: '+1 (555) 123-4567', ringDelay: 0, enabled: true },
    { id: '2', name: 'Mobile Phone', number: '+1 (555) 987-6543', ringDelay: 10, enabled: true },
    { id: '3', name: 'Home Phone', number: '+1 (555) 456-7890', ringDelay: 20, enabled: false }
  ])
  
  // Find Me/Follow Me state
  const [findMeEnabled, setFindMeEnabled] = useState(true)
  const [findMeRings, setFindMeRings] = useState(4)
  const [findMeDevices, setFindMeDevices] = useState([
    { id: '1', name: 'Primary Extension', number: '1234', enabled: true, order: 1 },
    { id: '2', name: 'Mobile', number: '+1 (555) 987-6543', enabled: true, order: 2 },
    { id: '3', name: 'Home Office', number: '+1 (555) 456-7890', enabled: false, order: 3 }
  ])

  const forwardingRules: ForwardingRule[] = [
    { id: '1', name: 'Forward Always', condition: 'always', destination: forwardingNumber, enabled: forwardingEnabled },
    { id: '2', name: 'Forward When Busy', condition: 'busy', destination: '+1 (555) 999-0000', enabled: false },
    { id: '3', name: 'Forward No Answer', condition: 'no_answer', destination: 'Voicemail', enabled: true },
    { id: '4', name: 'Forward When Unavailable', condition: 'unavailable', destination: 'Voicemail', enabled: true }
  ]

  const updateDeviceEnabled = (id: string, enabled: boolean) => {
    setDevices(prev => prev.map(device => 
      device.id === id ? { ...device, enabled } : device
    ))
  }

  const updateDeviceDelay = (id: string, delay: number) => {
    setDevices(prev => prev.map(device => 
      device.id === id ? { ...device, ringDelay: delay } : device
    ))
  }

  const addDevice = () => {
    const newDevice: SequentialRingDevice = {
      id: Date.now().toString(),
      name: 'New Device',
      number: '',
      ringDelay: 30,
      enabled: false
    }
    setDevices(prev => [...prev, newDevice])
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div>
        <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Call Forwarding & Routing
        </h1>
        <p className="text-body-l text-[var(--ds-color-text-muted)]">
          Configure how your calls are routed and forwarded
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-[var(--ds-space-1)] bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-md)]">
        {(['basic', 'sequential', 'find_me'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] text-body-m font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-[var(--ds-color-intent-primary)] shadow-sm'
                : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
            }`}
          >
            {tab === 'basic' && 'Basic Forwarding'}
            {tab === 'sequential' && 'Sequential Ring'}
            {tab === 'find_me' && 'Find Me/Follow Me'}
          </button>
        ))}
      </div>

      {/* Basic Forwarding Tab */}
      {activeTab === 'basic' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Quick Setup */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Forward All Calls
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="flex items-center space-x-[var(--ds-space-4)]">
                <button
                  onClick={() => setForwardingEnabled(!forwardingEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    forwardingEnabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      forwardingEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className="text-body-m text-[var(--ds-color-text-primary)]">
                  Enable call forwarding
                </span>
              </div>
              
              <div className="flex space-x-[var(--ds-space-3)]">
                <input
                  type="tel"
                  value={forwardingNumber}
                  onChange={(e) => setForwardingNumber(e.target.value)}
                  placeholder="Enter forwarding number"
                  className="flex-1 px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                  disabled={!forwardingEnabled}
                />
                <Button variant="primary" size="md" disabled={!forwardingEnabled || !forwardingNumber}>
                  Save
                </Button>
              </div>
              
              {forwardingEnabled && forwardingNumber && (
                <div className="p-[var(--ds-space-3)] bg-green-50 border border-green-200 rounded-[var(--ds-radius-md)]">
                  <p className="text-body-s text-green-800">
                    All calls will be forwarded to {forwardingNumber}
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Advanced Rules */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Conditional Forwarding Rules
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              {forwardingRules.map((rule) => (
                <div key={rule.id} className="flex items-center justify-between p-[var(--ds-space-4)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                  <div className="flex items-center space-x-[var(--ds-space-4)]">
                    <button
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        rule.enabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}
                    >
                      <span
                        className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                          rule.enabled ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                    <div>
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {rule.name}
                      </p>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        Forward to: {rule.destination || 'Not set'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    {rule.enabled && (
                      <Badge variant="success" size="sm">Active</Badge>
                    )}
                    <Button variant="ghost" size="sm">
                      Configure
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Sequential Ring Tab */}
      {activeTab === 'sequential' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <div>
                <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                  Sequential Ring
                </h3>
                <p className="text-body-m text-[var(--ds-color-text-muted)]">
                  Ring multiple devices in sequence until answered
                </p>
              </div>
              <button
                onClick={() => setSequentialRingEnabled(!sequentialRingEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  sequentialRingEnabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    sequentialRingEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="space-y-[var(--ds-space-4)]">
              {devices.map((device, index) => (
                <div key={device.id} className="flex items-center space-x-[var(--ds-space-4)] p-[var(--ds-space-4)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                  <div className="w-8 h-8 bg-[var(--ds-color-intent-primary)] text-white rounded-full flex items-center justify-center text-body-s font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                      {device.name}
                    </p>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {device.number}
                    </p>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className="flex items-center space-x-[var(--ds-space-2)]">
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">
                        Delay: {device.ringDelay}s
                      </span>
                      <input
                        type="range"
                        min="0"
                        max="60"
                        value={device.ringDelay}
                        onChange={(e) => updateDeviceDelay(device.id, parseInt(e.target.value))}
                        className="w-16"
                        disabled={!sequentialRingEnabled}
                      />
                    </div>
                    <button
                      onClick={() => updateDeviceEnabled(device.id, !device.enabled)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        device.enabled && sequentialRingEnabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}
                      disabled={!sequentialRingEnabled}
                    >
                      <span
                        className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                          device.enabled && sequentialRingEnabled ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              ))}
              
              <Button 
                variant="secondary" 
                size="md" 
                onClick={addDevice}
                disabled={!sequentialRingEnabled}
                className="w-full"
              >
                Add Device
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Find Me/Follow Me Tab */}
      {activeTab === 'find_me' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <div>
                <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                  Find Me/Follow Me
                </h3>
                <p className="text-body-m text-[var(--ds-color-text-muted)]">
                  Ring all configured devices simultaneously
                </p>
              </div>
              <button
                onClick={() => setFindMeEnabled(!findMeEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  findMeEnabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    findMeEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Ring Duration Settings */}
            <div className="mb-[var(--ds-space-6)] p-[var(--ds-space-4)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
              <label className="block text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Ring Duration: {findMeRings} rings
              </label>
              <input
                type="range"
                min="2"
                max="10"
                value={findMeRings}
                onChange={(e) => setFindMeRings(parseInt(e.target.value))}
                className="w-full"
                disabled={!findMeEnabled}
              />
              <div className="flex justify-between text-body-xs text-[var(--ds-color-text-muted)] mt-[var(--ds-space-1)]">
                <span>2 rings</span>
                <span>10 rings</span>
              </div>
            </div>

            {/* Device List */}
            <div className="space-y-[var(--ds-space-3)]">
              <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                Ring These Devices
              </h4>
              {findMeDevices.map((device) => (
                <div key={device.id} className="flex items-center justify-between p-[var(--ds-space-4)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className="w-10 h-10 bg-[var(--ds-color-intent-primary)] text-white rounded-full flex items-center justify-center text-body-s font-bold">
                      {device.order}
                    </div>
                    <div>
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {device.name}
                      </p>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">
                        {device.number}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    {device.enabled && findMeEnabled && (
                      <Badge variant="success" size="sm">Active</Badge>
                    )}
                    <button
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        device.enabled && findMeEnabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                      }`}
                      disabled={!findMeEnabled}
                    >
                      <span
                        className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                          device.enabled && findMeEnabled ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
              
              <Button 
                variant="secondary" 
                size="md"
                disabled={!findMeEnabled}
                className="w-full"
              >
                Add Phone Number
              </Button>
            </div>
          </Card>

          {/* Advanced Settings */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Advanced Settings
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Ring external numbers
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Allow Find Me to ring mobile and external numbers
                  </p>
                </div>
                <button className="relative inline-flex h-5 w-9 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                  <span className="inline-block h-3 w-3 transform rounded-full bg-white translate-x-5" />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body-m text-[var(--ds-color-text-primary)]">
                    Caller ID announcement
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    Announce caller ID before connecting external calls
                  </p>
                </div>
                <button className="relative inline-flex h-5 w-9 items-center rounded-full bg-[var(--ds-color-bg-muted)]">
                  <span className="inline-block h-3 w-3 transform rounded-full bg-white translate-x-1" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Save Actions */}
      <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <p className="text-body-m text-[var(--ds-color-text-primary)]">
            Changes are saved automatically
          </p>
          <div className="flex space-x-[var(--ds-space-2)]">
            <Button variant="ghost" size="sm">
              Reset to Default
            </Button>
            <Button variant="secondary" size="sm">
              Test Settings
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}