import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Badge } from '../../ds/components/common/Badge'
import { Button } from '../../ds/components/common/Button'
import { Icon } from '../../ds/components/common/Icon'

interface PhoneNumber {
  id: string
  number: string
  label: string
  type: 'mobile' | 'office' | 'home' | 'toll-free'
  country: string
  formatted: string
  clickCount: number
  lastCalled?: string
}

interface WebWidget {
  id: string
  domain: string
  status: 'active' | 'inactive' | 'pending'
  installMethod: 'script' | 'iframe' | 'extension'
  callsToday: number
  totalCalls: number
  avgCallDuration: string
  conversionRate: number
}

interface BrowserExtension {
  browser: string
  version: string
  installed: boolean
  enabled: boolean
  permissions: string[]
  lastSync: string
}

interface CRMIntegration {
  name: string
  logo: string
  status: 'connected' | 'disconnected'
  recordsSynced: number
  clickToCallEnabled: boolean
  autoLog: boolean
  fields: string[]
}

interface CallHistory {
  id: string
  number: string
  contact: string
  timestamp: string
  duration: string
  source: 'widget' | 'extension' | 'crm' | 'manual'
  status: 'completed' | 'missed' | 'busy' | 'failed'
  device: string
}

export const ClickToCall: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'widget' | 'extension' | 'crm' | 'analytics'>('overview')
  const [dialerNumber, setDialerNumber] = useState('')
  const [selectedDevice, setSelectedDevice] = useState('device-desk-phone')

  // Mock data
  const recentNumbers: PhoneNumber[] = [
    { id: '1', number: '+15551234567', label: 'John Smith - Acme Corp', type: 'office', country: 'US', formatted: '+1 (555) 123-4567', clickCount: 23, lastCalled: '2 hours ago' },
    { id: '2', number: '+15559876543', label: 'Sarah Johnson - Tech Inc', type: 'mobile', country: 'US', formatted: '+1 (555) 987-6543', clickCount: 15, lastCalled: 'Yesterday' },
    { id: '3', number: '+18001234567', label: 'Customer Support', type: 'toll-free', country: 'US', formatted: '1-800-123-4567', clickCount: 45, lastCalled: '1 hour ago' },
  ]

  const webWidgets: WebWidget[] = [
    { id: '1', domain: 'sales.company.com', status: 'active', installMethod: 'script', callsToday: 47, totalCalls: 1234, avgCallDuration: '4:23', conversionRate: 23 },
    { id: '2', domain: 'support.company.com', status: 'active', installMethod: 'iframe', callsToday: 89, totalCalls: 3456, avgCallDuration: '6:45', conversionRate: 67 },
    { id: '3', domain: 'app.company.com', status: 'pending', installMethod: 'script', callsToday: 0, totalCalls: 0, avgCallDuration: '0:00', conversionRate: 0 },
  ]

  const browserExtensions: BrowserExtension[] = [
    { browser: 'Chrome', version: '2.3.1', installed: true, enabled: true, permissions: ['Phone Numbers', 'CRM Data', 'Call History'], lastSync: '2 minutes ago' },
    { browser: 'Firefox', version: '2.3.1', installed: true, enabled: false, permissions: ['Phone Numbers'], lastSync: '1 hour ago' },
    { browser: 'Edge', version: '2.3.0', installed: true, enabled: true, permissions: ['Phone Numbers', 'CRM Data'], lastSync: '5 minutes ago' },
  ]

  const crmIntegrations: CRMIntegration[] = [
    { name: 'Salesforce', logo: 'salesforce', status: 'connected', recordsSynced: 12456, clickToCallEnabled: true, autoLog: true, fields: ['Contacts', 'Leads', 'Accounts'] },
    { name: 'HubSpot', logo: 'hubspot', status: 'connected', recordsSynced: 8934, clickToCallEnabled: true, autoLog: false, fields: ['Contacts', 'Companies'] },
    { name: 'Microsoft Dynamics', logo: 'dynamics', status: 'disconnected', recordsSynced: 0, clickToCallEnabled: false, autoLog: false, fields: [] },
  ]

  const callHistory: CallHistory[] = [
    { id: '1', number: '+1 (555) 123-4567', contact: 'John Smith', timestamp: '10:30 AM', duration: '5:42', source: 'widget', status: 'completed', device: 'Desktop' },
    { id: '2', number: '+1 (555) 987-6543', contact: 'Sarah Johnson', timestamp: '10:15 AM', duration: '3:21', source: 'extension', status: 'completed', device: 'Mobile' },
    { id: '3', number: '1-800-123-4567', contact: 'Support Line', timestamp: '9:45 AM', duration: '0:00', source: 'crm', status: 'missed', device: 'Desktop' },
  ]

  const availableDevices = [
    { id: 'device-desk-phone', name: 'Desk Phone', type: 'desk_phone', status: 'online' },
    { id: 'device-mobile-app', name: 'Mobile App', type: 'mobile_app', status: 'online' },
    { id: 'device-desktop-app', name: 'Desktop App', type: 'desktop_app', status: 'online' },
    { id: 'device-web-browser', name: 'Web Browser', type: 'web_browser', status: 'offline' },
  ]

  const handleDial = (number: string) => {
    setDialerNumber(number)
    // Trigger call initiation
  }

  const formatPhoneNumber = (input: string) => {
    const cleaned = input.replace(/\D/g, '')
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
    }
    return input
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Click-to-Call
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Initiate calls directly from your browser, CRM, and web applications
          </p>
        </div>
        <div className="flex items-center space-x-[var(--ds-space-2)]">
          <Badge variant="success" size="sm">Browser Extension Active</Badge>
          <Button variant="primary" size="sm">Configure Settings</Button>
        </div>
      </div>

      {/* Quick Dialer */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--ds-space-6)]">
          {/* Dialer Pad */}
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Quick Dialer
            </h3>
            <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] shadow-sm">
              <input
                type="tel"
                value={dialerNumber}
                onChange={(e) => setDialerNumber(formatPhoneNumber(e.target.value))}
                placeholder="Enter phone number"
                className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] text-title-s text-center border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] mb-[var(--ds-space-4)]"
              />
              
              <div className="grid grid-cols-3 gap-[var(--ds-space-2)] mb-[var(--ds-space-4)]">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((digit) => (
                  <button
                    key={digit}
                    onClick={() => setDialerNumber(prev => prev + digit)}
                    className="py-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] hover:bg-[var(--ds-color-bg-subtle)] rounded-[var(--ds-radius-sm)] text-title-s font-medium text-[var(--ds-color-text-primary)] transition-colors"
                  >
                    {digit}
                  </button>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-[var(--ds-space-2)]">
                <Button 
                  variant="ghost" 
                  size="md"
                  onClick={() => setDialerNumber(prev => prev.slice(0, -1))}
                >
                  Clear
                </Button>
                <Button 
                  variant="primary" 
                  size="md"
                  onClick={() => handleDial(dialerNumber)}
                  disabled={!dialerNumber}
                >
                  Call
                </Button>
              </div>
            </div>
          </div>

          {/* Recent Calls / Quick Contacts */}
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Recent Numbers
            </h3>
            <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] shadow-sm space-y-[var(--ds-space-3)]">
              {recentNumbers.map((number) => (
                <div key={number.id} className="flex items-center justify-between p-[var(--ds-space-2)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] cursor-pointer">
                  <div className="flex-1">
                    <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                      {number.label}
                    </p>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {number.formatted} • {number.lastCalled}
                    </p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDial(number.number)}
                  >
                    <Icon name="phone" size="sm" className="mr-[var(--ds-space-1)]" />
                    Call
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Device Selection */}
          <div>
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Select Device
            </h3>
            <div className="bg-white rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)] shadow-sm space-y-[var(--ds-space-3)]">
              {availableDevices.map((device) => (
                <div 
                  key={device.id}
                  onClick={() => setSelectedDevice(device.id)}
                  className={`flex items-center justify-between p-[var(--ds-space-3)] rounded-[var(--ds-radius-sm)] cursor-pointer border ${
                    selectedDevice === device.id 
                      ? 'border-[var(--ds-color-intent-primary)] bg-blue-50' 
                      : 'border-[var(--ds-color-border-default)] hover:bg-[var(--ds-color-bg-muted)]'
                  }`}
                >
                  <div className="flex items-center space-x-[var(--ds-space-3)]">
                    <div className={`w-[var(--ds-space-3)] h-[var(--ds-space-3)] rounded-full ${
                      device.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                    <div>
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {device.name}
                      </p>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                        {device.type.replace(/_/g, ' ')}
                      </p>
                    </div>
                  </div>
                  {selectedDevice === device.id && (
                    <Badge variant="info" size="sm">Selected</Badge>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="border-b border-[var(--ds-color-border-default)]">
        <nav className="-mb-px flex space-x-[var(--ds-space-8)]" role="tablist">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'widget', label: 'Web Widget' },
            { id: 'extension', label: 'Browser Extension' },
            { id: 'crm', label: 'CRM Integration' },
            { id: 'analytics', label: 'Analytics' },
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
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Calls Today
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">156</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">+23% from yesterday</p>
            </Card>
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Avg Call Time
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">4:32</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Industry avg: 6:15</p>
            </Card>
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Click-to-Call Rate
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">67%</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">+5% this week</p>
            </Card>
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Active Widgets
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">3</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">2 domains</p>
            </Card>
          </div>

          {/* Recent Call History */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Recent Click-to-Call Activity
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--ds-color-border-default)]">
                    <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">Contact</th>
                    <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">Number</th>
                    <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">Time</th>
                    <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">Duration</th>
                    <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">Source</th>
                    <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">Status</th>
                    <th className="text-left py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {callHistory.map((call) => (
                    <tr key={call.id} className="border-b border-[var(--ds-color-border-subtle)]">
                      <td className="py-[var(--ds-space-4)]">
                        <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">{call.contact}</p>
                      </td>
                      <td className="py-[var(--ds-space-4)]">
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{call.number}</p>
                      </td>
                      <td className="py-[var(--ds-space-4)]">
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{call.timestamp}</p>
                      </td>
                      <td className="py-[var(--ds-space-4)]">
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">{call.duration}</p>
                      </td>
                      <td className="py-[var(--ds-space-4)]">
                        <Badge variant="ghost" size="sm">{call.source}</Badge>
                      </td>
                      <td className="py-[var(--ds-space-4)]">
                        <Badge 
                          variant={
                            call.status === 'completed' ? 'success' :
                            call.status === 'missed' ? 'warning' : 'error'
                          } 
                          size="sm"
                        >
                          {call.status}
                        </Badge>
                      </td>
                      <td className="py-[var(--ds-space-4)]">
                        <Button variant="ghost" size="sm" onClick={() => handleDial(call.number)}>
                          Call Again
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'widget' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)]">
                Web Widgets
              </h3>
              <Button variant="primary" size="sm">Add Widget</Button>
            </div>
            
            <div className="space-y-[var(--ds-space-4)]">
              {webWidgets.map((widget) => (
                <div key={widget.id} className="bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] p-[var(--ds-space-4)]">
                  <div className="flex items-center justify-between mb-[var(--ds-space-3)]">
                    <div className="flex items-center space-x-[var(--ds-space-3)]">
                      <div className={`w-[var(--ds-space-3)] h-[var(--ds-space-3)] rounded-full ${
                        widget.status === 'active' ? 'bg-green-500' : 
                        widget.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                          {widget.domain}
                        </h4>
                        <p className="text-body-s text-[var(--ds-color-text-muted)]">
                          Install method: {widget.installMethod}
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant={widget.status === 'active' ? 'success' : 'warning'} 
                      size="sm"
                    >
                      {widget.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-3)] mb-[var(--ds-space-3)]">
                    <div>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">Calls Today</p>
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {widget.callsToday}
                      </p>
                    </div>
                    <div>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">Total Calls</p>
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {widget.totalCalls.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">Avg Duration</p>
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {widget.avgCallDuration}
                      </p>
                    </div>
                    <div>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">Conversion</p>
                      <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                        {widget.conversionRate}%
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Button variant="ghost" size="sm">Get Code</Button>
                    <Button variant="ghost" size="sm">Configure</Button>
                    <Button variant="ghost" size="sm">Analytics</Button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Installation Code */}
            <div className="mt-[var(--ds-space-6)] p-[var(--ds-space-4)] bg-gray-900 rounded-[var(--ds-radius-md)]">
              <h4 className="text-body-l font-medium text-white mb-[var(--ds-space-3)]">
                Installation Code
              </h4>
              <pre className="text-body-xs text-green-400 overflow-x-auto">
{`<!-- Business Voice Click-to-Call Widget -->
<script>
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://cdn.businessvoice.com/widget.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','BV-WIDGET-ID');
</script>`}
              </pre>
              <Button variant="ghost" size="sm" className="mt-[var(--ds-space-3)] text-white border-white">
                Copy Code
              </Button>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'extension' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--ds-space-6)]">
          {browserExtensions.map((ext) => (
            <Card key={ext.browser} className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                  {ext.browser} Extension
                </h3>
                <Badge 
                  variant={ext.installed ? (ext.enabled ? 'success' : 'warning') : 'error'} 
                  size="sm"
                >
                  {ext.installed ? (ext.enabled ? 'Active' : 'Disabled') : 'Not Installed'}
                </Badge>
              </div>
              
              <div className="space-y-[var(--ds-space-3)] mb-[var(--ds-space-4)]">
                <div className="flex items-center justify-between">
                  <span className="text-body-s text-[var(--ds-color-text-muted)]">Version</span>
                  <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                    {ext.version}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-s text-[var(--ds-color-text-muted)]">Last Sync</span>
                  <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                    {ext.lastSync}
                  </span>
                </div>
              </div>
              
              <div className="mb-[var(--ds-space-4)]">
                <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Permissions
                </p>
                <div className="flex flex-wrap gap-[var(--ds-space-1)]">
                  {ext.permissions.map(perm => (
                    <Badge key={perm} variant="ghost" size="sm" className="text-body-xs">
                      {perm}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <Button 
                variant={ext.installed ? 'secondary' : 'primary'} 
                size="sm" 
                className="w-full"
              >
                {ext.installed ? 'Configure' : 'Install'}
              </Button>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'crm' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--ds-space-6)]">
          {crmIntegrations.map((crm) => (
            <Card key={crm.name} className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  {crm.logo === 'salesforce' && (
                    <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-intent-primary)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                      <span className="text-white font-bold text-body-l">S</span>
                    </div>
                  )}
                  {crm.logo === 'hubspot' && (
                    <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-intent-warning)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                      <span className="text-white font-bold text-body-l">H</span>
                    </div>
                  )}
                  {crm.logo === 'dynamics' && (
                    <div className="w-[var(--ds-space-10)] h-[var(--ds-space-10)] bg-[var(--ds-color-intent-secondary)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                      <span className="text-white font-bold text-body-l">D</span>
                    </div>
                  )}
                  <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                    {crm.name}
                  </h3>
                </div>
                <Badge 
                  variant={crm.status === 'connected' ? 'success' : 'error'} 
                  size="sm"
                >
                  {crm.status}
                </Badge>
              </div>
              
              <div className="space-y-[var(--ds-space-3)] mb-[var(--ds-space-4)]">
                <div className="flex items-center justify-between">
                  <span className="text-body-s text-[var(--ds-color-text-muted)]">Records Synced</span>
                  <span className="text-body-s font-medium text-[var(--ds-color-text-primary)]">
                    {crm.recordsSynced.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-s text-[var(--ds-color-text-muted)]">Click-to-Call</span>
                  <Badge 
                    variant={crm.clickToCallEnabled ? 'success' : 'ghost'} 
                    size="sm"
                  >
                    {crm.clickToCallEnabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body-s text-[var(--ds-color-text-muted)]">Auto Log Calls</span>
                  <Badge 
                    variant={crm.autoLog ? 'success' : 'ghost'} 
                    size="sm"
                  >
                    {crm.autoLog ? 'On' : 'Off'}
                  </Badge>
                </div>
              </div>
              
              {crm.fields.length > 0 && (
                <div className="mb-[var(--ds-space-4)]">
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Synced Fields
                  </p>
                  <div className="flex flex-wrap gap-[var(--ds-space-1)]">
                    {crm.fields.map(field => (
                      <Badge key={field} variant="ghost" size="sm" className="text-body-xs">
                        {field}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              <Button 
                variant={crm.status === 'connected' ? 'secondary' : 'primary'} 
                size="sm" 
                className="w-full"
              >
                {crm.status === 'connected' ? 'Configure' : 'Connect'}
              </Button>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-[var(--ds-space-6)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Total Clicks
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">12,456</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">This month</p>
            </Card>
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Conversion Rate
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">34%</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">+5% from last month</p>
            </Card>
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Most Active Source
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">CRM</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">67% of calls</p>
            </Card>
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Response Time
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">3.2s</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">-0.8s improvement</p>
            </Card>
          </div>

          {/* Analytics chart placeholder */}
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Click-to-Call Trends
            </h3>
            <div className="h-64 bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
              <p className="text-body-l text-[var(--ds-color-text-muted)]">
                Chart: Daily click-to-call volume over the last 30 days
              </p>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}