import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  extension: string
  directNumber: string
  department: string
  role: 'Employee' | 'Manager' | 'Admin' | 'SuperAdmin'
  status: 'active' | 'inactive' | 'suspended' | 'pending'
  lastLogin: string
  deviceCount: number
  assignedLicenses: string[]
}

export const UserManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'bulk' | 'roles'>('users')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set())

  // Mock user data
  const users: User[] = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      extension: '1234',
      directNumber: '+1 (555) 123-4567',
      department: 'Engineering',
      role: 'Employee',
      status: 'active',
      lastLogin: '2 hours ago',
      deviceCount: 2,
      assignedLicenses: ['Business Voice Professional', 'Mobile Client']
    },
    {
      id: '2',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@company.com',
      extension: '5678',
      directNumber: '+1 (555) 567-8901',
      department: 'Marketing',
      role: 'Manager',
      status: 'active',
      lastLogin: '1 day ago',
      deviceCount: 3,
      assignedLicenses: ['Business Voice Professional', 'Webex Meetings', 'Mobile Client']
    },
    {
      id: '3',
      firstName: 'Mike',
      lastName: 'Chen',
      email: 'mike.chen@company.com',
      extension: '9012',
      directNumber: '+1 (555) 901-2345',
      department: 'Sales',
      role: 'Employee',
      status: 'inactive',
      lastLogin: '1 week ago',
      deviceCount: 1,
      assignedLicenses: ['Business Voice Basic']
    },
    {
      id: '4',
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@company.com',
      extension: '3456',
      directNumber: '+1 (555) 345-6789',
      department: 'IT',
      role: 'Admin',
      status: 'active',
      lastLogin: '30 minutes ago',
      deviceCount: 4,
      assignedLicenses: ['Business Voice Professional', 'Webex Meetings', 'Mobile Client', 'Desktop Client']
    },
    {
      id: '5',
      firstName: 'Tom',
      lastName: 'Wilson',
      email: 'tom.wilson@company.com',
      extension: '7890',
      directNumber: '',
      department: 'HR',
      role: 'Employee',
      status: 'pending',
      lastLogin: 'Never',
      deviceCount: 0,
      assignedLicenses: []
    }
  ]

  const bulkActions = [
    { id: 'activate', label: 'Activate Users', variant: 'primary' },
    { id: 'suspend', label: 'Suspend Users', variant: 'warning' },
    { id: 'assign_license', label: 'Assign License', variant: 'secondary' },
    { id: 'remove_license', label: 'Remove License', variant: 'secondary' },
    { id: 'reset_password', label: 'Reset Passwords', variant: 'secondary' },
    { id: 'export', label: 'Export Selected', variant: 'ghost' },
    { id: 'delete', label: 'Delete Users', variant: 'destructive' }
  ]

  const rolePermissions = {
    Employee: ['Make calls', 'Access voicemail', 'Join meetings', 'Use mobile app'],
    Manager: ['All Employee permissions', 'View team analytics', 'Configure hunt groups', 'Access reports'],
    Admin: ['All Manager permissions', 'Provision users', 'Manage devices', 'Configure services'],
    SuperAdmin: ['All Admin permissions', 'System configuration', 'License management', 'Audit logs']
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = `${user.firstName} ${user.lastName} ${user.email} ${user.extension}`.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || user.role === filterRole
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'success'
      case 'inactive': return 'warning'
      case 'suspended': return 'error'
      case 'pending': return 'info'
      default: return 'info'
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'SuperAdmin': return 'error'
      case 'Admin': return 'warning'
      case 'Manager': return 'info'
      case 'Employee': return 'secondary'
      default: return 'secondary'
    }
  }

  const toggleUserSelection = (userId: string) => {
    const newSelection = new Set(selectedUsers)
    if (newSelection.has(userId)) {
      newSelection.delete(userId)
    } else {
      newSelection.add(userId)
    }
    setSelectedUsers(newSelection)
  }

  const selectAllUsers = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set())
    } else {
      setSelectedUsers(new Set(filteredUsers.map(user => user.id)))
    }
  }

  const handleBulkAction = (actionId: string) => {
    console.log(`Executing ${actionId} on users:`, Array.from(selectedUsers))
    // Implement bulk action logic
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            User Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Create, manage, and configure user accounts and permissions
          </p>
        </div>
        
        <div className="flex items-center space-x-[var(--ds-space-3)]">
          <Button variant="secondary" size="md">
            Import Users
          </Button>
          <Button variant="primary" size="md">
            Add New User
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-[var(--ds-space-1)] bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-md)]">
        {(['users', 'bulk', 'roles'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] text-body-m font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-[var(--ds-color-intent-primary)] shadow-sm'
                : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
            }`}
          >
            {tab === 'users' && 'User Directory'}
            {tab === 'bulk' && 'Bulk Operations'}
            {tab === 'roles' && 'Roles & Permissions'}
          </button>
        ))}
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Filters and Search */}
          <Card className="p-[var(--ds-space-6)]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-[var(--ds-space-4)]">
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Search Users
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Name, email, or extension"
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
              </div>
              
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Role
                </label>
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                >
                  <option value="all">All Roles</option>
                  <option value="Employee">Employee</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                  <option value="SuperAdmin">Super Admin</option>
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
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <Button variant="secondary" size="md" className="w-full">
                  Clear Filters
                </Button>
              </div>
            </div>
          </Card>

          {/* Bulk Actions Bar */}
          {selectedUsers.size > 0 && (
            <Card className="p-[var(--ds-space-4)] bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center justify-between">
                <p className="text-body-m text-[var(--ds-color-text-primary)]">
                  {selectedUsers.size} user{selectedUsers.size > 1 ? 's' : ''} selected
                </p>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  {bulkActions.slice(0, 4).map(action => (
                    <Button
                      key={action.id}
                      variant={action.variant as any}
                      size="sm"
                      onClick={() => handleBulkAction(action.id)}
                    >
                      {action.label}
                    </Button>
                  ))}
                  <Button variant="ghost" size="sm">
                    More Actions
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* User List */}
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[var(--ds-color-bg-muted)]">
                  <tr>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left">
                      <input
                        type="checkbox"
                        checked={selectedUsers.size === filteredUsers.length && filteredUsers.length > 0}
                        onChange={selectAllUsers}
                        className="rounded border-[var(--ds-color-border-default)]"
                      />
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      User
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Contact
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Role
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Status
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Devices
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-left text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Last Login
                    </th>
                    <th className="px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-right text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ds-color-border-subtle)]">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-[var(--ds-color-bg-muted)]">
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <input
                          type="checkbox"
                          checked={selectedUsers.has(user.id)}
                          onChange={() => toggleUserSelection(user.id)}
                          className="rounded border-[var(--ds-color-border-default)]"
                        />
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div className="flex items-center space-x-[var(--ds-space-3)]">
                          <div className="w-10 h-10 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center text-white text-body-s font-bold">
                            {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                          </div>
                          <div>
                            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                              {user.firstName} {user.lastName}
                            </p>
                            <p className="text-body-s text-[var(--ds-color-text-muted)]">
                              {user.department}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div>
                          <p className="text-body-s text-[var(--ds-color-text-primary)]">
                            {user.email}
                          </p>
                          <p className="text-body-s text-[var(--ds-color-text-muted)]">
                            Ext: {user.extension}
                            {user.directNumber && ` • ${user.directNumber}`}
                          </p>
                        </div>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <Badge variant={getRoleColor(user.role) as any} size="sm">
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <Badge variant={getStatusColor(user.status) as any} size="sm">
                          {user.status}
                        </Badge>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div className="flex items-center space-x-[var(--ds-space-2)]">
                          <span className="text-body-s text-[var(--ds-color-text-primary)]">
                            {user.deviceCount}
                          </span>
                          <span className="text-body-xs text-[var(--ds-color-text-muted)]">
                            device{user.deviceCount !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">
                          {user.lastLogin}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)] text-right">
                        <div className="flex items-center justify-end space-x-[var(--ds-space-2)]">
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                          <Button variant="ghost" size="sm">
                            Reset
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

      {/* Bulk Operations Tab */}
      {activeTab === 'bulk' && (
        <div className="space-y-[var(--ds-space-6)]">
          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Bulk Import Users
            </h3>
            <div className="space-y-[var(--ds-space-4)]">
              <div className="border-2 border-dashed border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-lg)] p-[var(--ds-space-8)] text-center">
                <div className="space-y-[var(--ds-space-3)]">
                  <div className="w-12 h-12 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center mx-auto">
                    <Icon name="folder" size="lg" colorToken="ds-color-text-muted" />
                  </div>
                  <div>
                    <p className="text-body-l text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                      Drag and drop CSV file or click to browse
                    </p>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      Maximum file size: 10MB. Supported format: CSV
                    </p>
                  </div>
                  <Button variant="secondary" size="md">
                    Choose File
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center space-x-[var(--ds-space-4)]">
                <Button variant="ghost" size="md">
                  Download Template
                </Button>
                <Button variant="ghost" size="md">
                  View Import History
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-6)]">
            <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Bulk Export Users
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Export Format
                </label>
                <select className="w-full px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]">
                  <option>CSV</option>
                  <option>Excel (XLSX)</option>
                  <option>JSON</option>
                </select>
              </div>
              
              <div>
                <label className="block text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Include Fields
                </label>
                <div className="space-y-[var(--ds-space-2)]">
                  <label className="flex items-center space-x-[var(--ds-space-2)]">
                    <input type="checkbox" defaultChecked className="rounded border-[var(--ds-color-border-default)]" />
                    <span className="text-body-s">Contact Information</span>
                  </label>
                  <label className="flex items-center space-x-[var(--ds-space-2)]">
                    <input type="checkbox" defaultChecked className="rounded border-[var(--ds-color-border-default)]" />
                    <span className="text-body-s">Phone Numbers</span>
                  </label>
                  <label className="flex items-center space-x-[var(--ds-space-2)]">
                    <input type="checkbox" className="rounded border-[var(--ds-color-border-default)]" />
                    <span className="text-body-s">Device Information</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="mt-[var(--ds-space-4)]">
              <Button variant="primary" size="md">
                Export All Users
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Roles & Permissions Tab */}
      {activeTab === 'roles' && (
        <div className="space-y-[var(--ds-space-6)]">
          {Object.entries(rolePermissions).map(([role, permissions]) => (
            <Card key={role} className="p-[var(--ds-space-6)]">
              <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <h3 className="text-title-s text-[var(--ds-color-text-primary)]">
                    {role}
                  </h3>
                  <Badge variant={getRoleColor(role) as any} size="sm">
                    {users.filter(user => user.role === role).length} users
                  </Badge>
                </div>
                <Button variant="ghost" size="sm">
                  Edit Permissions
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--ds-space-3)]">
                {permissions.map((permission, index) => (
                  <div key={index} className="flex items-center space-x-[var(--ds-space-2)]">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-body-s text-[var(--ds-color-text-primary)]">
                      {permission}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Statistics */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-green-50 to-emerald-50">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          User Statistics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[var(--ds-space-4)] text-center">
          <div>
            <p className="text-title-l text-[var(--ds-color-text-primary)] font-bold">
              {users.length}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Total Users</p>
          </div>
          <div>
            <p className="text-title-l text-green-600 font-bold">
              {users.filter(u => u.status === 'active').length}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Active</p>
          </div>
          <div>
            <p className="text-title-l text-orange-600 font-bold">
              {users.filter(u => u.status === 'pending').length}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Pending</p>
          </div>
          <div>
            <p className="text-title-l text-blue-600 font-bold">
              {users.reduce((sum, u) => sum + u.deviceCount, 0)}
            </p>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">Total Devices</p>
          </div>
        </div>
      </Card>
    </div>
  )
}