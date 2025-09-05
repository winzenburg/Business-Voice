import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'

interface PhoneNumber {
  id: string
  number: string
  type: 'DID' | 'Toll-Free' | 'Extension' | 'Fax'
  status: 'assigned' | 'unassigned' | 'reserved' | 'porting'
  assignedTo?: string
  assignedUser?: string
  location: string
  carrier: string
  monthlyRate: number
  features: string[]
  assignedDate?: string
  notes?: string
}

interface NumberRange {
  id: string
  startNumber: string
  endNumber: string
  total: number
  assigned: number
  carrier: string
  location: string
  type: 'DID Block' | 'Extension Range'
}

export const NumberManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'ranges' | 'porting'>('inventory')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterType, setFilterType] = useState<string>('all')
  const [selectedNumbers, setSelectedNumbers] = useState<Set<string>>(new Set())

  // Mock phone numbers data
  const phoneNumbers: PhoneNumber[] = [
    {
      id: '1',
      number: '+1 (555) 123-4567',
      type: 'DID',
      status: 'assigned',
      assignedTo: 'john.doe@company.com',
      assignedUser: 'John Doe',
      location: 'San Francisco, CA',
      carrier: 'AT&T',
      monthlyRate: 12.50,
      features: ['Call forwarding', 'Voicemail', 'SMS'],
      assignedDate: '2023-06-15',
      notes: 'Primary line for sales team lead'
    },
    {
      id: '2',
      number: '+1 (555) 234-5678',
      type: 'DID',
      status: 'unassigned',
      location: 'San Francisco, CA',
      carrier: 'AT&T',
      monthlyRate: 12.50,
      features: ['Call forwarding', 'Voicemail']
    },
    {
      id: '3',
      number: '+1 (800) 555-0123',
      type: 'Toll-Free',
      status: 'assigned',
      assignedTo: 'Main Reception',
      location: 'National',
      carrier: 'Verizon',
      monthlyRate: 25.00,
      features: ['Call forwarding', 'Auto-attendant', 'Call queuing'],
      assignedDate: '2023-01-10',
      notes: 'Primary customer support line'
    },
    {
      id: '4',
      number: '+1 (555) 345-6789',
      type: 'DID',
      status: 'reserved',
      location: 'New York, NY',
      carrier: 'T-Mobile',
      monthlyRate: 15.00,
      features: ['Call forwarding', 'Voicemail'],
      notes: 'Reserved for new NYC office expansion'
    },
    {
      id: '5',
      number: '+1 (555) 456-7890',
      type: 'Fax',
      status: 'assigned',
      assignedTo: 'HR Department',
      location: 'San Francisco, CA',
      carrier: 'AT&T',
      monthlyRate: 8.00,
      features: ['Fax-to-email'],
      assignedDate: '2023-03-20'
    },
    {
      id: '6',
      number: '+1 (555) 567-8901',
      type: 'DID',
      status: 'porting',
      location: 'Los Angeles, CA',
      carrier: 'Verizon',
      monthlyRate: 14.00,
      features: ['Call forwarding', 'Voicemail'],
      notes: 'Porting from previous carrier - ETA 3 business days'
    }
  ]

  const numberRanges: NumberRange[] = [
    {
      id: '1',
      startNumber: '+1 (555) 100-0000',
      endNumber: '+1 (555) 199-9999',
      total: 10000,
      assigned: 1247,
      carrier: 'AT&T',
      location: 'San Francisco, CA',
      type: 'DID Block'
    },
    {
      id: '2',
      startNumber: '1000',
      endNumber: '9999',
      total: 9000,
      assigned: 456,
      carrier: 'Internal',
      location: 'All Locations',
      type: 'Extension Range'
    },
    {
      id: '3',
      startNumber: '+1 (555) 200-0000',
      endNumber: '+1 (555) 299-9999',
      total: 10000,
      assigned: 823,
      carrier: 'Verizon',
      location: 'New York, NY',
      type: 'DID Block'
    }
  ]

  const portingRequests = [
    {
      id: '1',
      numbers: ['+1 (555) 567-8901', '+1 (555) 567-8902'],
      fromCarrier: 'Sprint',
      toCarrier: 'Verizon',
      requestDate: '2023-12-01',
      expectedDate: '2023-12-08',
      status: 'In Progress',
      notes: 'Awaiting carrier confirmation'
    },
    {
      id: '2',
      numbers: ['+1 (555) 678-9012'],
      fromCarrier: 'AT&T',
      toCarrier: 'T-Mobile',
      requestDate: '2023-12-03',
      expectedDate: '2023-12-10',
      status: 'Pending',
      notes: 'Documentation submitted'
    }
  ]

  const filteredNumbers = phoneNumbers.filter(number => {
    const matchesSearch = number.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (number.assignedUser && number.assignedUser.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (number.assignedTo && number.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = filterStatus === 'all' || number.status === filterStatus
    const matchesType = filterType === 'all' || number.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'assigned': return 'success'
      case 'unassigned': return 'secondary'
      case 'reserved': return 'warning'
      case 'porting': return 'info'
      default: return 'secondary'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'DID': return 'info'
      case 'Toll-Free': return 'success'
      case 'Extension': return 'secondary'
      case 'Fax': return 'warning'
      default: return 'secondary'
    }
  }

  const toggleNumberSelection = (numberId: string) => {
    const newSelection = new Set(selectedNumbers)
    if (newSelection.has(numberId)) {
      newSelection.delete(numberId)
    } else {
      newSelection.add(numberId)
    }
    setSelectedNumbers(newSelection)
  }

  const getUtilizationPercentage = (assigned: number, total: number) => {
    return Math.round((assigned / total) * 100)
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Phone Number Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage DID inventory, assign numbers, and track porting requests
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md">
            Order Numbers
          </Button>
          <Button variant="primary" size="md">
            Assign Number
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-[var(--ds-space-1)] bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-md)]">
        {(['inventory', 'ranges', 'porting'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] text-body-m font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-[var(--ds-color-intent-primary)] shadow-sm'
                : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
            }`}
          >
            {tab === 'inventory' && 'Number Inventory'}
            {tab === 'ranges' && 'Number Ranges'}
            {tab === 'porting' && 'Porting Requests'}
          </button>
        ))}
      </div>

      {/* Number Inventory Tab */}
      {activeTab === 'inventory' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Filters and Search */}
          <Card className="p-[var(--ds-space-6)]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Search Numbers
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Number or assigned user"
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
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
                  <option value="assigned">Assigned</option>
                  <option value="unassigned">Unassigned</option>
                  <option value="reserved">Reserved</option>
                  <option value="porting">Porting</option>
                </select>
              </div>
              
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Type
                </label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="all">All Types</option>
                  <option value="DID">DID</option>
                  <option value="Toll-Free">Toll-Free</option>
                  <option value="Extension">Extension</option>
                  <option value="Fax">Fax</option>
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
          {selectedNumbers.size > 0 && (
            <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center justify-between">
                <p className="text-body-m text-[var(--ds-color-text-primary)]">
                  {selectedNumbers.size} number{selectedNumbers.size > 1 ? 's' : ''} selected
                </p>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="primary" size="sm">
                    Bulk Assign
                  </Button>
                  <Button variant="secondary" size="sm">
                    Reserve
                  </Button>
                  <Button variant="secondary" size="sm">
                    Release
                  </Button>
                  <Button variant="secondary" size="sm">
                    Export
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Numbers Table */}
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[var(--ds-color-bg-muted)]">
                  <tr>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left">
                      <input
                        type="checkbox"
                        onChange={() => {
                          if (selectedNumbers.size === filteredNumbers.length) {
                            setSelectedNumbers(new Set())
                          } else {
                            setSelectedNumbers(new Set(filteredNumbers.map(n => n.id)))
                          }
                        }}
                        checked={selectedNumbers.size === filteredNumbers.length && filteredNumbers.length > 0}
                        className="rounded border-[var(--ds-color-border-default)]"
                      />
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Number
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Type
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Status
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Assigned To
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Location
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Monthly Rate
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-right text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ds-color-border-subtle)]">
                  {filteredNumbers.map((number) => (
                    <tr key={number.id} className="hover:bg-[var(--ds-color-bg-muted)]">
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <input
                          type="checkbox"
                          checked={selectedNumbers.has(number.id)}
                          onChange={() => toggleNumberSelection(number.id)}
                          className="rounded border-[var(--ds-color-border-default)]"
                        />
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div>
                          <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                            {number.number}
                          </p>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">
                            {number.carrier}
                          </p>
                        </div>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <Badge variant={getTypeColor(number.type) as any} size="sm">
                          {number.type}
                        </Badge>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <Badge variant={getStatusColor(number.status) as any} size="sm">
                          {number.status}
                        </Badge>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        {number.assignedUser ? (
                          <div>
                            <p className="text-body-s text-[var(--ds-color-text-primary)]">
                              {number.assignedUser}
                            </p>
                            <p className="text-body-xs text-[var(--ds-color-text-muted)]">
                              {number.assignedDate}
                            </p>
                          </div>
                        ) : number.assignedTo ? (
                          <p className="text-body-s text-[var(--ds-color-text-primary)]">
                            {number.assignedTo}
                          </p>
                        ) : (
                          <span className="text-body-s text-[var(--ds-color-text-muted)]">
                            Unassigned
                          </span>
                        )}
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-s text-[var(--ds-color-text-primary)]">
                          {number.location}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-s text-[var(--ds-color-text-primary)]">
                          ${number.monthlyRate.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)] text-right">
                        <div className="flex items-center justify-end space-x-[var(--ds-space-2)]">
                          <Button variant="ghost" size="sm">
                            {number.status === 'assigned' ? 'Release' : 'Assign'}
                          </Button>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            More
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

      {/* Number Ranges Tab */}
      {activeTab === 'ranges' && (
        <div className="space-y-[var(--ds-space-6)]">
          {numberRanges.map((range) => {
            const utilizationPercent = getUtilizationPercentage(range.assigned, range.total)
            return (
              <Card key={range.id} className="p-[var(--ds-space-6)]">
                <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                  <div>
                    <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
                      <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                        {range.startNumber} - {range.endNumber}
                      </h3>
                      <Badge variant="info" size="sm">
                        {range.type}
                      </Badge>
                    </div>
                    <p className="text-body-m text-[var(--ds-color-text-muted)]">
                      {range.carrier} • {range.location}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    Manage Range
                  </Button>
                </div>

                <div className="space-y-[var(--ds-space-3)]">
                  <div className="flex items-center justify-between">
                    <span className="text-body-m text-[var(--ds-color-text-primary)]">
                      Utilization
                    </span>
                    <span className={`px-[var(--ds-space-2)] py-[var(--ds-space-1)] rounded-[var(--ds-radius-sm)] text-body-xs font-medium ${
                      utilizationPercent >= 90 ? 'text-red-600 bg-red-50' :
                      utilizationPercent >= 75 ? 'text-orange-600 bg-orange-50' :
                      'text-green-600 bg-green-50'
                    }`}>
                      {utilizationPercent}%
                    </span>
                  </div>

                  <div className="bg-[var(--ds-color-bg-muted)] rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-[var(--ds-color-intent-primary)] transition-all duration-300"
                      style={{ width: `${utilizationPercent}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-[var(--ds-space-4)] text-center">
                    <div>
                      <p className="text-title-m text-[var(--ds-color-text-primary)] font-bold">
                        {range.total.toLocaleString()}
                      </p>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">Total</p>
                    </div>
                    <div>
                      <p className="text-title-m text-green-600 font-bold">
                        {range.assigned.toLocaleString()}
                      </p>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">Assigned</p>
                    </div>
                    <div>
                      <p className="text-title-m text-blue-600 font-bold">
                        {(range.total - range.assigned).toLocaleString()}
                      </p>
                      <p className="text-body-xs text-[var(--ds-color-text-muted)]">Available</p>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}

          <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-indigo-50 to-blue-50">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Order Additional Numbers
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
              <Button variant="secondary" size="md" className="justify-start">
                Request DID Block
              </Button>
              <Button variant="secondary" size="md" className="justify-start">
                Order Toll-Free Number
              </Button>
              <Button variant="secondary" size="md" className="justify-start">
                Expand Extension Range
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Porting Requests Tab */}
      {activeTab === 'porting' && (
        <div className="space-y-[var(--ds-space-6)]">
          {portingRequests.map((request) => (
            <Card key={request.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <div>
                  <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                    Port Request #{request.id}
                  </h3>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Badge variant="info" size="sm">
                      {request.status}
                    </Badge>
                    <span className="text-body-s text-[var(--ds-color-text-muted)]">
                      Expected: {request.expectedDate}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="secondary" size="sm">
                    View Details
                  </Button>
                  <Button variant="ghost" size="sm">
                    Update Status
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-6)]">
                <div>
                  <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Numbers to Port
                  </h4>
                  <div className="space-y-[var(--ds-space-2)]">
                    {request.numbers.map((number, index) => (
                      <div key={index} className="flex items-center space-x-[var(--ds-space-2)]">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-body-s text-[var(--ds-color-text-primary)]">
                          {number}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                    Carrier Transfer
                  </h4>
                  <div className="flex items-center space-x-[var(--ds-space-4)]">
                    <div className="text-center">
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">From</p>
                      <p className="text-body-m text-[var(--ds-color-text-primary)] font-medium">
                        {request.fromCarrier}
                      </p>
                    </div>
                    <div className="text-[var(--ds-color-text-muted)]">→</div>
                    <div className="text-center">
                      <p className="text-body-s text-[var(--ds-color-text-muted)]">To</p>
                      <p className="text-body-m text-[var(--ds-color-text-primary)] font-medium">
                        {request.toCarrier}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {request.notes && (
                <div className="mt-[var(--ds-space-4)] p-[var(--ds-space-3)] bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)]">
                  <p className="text-body-s text-[var(--ds-color-text-primary)]">
                    <strong>Notes:</strong> {request.notes}
                  </p>
                </div>
              )}
            </Card>
          ))}

          <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-green-50 to-emerald-50">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Initiate Number Porting
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-[var(--ds-space-3)]">
              <Button variant="secondary" size="md" className="justify-start">
                Port-In Request
              </Button>
              <Button variant="secondary" size="md" className="justify-start">
                Port-Out Request
              </Button>
              <Button variant="secondary" size="md" className="justify-start">
                Carrier Transfer
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Summary Statistics */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-purple-50 to-indigo-50">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Number Portfolio Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] text-center">
          <div>
            <p className="text-title-l text-[var(--ds-color-text-primary)] font-bold">
              {phoneNumbers.length}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Total Numbers</p>
          </div>
          <div>
            <p className="text-title-l text-green-600 font-bold">
              {phoneNumbers.filter(n => n.status === 'assigned').length}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Assigned</p>
          </div>
          <div>
            <p className="text-title-l text-blue-600 font-bold">
              {phoneNumbers.filter(n => n.status === 'unassigned').length}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Available</p>
          </div>
          <div>
            <p className="text-title-l text-orange-600 font-bold">
              ${phoneNumbers.reduce((sum, n) => sum + n.monthlyRate, 0).toFixed(0)}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Monthly Cost</p>
          </div>
        </div>
      </Card>
    </div>
  )
}