import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface Device {
  id: string
  name: string
  type: 'Desk Phone' | 'Softphone' | 'Mobile App' | 'Conference Room' | 'Gateway'
  model: string
  macAddress: string
  ipAddress: string
  status: 'online' | 'offline' | 'provisioning' | 'error' | 'maintenance'
  assignedUser?: string
  assignedNumber?: string
  location: string
  firmware: string
  lastSeen: Date
  provisionedDate: Date
  features: string[]
  notes?: string
}

export const DeviceManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'provisioning' | 'monitoring'>('inventory')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterType, setFilterType] = useState<string>('all')
  const [selectedDevices, setSelectedDevices] = useState<Set<string>>(new Set())

  // Mock devices data
  const devices: Device[] = [
    {
      id: '1',
      name: 'Reception Desk Phone',
      type: 'Desk Phone',
      model: 'Yealink T46S',
      macAddress: '00:15:65:A1:B2:C3',
      ipAddress: '192.168.1.101',
      status: 'online',
      assignedUser: 'Sarah Johnson',
      assignedNumber: '+1 (555) 123-4567',
      location: 'Reception - Floor 1',
      firmware: '66.85.0.5',
      lastSeen: new Date('2024-01-15T17:45:00'),
      provisionedDate: new Date('2023-06-15T09:30:00'),
      features: ['HD Audio', 'Power over Ethernet', 'Bluetooth', 'WiFi']
    },
    {
      id: '2',
      name: 'Sales Team Mobile',
      type: 'Mobile App',
      model: 'Business Voice Mobile',
      macAddress: 'N/A',
      ipAddress: 'Dynamic',
      status: 'online',
      assignedUser: 'John Smith',
      assignedNumber: '+1 (555) 234-5678',
      location: 'Remote',
      firmware: '2.1.4',
      lastSeen: new Date('2024-01-15T18:12:00'),
      provisionedDate: new Date('2023-08-22T14:15:00'),
      features: ['HD Voice', 'Video Calling', 'Screen Share', 'Push Notifications']
    },
    {
      id: '3',
      name: 'Conference Room Alpha',
      type: 'Conference Room',
      model: 'Polycom Trio 8800',
      macAddress: '00:04:F2:D4:E5:F6',
      ipAddress: '192.168.1.150',
      status: 'online',
      assignedNumber: '+1 (555) 345-6789',
      location: 'Conference Room A - Floor 2',
      firmware: '5.9.7.3257',
      lastSeen: new Date('2024-01-15T16:30:00'),
      provisionedDate: new Date('2023-05-10T11:00:00'),
      features: ['360° Audio', 'Noise Cancellation', 'Wireless Presentation', 'Recording']
    },
    {
      id: '4',
      name: 'Engineering Softphone',
      type: 'Softphone',
      model: 'Business Voice Desktop',
      macAddress: 'N/A',
      ipAddress: '192.168.1.203',
      status: 'offline',
      assignedUser: 'Mike Chen',
      assignedNumber: '+1 (555) 456-7890',
      location: 'Engineering - Floor 3',
      firmware: '3.2.1',
      lastSeen: new Date('2024-01-14T19:45:00'),
      provisionedDate: new Date('2023-07-18T10:20:00'),
      features: ['HD Audio', 'Screen Share', 'Call Recording', 'Chat Integration']
    },
    {
      id: '5',
      name: 'Main Gateway',
      type: 'Gateway',
      model: 'AudioCodes MP-1288',
      macAddress: '00:90:8F:12:34:56',
      ipAddress: '192.168.1.1',
      status: 'online',
      location: 'Server Room',
      firmware: '7.40A.258.003',
      lastSeen: new Date('2024-01-15T18:00:00'),
      provisionedDate: new Date('2023-01-15T08:00:00'),
      features: ['SIP Trunking', 'PSTN Gateway', 'Redundancy', 'QoS Management'],
      notes: 'Primary gateway for all PSTN connectivity'
    },
    {
      id: '6',
      name: 'HR Manager Phone',
      type: 'Desk Phone',
      model: 'Cisco 8865',
      macAddress: '00:26:98:G7:H8:I9',
      ipAddress: '192.168.1.120',
      status: 'provisioning',
      assignedUser: 'Lisa Williams',
      location: 'HR - Floor 1',
      firmware: 'Updating...',
      lastSeen: new Date('2024-01-15T17:00:00'),
      provisionedDate: new Date('2024-01-15T16:45:00'),
      features: ['Color Display', 'Video Calling', 'WiFi', 'Bluetooth']
    }
  ]

  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (device.assignedUser && device.assignedUser.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         device.macAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.ipAddress.includes(searchTerm)
    const matchesStatus = filterStatus === 'all' || device.status === filterStatus
    const matchesType = filterType === 'all' || device.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'success'
      case 'offline': return 'secondary'
      case 'provisioning': return 'warning'
      case 'error': return 'error'
      case 'maintenance': return 'warning'
      default: return 'secondary'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Desk Phone': return 'phone'
      case 'Softphone': return 'monitor'
      case 'Mobile App': return 'smartphone'
      case 'Conference Room': return 'users'
      case 'Gateway': return 'server'
      default: return 'phone'
    }
  }

  const toggleDeviceSelection = (deviceId: string) => {
    const newSelection = new Set(selectedDevices)
    if (newSelection.has(deviceId)) {
      newSelection.delete(deviceId)
    } else {
      newSelection.add(deviceId)
    }
    setSelectedDevices(newSelection)
  }

  const selectAllDevices = () => {
    if (selectedDevices.size === filteredDevices.length) {
      setSelectedDevices(new Set())
    } else {
      setSelectedDevices(new Set(filteredDevices.map(device => device.id)))
    }
  }

  const deviceTypes = ['Desk Phone', 'Softphone', 'Mobile App', 'Conference Room', 'Gateway']
  const deviceStatuses = ['online', 'offline', 'provisioning', 'error', 'maintenance']

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Device Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Configure phones, softphones, and conference room equipment
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md">
            <Icon name="download" size="sm" />
            Export Report
          </Button>
          <Button variant="primary" size="md">
            <Icon name="plus" size="sm" />
            Add Device
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-5 gap-[var(--ds-space-4)]">
        <Card className="p-[var(--ds-space-4)]">
          <div className="text-title-sm text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
            {devices.length}
          </div>
          <div className="text-body-s text-[var(--ds-color-text-muted)]">Total Devices</div>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <div className="text-title-sm text-green-600 mb-[var(--ds-space-1)]">
            {devices.filter(d => d.status === 'online').length}
          </div>
          <div className="text-body-s text-[var(--ds-color-text-muted)]">Online</div>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <div className="text-title-sm text-red-600 mb-[var(--ds-space-1)]">
            {devices.filter(d => d.status === 'offline').length}
          </div>
          <div className="text-body-s text-[var(--ds-color-text-muted)]">Offline</div>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <div className="text-title-sm text-orange-600 mb-[var(--ds-space-1)]">
            {devices.filter(d => d.status === 'provisioning').length}
          </div>
          <div className="text-body-s text-[var(--ds-color-text-muted)]">Provisioning</div>
        </Card>
        <Card className="p-[var(--ds-space-4)]">
          <div className="text-title-sm text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
            {devices.filter(d => d.assignedUser).length}
          </div>
          <div className="text-body-s text-[var(--ds-color-text-muted)]">Assigned</div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-[var(--ds-space-1)] bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-md)]">
        {(['inventory', 'provisioning', 'monitoring'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] text-body-m font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-[var(--ds-color-intent-primary)] shadow-sm'
                : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
            }`}
          >
            {tab === 'inventory' && 'Device Inventory'}
            {tab === 'provisioning' && 'Provisioning'}
            {tab === 'monitoring' && 'Health Monitoring'}
          </button>
        ))}
      </div>

      {/* Device Inventory Tab */}
      {activeTab === 'inventory' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Filters and Search */}
          <Card className="p-[var(--ds-space-6)]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Search Devices
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Name, model, user, MAC, or IP"
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
              
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Device Type
                </label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="all">All Types</option>
                  {deviceTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="all">All Status</option>
                  {deviceStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-end">
                <Button variant="secondary" size="md" className="w-full">
                  Clear Filters
                </Button>
              </div>
            </div>
          </Card>

          {/* Bulk Actions */}
          {selectedDevices.size > 0 && (
            <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center justify-between">
                <p className="text-body-m text-[var(--ds-color-text-primary)]">
                  {selectedDevices.size} device{selectedDevices.size > 1 ? 's' : ''} selected
                </p>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="primary" size="sm">
                    <Icon name="settings" size="xs" />
                    Reprovision
                  </Button>
                  <Button variant="secondary" size="sm">
                    <Icon name="refresh-cw" size="xs" />
                    Reset
                  </Button>
                  <Button variant="secondary" size="sm">
                    <Icon name="user-x" size="xs" />
                    Unassign
                  </Button>
                  <Button variant="destructive" size="sm">
                    <Icon name="trash-2" size="xs" />
                    Remove
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Devices Table */}
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[var(--ds-color-bg-muted)]">
                  <tr>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left">
                      <input
                        type="checkbox"
                        checked={selectedDevices.size === filteredDevices.length && filteredDevices.length > 0}
                        onChange={selectAllDevices}
                        className="rounded border-[var(--ds-color-border-default)]"
                      />
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Device
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Status
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Assignment
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Network
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Firmware
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Last Seen
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-right text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ds-color-border-subtle)]">
                  {filteredDevices.map((device) => (
                    <tr key={device.id} className="hover:bg-[var(--ds-color-bg-muted)]">
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <input
                          type="checkbox"
                          checked={selectedDevices.has(device.id)}
                          onChange={() => toggleDeviceSelection(device.id)}
                          className="rounded border-[var(--ds-color-border-default)]"
                        />
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div className="flex items-center space-x-[var(--ds-space-3)]">
                          <div className="w-10 h-10 bg-[var(--ds-color-bg-secondary)] rounded-lg flex items-center justify-center">
                            <Icon name={getTypeIcon(device.type)} size="sm" />
                          </div>
                          <div>
                            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                              {device.name}
                            </p>
                            <p className="text-body-s text-[var(--ds-color-text-muted)]">
                              {device.model} • {device.location}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <Badge variant={getStatusColor(device.status) as any} size="sm">
                          {device.status}
                        </Badge>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        {device.assignedUser ? (
                          <div>
                            <p className="text-body-s text-[var(--ds-color-text-primary)]">
                              {device.assignedUser}
                            </p>
                            {device.assignedNumber && (
                              <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                                {device.assignedNumber}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-body-s text-[var(--ds-color-text-muted)]">
                            Unassigned
                          </span>
                        )}
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div>
                          <p className="text-body-s text-[var(--ds-color-text-primary)] font-mono">
                            {device.ipAddress}
                          </p>
                          <p className="text-body-xs text-[var(--ds-color-text-muted)] font-mono">
                            {device.macAddress}
                          </p>
                        </div>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-s text-[var(--ds-color-text-primary)]">
                          {device.firmware}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">
                          {device.lastSeen.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)] text-right">
                        <div className="flex items-center justify-end space-x-[var(--ds-space-2)]">
                          <Button variant="ghost" size="sm">
                            <Icon name="settings" size="xs" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Icon name="refresh-cw" size="xs" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Icon name="more-horizontal" size="xs" />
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

      {/* Provisioning Tab */}
      {activeTab === 'provisioning' && (
        <div className="space-y-[var(--ds-space-6)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Auto-Provisioning
              </h3>
              <div className="space-y-[var(--ds-space-4)]">
                <div>
                  <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Default Template
                  </label>
                  <select className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                    <option>Standard Desk Phone</option>
                    <option>Executive Desk Phone</option>
                    <option>Conference Room</option>
                    <option>Reception</option>
                  </select>
                </div>
                <div>
                  <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    DHCP Option 66 Server
                  </label>
                  <input
                    type="text"
                    defaultValue="provisioning.company.com"
                    className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                  />
                </div>
                <Button variant="primary" size="md" className="w-full">
                  Update Provisioning Settings
                </Button>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Manual Device Addition
              </h3>
              <div className="space-y-[var(--ds-space-4)]">
                <div>
                  <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    MAC Address
                  </label>
                  <input
                    type="text"
                    placeholder="00:15:65:A1:B2:C3"
                    className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                  />
                </div>
                <div>
                  <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Device Model
                  </label>
                  <select className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                    <option>Select Model...</option>
                    <option>Yealink T46S</option>
                    <option>Cisco 8865</option>
                    <option>Polycom Trio 8800</option>
                  </select>
                </div>
                <div>
                  <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Assign to User
                  </label>
                  <select className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                    <option>Select User...</option>
                    <option>John Smith</option>
                    <option>Sarah Johnson</option>
                    <option>Mike Chen</option>
                  </select>
                </div>
                <Button variant="primary" size="md" className="w-full">
                  Add Device
                </Button>
              </div>
            </Card>
          </div>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Firmware Management
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[var(--ds-color-bg-muted)]">
                    <tr>
                      <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Model
                      </th>
                      <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Current Version
                      </th>
                      <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Latest Version
                      </th>
                      <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Devices
                      </th>
                      <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-right text-body-s font-medium text-[var(--ds-color-text-muted)]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--ds-color-border-subtle)]">
                    <tr>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">Yealink T46S</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">66.85.0.5</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">66.85.0.8</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">12 devices</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-right">
                        <Button variant="secondary" size="sm">Update All</Button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">Cisco 8865</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">14.1.1.1</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">14.1.1.1</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s">3 devices</td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-right">
                        <Badge variant="success" size="sm">Up to date</Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Health Monitoring Tab */}
      {activeTab === 'monitoring' && (
        <div className="space-y-[var(--ds-space-6)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Network Health
              </h3>
              <div className="space-y-[var(--ds-space-3)]">
                <div className="flex justify-between items-center">
                  <span className="text-body-s">Latency</span>
                  <Badge variant="success" size="sm">12ms</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-body-s">Packet Loss</span>
                  <Badge variant="success" size="sm">0.1%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-body-s">Jitter</span>
                  <Badge variant="success" size="sm">2ms</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Device Alerts
              </h3>
              <div className="space-y-[var(--ds-space-3)]">
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-body-s">Engineering Softphone offline</span>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-body-s">HR Phone provisioning</span>
                </div>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                System Status
              </h3>
              <div className="space-y-[var(--ds-space-3)]">
                <div className="flex justify-between items-center">
                  <span className="text-body-s">Provisioning Server</span>
                  <Badge variant="success" size="sm">Online</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-body-s">SIP Proxy</span>
                  <Badge variant="success" size="sm">Online</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-body-s">Media Gateway</span>
                  <Badge variant="success" size="sm">Online</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}