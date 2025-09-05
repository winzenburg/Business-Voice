import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface ClickToCallWidget {
  id: string
  name: string
  website: string
  status: 'active' | 'inactive' | 'pending'
  installDate: string
  lastUsed: string
  callsToday: number
  totalCalls: number
  settings: {
    autoDetect: boolean
    formatNumbers: boolean
    showPopup: boolean
    clickAction: 'direct_dial' | 'confirm' | 'add_to_queue'
    enableShortcuts: boolean
    enableHighlight: boolean
  }
}

interface CallHistory {
  id: string
  number: string
  contact?: string
  website: string
  timestamp: string
  duration: string
  direction: 'outbound' | 'inbound'
  status: 'completed' | 'missed' | 'failed'
  notes?: string
}

interface BrowserExtension {
  browser: 'chrome' | 'edge' | 'firefox' | 'safari'
  installed: boolean
  version?: string
  lastSync?: string
}

export const EnhancedClickToCall: React.FC = () => {
  const [activeView, setActiveView] = useState<'widgets' | 'history' | 'settings'>('widgets')
  const [selectedWidget, setSelectedWidget] = useState<string | null>(null)
  const [dialNumber, setDialNumber] = useState('')
  const [showInstallGuide, setShowInstallGuide] = useState(false)

  // Mock data
  const widgets: ClickToCallWidget[] = [
    {
      id: '1',
      name: 'CRM Integration',
      website: 'crm.company.com',
      status: 'active',
      installDate: '2024-01-15',
      lastUsed: '2 min ago',
      callsToday: 45,
      totalCalls: 1234,
      settings: {
        autoDetect: true,
        formatNumbers: true,
        showPopup: true,
        clickAction: 'confirm',
        enableShortcuts: true,
        enableHighlight: true
      }
    },
    {
      id: '2',
      name: 'Support Portal',
      website: 'support.company.com',
      status: 'active',
      installDate: '2024-01-20',
      lastUsed: '1 hour ago',
      callsToday: 12,
      totalCalls: 567,
      settings: {
        autoDetect: true,
        formatNumbers: true,
        showPopup: false,
        clickAction: 'direct_dial',
        enableShortcuts: false,
        enableHighlight: true
      }
    },
    {
      id: '3',
      name: 'Email Client',
      website: 'mail.google.com',
      status: 'pending',
      installDate: '2024-02-01',
      lastUsed: 'Never',
      callsToday: 0,
      totalCalls: 0,
      settings: {
        autoDetect: false,
        formatNumbers: true,
        showPopup: true,
        clickAction: 'add_to_queue',
        enableShortcuts: true,
        enableHighlight: false
      }
    }
  ]

  const callHistory: CallHistory[] = [
    {
      id: '1',
      number: '+1 (555) 456-7890',
      contact: 'Sarah Johnson',
      website: 'crm.company.com',
      timestamp: '10:30 AM',
      duration: '5:23',
      direction: 'outbound',
      status: 'completed',
      notes: 'Discussed Q4 planning'
    },
    {
      id: '2',
      number: '+1 (555) 234-5678',
      website: 'support.company.com',
      timestamp: '9:45 AM',
      duration: '12:45',
      direction: 'outbound',
      status: 'completed'
    },
    {
      id: '3',
      number: '+1 (555) 789-0123',
      contact: 'Mike Chen',
      website: 'crm.company.com',
      timestamp: 'Yesterday 4:30 PM',
      duration: '3:12',
      direction: 'outbound',
      status: 'missed'
    }
  ]

  const browserExtensions: BrowserExtension[] = [
    { browser: 'chrome', installed: true, version: '2.1.4', lastSync: '2 min ago' },
    { browser: 'edge', installed: true, version: '2.1.4', lastSync: '5 min ago' },
    { browser: 'firefox', installed: false },
    { browser: 'safari', installed: false }
  ]

  const getBrowserIcon = (browser: BrowserExtension['browser']): string => {
    switch (browser) {
      case 'chrome': return 'globe'
      case 'edge': return 'globe'
      case 'firefox': return 'globe'
      case 'safari': return 'globe'
      default: return 'globe'
    }
  }

  const handleDirectDial = () => {
    if (dialNumber) {
      console.log('Dialing:', dialNumber)
      setDialNumber('')
    }
  }

  const handleWidgetAction = (widgetId: string, action: 'activate' | 'deactivate' | 'configure') => {
    console.log(`${action} widget:`, widgetId)
  }

  const handleInstallExtension = (browser: string) => {
    console.log('Installing extension for:', browser)
    setShowInstallGuide(true)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)]">
            Click-to-Call
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Call phone numbers directly from your browser
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button 
            variant="secondary" 
            size="md"
            onClick={() => setShowInstallGuide(true)}
          >
            <Icon name="download" size="sm" />
            Install Guide
          </Button>
          <Button variant="primary" size="md">
            <Icon name="settings" size="sm" />
            Extension Settings
          </Button>
        </div>
      </div>

      {/* Quick Dial */}
      <Card className="p-[var(--ds-space-6)]">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
              Quick Dial
            </h3>
            <p className="text-body-m text-[var(--ds-color-text-muted)]">
              Enter a phone number to dial instantly
            </p>
          </div>
          <div className="flex items-center space-x-[var(--ds-space-3)]">
            <input
              type="tel"
              value={dialNumber}
              onChange={(e) => setDialNumber(e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="px-4 py-2 border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-m w-64"
            />
            <Button 
              variant="primary" 
              size="md"
              onClick={handleDirectDial}
              disabled={!dialNumber}
            >
              <Icon name="phone" size="sm" />
              Call
            </Button>
          </div>
        </div>
      </Card>

      {/* Browser Extensions Status */}
      <Card className="p-[var(--ds-space-6)]">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Browser Extensions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
          {browserExtensions.map((ext) => (
            <div 
              key={ext.browser}
              className="p-[var(--ds-space-4)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)]"
            >
              <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Icon name={getBrowserIcon(ext.browser)} size="lg" />
                  <span className="text-body-m font-medium capitalize">{ext.browser}</span>
                </div>
                <Badge 
                  variant={ext.installed ? 'success' : 'default'} 
                  size="sm"
                >
                  {ext.installed ? 'Installed' : 'Not Installed'}
                </Badge>
              </div>
              {ext.installed ? (
                <div className="space-y-[var(--ds-space-1)] text-body-s text-[var(--ds-color-text-muted)]">
                  <div>Version: {ext.version}</div>
                  <div>Last sync: {ext.lastSync}</div>
                </div>
              ) : (
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="w-full"
                  onClick={() => handleInstallExtension(ext.browser)}
                >
                  Install
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Navigation Tabs */}
      <div className="border-b border-[var(--ds-color-border-subtle)]">
        <div className="flex space-x-[var(--ds-space-8)]">
          {[
            { id: 'widgets', label: 'Active Widgets', count: widgets.filter(w => w.status === 'active').length },
            { id: 'history', label: 'Call History', count: callHistory.length },
            { id: 'settings', label: 'Settings' }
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
              {tab.count !== undefined && tab.count > 0 && (
                <Badge variant="default" size="sm">{tab.count}</Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Active Widgets View */}
      {activeView === 'widgets' && (
        <div className="space-y-[var(--ds-space-4)]">
          {widgets.map((widget) => (
            <Card key={widget.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                    <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                      {widget.name}
                    </h3>
                    <Badge 
                      variant={
                        widget.status === 'active' ? 'success' : 
                        widget.status === 'pending' ? 'warning' : 'default'
                      } 
                      size="sm"
                    >
                      {widget.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                    <div>
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">Website</span>
                      <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">{widget.website}</p>
                    </div>
                    <div>
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">Installed</span>
                      <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">{widget.installDate}</p>
                    </div>
                    <div>
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">Last Used</span>
                      <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">{widget.lastUsed}</p>
                    </div>
                    <div>
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">Calls Today</span>
                      <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">{widget.callsToday}</p>
                    </div>
                    <div>
                      <span className="text-body-s text-[var(--ds-color-text-muted)]">Total Calls</span>
                      <p className="text-body-s font-medium text-[var(--ds-color-text-primary)]">{widget.totalCalls}</p>
                    </div>
                  </div>

                  {/* Widget Settings */}
                  <div className="flex items-center space-x-[var(--ds-space-3)] text-body-s">
                    {widget.settings.autoDetect && (
                      <Badge variant="info" size="sm">Auto-detect</Badge>
                    )}
                    {widget.settings.formatNumbers && (
                      <Badge variant="info" size="sm">Format Numbers</Badge>
                    )}
                    {widget.settings.showPopup && (
                      <Badge variant="info" size="sm">Show Popup</Badge>
                    )}
                    {widget.settings.enableShortcuts && (
                      <Badge variant="info" size="sm">Shortcuts</Badge>
                    )}
                    {widget.settings.enableHighlight && (
                      <Badge variant="info" size="sm">Highlight</Badge>
                    )}
                    <span className="text-[var(--ds-color-text-muted)]">
                      Click action: {widget.settings.clickAction.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleWidgetAction(widget.id, widget.status === 'active' ? 'deactivate' : 'activate')}
                  >
                    {widget.status === 'active' ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleWidgetAction(widget.id, 'configure')}
                  >
                    Configure
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Call History View */}
      {activeView === 'history' && (
        <div className="space-y-[var(--ds-space-4)]">
          {callHistory.map((call) => (
            <Card key={call.id} className="p-[var(--ds-space-4)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-[var(--ds-space-4)]">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    call.status === 'completed' ? 'bg-green-100' :
                    call.status === 'missed' ? 'bg-red-100' : 'bg-gray-100'
                  }`}>
                    <Icon 
                      name={call.direction === 'outbound' ? 'phone-outgoing' : 'phone-incoming'} 
                      size="sm"
                      className={
                        call.status === 'completed' ? 'text-green-600' :
                        call.status === 'missed' ? 'text-red-600' : 'text-gray-600'
                      }
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                      <span className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {call.contact || call.number}
                      </span>
                      {call.status === 'missed' && (
                        <Badge variant="destructive" size="sm">Missed</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-[var(--ds-space-3)] text-body-s text-[var(--ds-color-text-muted)]">
                      {!call.contact && <span>{call.number}</span>}
                      <span>via {call.website}</span>
                      <span>•</span>
                      <span>{call.timestamp}</span>
                      {call.duration && (
                        <>
                          <span>•</span>
                          <span>{call.duration}</span>
                        </>
                      )}
                    </div>
                    {call.notes && (
                      <p className="text-body-s text-[var(--ds-color-text-muted)] mt-[var(--ds-space-1)]">
                        Note: {call.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="ghost" size="sm">
                    <Icon name="phone" size="sm" />
                    Call Back
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Icon name="message-circle" size="sm" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Settings View */}
      {activeView === 'settings' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Click-to-Call Settings
            </h3>
            <div className="space-y-[var(--ds-space-6)]">
              {/* Detection Settings */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Number Detection
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Auto-detect phone numbers</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically detect and highlight phone numbers on web pages</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Format international numbers</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Automatically format international phone numbers</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-intent-primary)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Click Behavior */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Click Behavior
                </h4>
                <div className="space-y-[var(--ds-space-4)]">
                  <div>
                    <label className="text-body-m text-[var(--ds-color-text-primary)] block mb-[var(--ds-space-2)]">
                      Default click action
                    </label>
                    <select className="w-full p-[var(--ds-space-3)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] bg-[var(--ds-color-bg-surface)]">
                      <option value="direct_dial">Direct Dial</option>
                      <option value="confirm">Confirm Before Dialing</option>
                      <option value="add_to_queue">Add to Call Queue</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-body-m text-[var(--ds-color-text-primary)]">Show call confirmation popup</span>
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">Display a confirmation before placing calls</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--ds-color-bg-muted)]">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Keyboard Shortcuts */}
              <div>
                <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Keyboard Shortcuts
                </h4>
                <div className="space-y-[var(--ds-space-3)]">
                  <div className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                    <span className="text-body-m">Quick dial selected number</span>
                    <kbd className="px-2 py-1 bg-white border border-[var(--ds-color-border-subtle)] rounded text-body-s">
                      Ctrl + Shift + D
                    </kbd>
                  </div>
                  <div className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                    <span className="text-body-m">Open dial pad</span>
                    <kbd className="px-2 py-1 bg-white border border-[var(--ds-color-border-subtle)] rounded text-body-s">
                      Ctrl + Shift + P
                    </kbd>
                  </div>
                  <div className="flex items-center justify-between p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                    <span className="text-body-m">Toggle number highlighting</span>
                    <kbd className="px-2 py-1 bg-white border border-[var(--ds-color-border-subtle)] rounded text-body-s">
                      Ctrl + Shift + H
                    </kbd>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-[var(--ds-space-3)] mt-[var(--ds-space-6)]">
              <Button variant="primary" size="md">
                Save Settings
              </Button>
              <Button variant="secondary" size="md">
                Reset to Default
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}