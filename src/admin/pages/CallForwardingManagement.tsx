import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface UserForwardingStatus {
  id: string
  user: {
    name: string
    email: string
    extension: string
    department: string
  }
  activeRules: number
  forwardingEnabled: boolean
  primaryDestination: string
  lastModified: string
  status: 'active' | 'inactive' | 'error'
}

interface ForwardingPolicy {
  id: string
  name: string
  description: string
  scope: 'global' | 'department' | 'user_group'
  target: string
  rules: string[]
  enabled: boolean
  usersCount: number
  createdBy: string
  lastModified: string
}

interface ForwardingTemplate {
  id: string
  name: string
  description: string
  rules: {
    type: string
    destination: string
    schedule: string
  }[]
  category: 'executive' | 'sales' | 'support' | 'general'
  usageCount: number
}

export const CallForwardingManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'policies' | 'templates' | 'analytics'>('overview')
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [bulkAction, setBulkAction] = useState('')

  // Mock data - User forwarding status
  const [userForwarding, setUserForwarding] = useState<UserForwardingStatus[]>([
    {
      id: '1',
      user: { name: 'John Smith', email: 'john.smith@company.com', extension: '1001', department: 'Sales' },
      activeRules: 2,
      forwardingEnabled: true,
      primaryDestination: '+1 (555) 123-4567',
      lastModified: '2 hours ago',
      status: 'active'
    },
    {
      id: '2',
      user: { name: 'Sarah Johnson', email: 'sarah.johnson@company.com', extension: '1002', department: 'Support' },
      activeRules: 1,
      forwardingEnabled: true,
      primaryDestination: 'Voicemail',
      lastModified: '1 day ago',
      status: 'active'
    },
    {
      id: '3',
      user: { name: 'Mike Chen', email: 'mike.chen@company.com', extension: '1003', department: 'Engineering' },
      activeRules: 0,
      forwardingEnabled: false,
      primaryDestination: 'None',
      lastModified: '1 week ago',
      status: 'inactive'
    },
    {
      id: '4',
      user: { name: 'Lisa Rodriguez', email: 'lisa.rodriguez@company.com', extension: '1004', department: 'Sales' },
      activeRules: 3,
      forwardingEnabled: true,
      primaryDestination: 'Invalid destination',
      lastModified: '3 hours ago',
      status: 'error'
    }
  ])

  // Mock data - Forwarding policies
  const [policies, setPolicies] = useState<ForwardingPolicy[]>([
    {
      id: '1',
      name: 'Executive Forward Policy',
      description: 'Standard forwarding rules for executive team',
      scope: 'user_group',
      target: 'Executive Team',
      rules: ['Always forward to mobile', 'Forward to assistant when busy', 'Emergency escalation'],
      enabled: true,
      usersCount: 8,
      createdBy: 'Admin User',
      lastModified: '1 week ago'
    },
    {
      id: '2',
      name: 'Sales Team After Hours',
      description: 'Forward sales calls after business hours to support',
      scope: 'department',
      target: 'Sales',
      rules: ['Forward to support queue after 6 PM', 'Weekend forwarding to on-call'],
      enabled: true,
      usersCount: 24,
      createdBy: 'Sales Manager',
      lastModified: '3 days ago'
    },
    {
      id: '3',
      name: 'Global Emergency Forward',
      description: 'Emergency forwarding for system outages',
      scope: 'global',
      target: 'All Users',
      rules: ['Forward all calls to emergency line'],
      enabled: false,
      usersCount: 156,
      createdBy: 'System Admin',
      lastModified: '2 months ago'
    }
  ])

  // Mock data - Forwarding templates
  const [templates, setTemplates] = useState<ForwardingTemplate[]>([
    {
      id: '1',
      name: 'Basic Mobile Forward',
      description: 'Simple mobile phone forwarding setup',
      rules: [
        { type: 'Always', destination: 'Mobile Phone', schedule: 'Always' },
        { type: 'No Answer', destination: 'Voicemail', schedule: 'After 4 rings' }
      ],
      category: 'general',
      usageCount: 45
    },
    {
      id: '2',
      name: 'Executive Assistant Setup',
      description: 'Forward to assistant with escalation',
      rules: [
        { type: 'Busy', destination: 'Assistant Extension', schedule: 'Business hours' },
        { type: 'No Answer', destination: 'Assistant Mobile', schedule: 'After 3 rings' },
        { type: 'After Hours', destination: 'Mobile Phone', schedule: 'Outside business hours' }
      ],
      category: 'executive',
      usageCount: 12
    },
    {
      id: '3',
      name: 'Sales Team Standard',
      description: 'Standard sales rep forwarding configuration',
      rules: [
        { type: 'Busy', destination: 'Voicemail', schedule: 'Always' },
        { type: 'No Answer', destination: 'Mobile Phone', schedule: 'Business hours only' },
        { type: 'After Hours', destination: 'Sales Queue', schedule: 'Outside business hours' }
      ],
      category: 'sales',
      usageCount: 28
    }
  ])

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const selectAllUsers = () => {
    setSelectedUsers(userForwarding.map(u => u.id))
  }

  const clearSelection = () => {
    setSelectedUsers([])
  }

  const handleBulkAction = () => {
    if (!bulkAction || selectedUsers.length === 0) return
    
    // Handle bulk actions
    console.log(`Applying ${bulkAction} to users:`, selectedUsers)
    
    // Reset after action
    setBulkAction('')
    setSelectedUsers([])
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'success'
      case 'inactive': return 'warning'
      case 'error': return 'error'
      default: return 'info'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'executive': return 'info'
      case 'sales': return 'success'
      case 'support': return 'warning'
      case 'general': return 'secondary'
      default: return 'ghost'
    }
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Call Forwarding Management
          </h1>
          <p className="text-body-l text-[var(--ds-color-text-muted)]">
            Manage organization-wide call forwarding policies and user configurations
          </p>
        </div>
        <div className="flex items-center space-x-[var(--ds-space-2)]">
          <Button variant="secondary" size="md">
            <Icon name="download" size="sm" className="mr-[var(--ds-space-1)]" />
            Export Report
          </Button>
          <Button variant="primary" size="md">
            <Icon name="plus" size="sm" className="mr-[var(--ds-space-1)]" />
            Create Policy
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                <Icon name="users" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-primary)]">
                  {userForwarding.filter(u => u.forwardingEnabled).length}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Active Users</p>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-success)] rounded-full flex items-center justify-center">
                <Icon name="phone-forwarded" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-success)]">
                  {userForwarding.reduce((sum, u) => sum + u.activeRules, 0)}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Total Rules</p>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-warning)] rounded-full flex items-center justify-center">
                <Icon name="shield" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-warning)]">
                  {policies.filter(p => p.enabled).length}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Active Policies</p>
              </div>
            </div>
          </Card>

          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-12 h-12 bg-[var(--ds-color-intent-error)] rounded-full flex items-center justify-center">
                <Icon name="alert-triangle" size="lg" className="text-white" />
              </div>
              <div>
                <p className="text-title-l text-[var(--ds-color-intent-error)]">
                  {userForwarding.filter(u => u.status === 'error').length}
                </p>
                <p className="text-body-s text-[var(--ds-color-text-muted)]">Issues</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="border-b border-[var(--ds-color-border-default)]">
        <nav className="-mb-px flex space-x-[var(--ds-space-8)]" role="tablist">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'users', label: 'User Management', count: userForwarding.length },
            { id: 'policies', label: 'Policies', count: policies.length },
            { id: 'templates', label: 'Templates', count: templates.length },
            { id: 'analytics', label: 'Analytics' }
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

      {/* User Management Tab */}
      {activeTab === 'users' && (
        <div className="space-y-[var(--ds-space-4)]">
          {/* Bulk Actions */}
          <Card className="p-[var(--ds-space-4)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <button
                    onClick={selectedUsers.length === userForwarding.length ? clearSelection : selectAllUsers}
                    className="flex items-center space-x-[var(--ds-space-2)] text-body-m text-[var(--ds-color-text-primary)]"
                  >
                    <div className={`w-4 h-4 border rounded ${
                      selectedUsers.length === userForwarding.length 
                        ? 'bg-[var(--ds-color-intent-primary)] border-[var(--ds-color-intent-primary)]' 
                        : selectedUsers.length > 0
                        ? 'bg-[var(--ds-color-intent-primary)] border-[var(--ds-color-intent-primary)]'
                        : 'border-[var(--ds-color-border-default)]'
                    }`}>
                      {selectedUsers.length > 0 && (
                        <Icon name="check" size="sm" className="text-white" />
                      )}
                    </div>
                    <span>
                      {selectedUsers.length === 0 ? 'Select All' : 
                       selectedUsers.length === userForwarding.length ? 'Deselect All' : 
                       `${selectedUsers.length} Selected`}
                    </span>
                  </button>
                </div>

                {selectedUsers.length > 0 && (
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <select
                      value={bulkAction}
                      onChange={(e) => setBulkAction(e.target.value)}
                      className="px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                    >
                      <option value="">Choose Action...</option>
                      <option value="enable">Enable Forwarding</option>
                      <option value="disable">Disable Forwarding</option>
                      <option value="apply_template">Apply Template</option>
                      <option value="reset">Reset Rules</option>
                    </select>
                    <Button 
                      variant="primary" 
                      size="sm" 
                      onClick={handleBulkAction}
                      disabled={!bulkAction}
                    >
                      Apply
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <input
                  type="text"
                  placeholder="Search users..."
                  className="px-[var(--ds-space-3)] py-[var(--ds-space-2)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)]"
                />
                <Button variant="ghost" size="sm">
                  <Icon name="filter" size="sm" />
                </Button>
              </div>
            </div>
          </Card>

          {/* User List */}
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[var(--ds-color-bg-muted)]">
                  <tr>
                    <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      User
                    </th>
                    <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Status
                    </th>
                    <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Active Rules
                    </th>
                    <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Primary Destination
                    </th>
                    <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Last Modified
                    </th>
                    <th className="text-left px-[var(--ds-space-4)] py-[var(--ds-space-3)] text-body-s font-medium text-[var(--ds-color-text-muted)]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {userForwarding.map((user) => (
                    <tr key={user.id} className="border-b border-[var(--ds-color-border-subtle)]">
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div className="flex items-center space-x-[var(--ds-space-3)]">
                          <button
                            onClick={() => toggleUserSelection(user.id)}
                            className={`w-4 h-4 border rounded ${
                              selectedUsers.includes(user.id)
                                ? 'bg-[var(--ds-color-intent-primary)] border-[var(--ds-color-intent-primary)]'
                                : 'border-[var(--ds-color-border-default)]'
                            }`}
                          >
                            {selectedUsers.includes(user.id) && (
                              <Icon name="check" size="sm" className="text-white" />
                            )}
                          </button>
                          <div>
                            <p className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
                              {user.user.name}
                            </p>
                            <p className="text-body-s text-[var(--ds-color-text-muted)]">
                              {user.user.email} • Ext {user.user.extension}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <Badge variant={getStatusColor(user.status)} size="sm">
                          {user.status === 'active' ? 'Active' : 
                           user.status === 'inactive' ? 'Inactive' : 'Error'}
                        </Badge>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-m text-[var(--ds-color-text-primary)]">
                          {user.activeRules}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">
                          {user.primaryDestination}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <span className="text-body-s text-[var(--ds-color-text-muted)]">
                          {user.lastModified}
                        </span>
                      </td>
                      <td className="px-[var(--ds-space-4)] py-[var(--ds-space-4)]">
                        <div className="flex items-center space-x-[var(--ds-space-2)]">
                          <Button variant="ghost" size="sm">
                            <Icon name="edit" size="sm" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Icon name="settings" size="sm" />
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

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="space-y-[var(--ds-space-4)]">
          <div className="flex items-center justify-between">
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Manage organization-wide forwarding policies
            </p>
            <Button variant="primary" size="md">
              <Icon name="plus" size="sm" className="mr-[var(--ds-space-1)]" />
              Create Policy
            </Button>
          </div>

          {policies.map((policy) => (
            <Card key={policy.id} className="p-[var(--ds-space-6)]">
              <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                <div className="flex items-center space-x-[var(--ds-space-3)]">
                  <div className="w-10 h-10 bg-[var(--ds-color-bg-muted)] rounded-full flex items-center justify-center">
                    <Icon name="shield" size="md" />
                  </div>
                  <div>
                    <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                      {policy.name}
                    </h3>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {policy.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Badge variant={policy.enabled ? 'success' : 'warning'} size="sm">
                    {policy.enabled ? 'Active' : 'Inactive'}
                  </Badge>
                  <button
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      policy.enabled ? 'bg-[var(--ds-color-intent-primary)]' : 'bg-[var(--ds-color-bg-muted)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        policy.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)] mb-[var(--ds-space-4)]">
                <div>
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    Scope
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {policy.scope === 'global' ? 'All Users' : 
                     policy.scope === 'department' ? `${policy.target} Department` : 
                     policy.target}
                  </p>
                </div>
                <div>
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    Affected Users
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {policy.usersCount} users
                  </p>
                </div>
                <div>
                  <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                    Last Modified
                  </p>
                  <p className="text-body-s text-[var(--ds-color-text-muted)]">
                    {policy.lastModified}
                  </p>
                </div>
              </div>

              <div className="mb-[var(--ds-space-4)]">
                <p className="text-body-s font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                  Rules
                </p>
                <div className="flex flex-wrap gap-[var(--ds-space-2)]">
                  {policy.rules.map((rule, index) => (
                    <Badge key={index} variant="ghost" size="sm">
                      {rule}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end space-x-[var(--ds-space-2)]">
                <Button variant="ghost" size="sm">
                  <Icon name="eye" size="sm" className="mr-[var(--ds-space-1)]" />
                  View Details
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="edit" size="sm" className="mr-[var(--ds-space-1)]" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm">
                  <Icon name="copy" size="sm" className="mr-[var(--ds-space-1)]" />
                  Duplicate
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div className="space-y-[var(--ds-space-4)]">
          <div className="flex items-center justify-between">
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Pre-configured forwarding templates for common scenarios
            </p>
            <Button variant="primary" size="md">
              <Icon name="plus" size="sm" className="mr-[var(--ds-space-1)]" />
              Create Template
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--ds-space-4)]">
            {templates.map((template) => (
              <Card key={template.id} className="p-[var(--ds-space-6)]">
                <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
                  <div>
                    <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-1)]">
                      {template.name}
                    </h3>
                    <p className="text-body-s text-[var(--ds-color-text-muted)]">
                      {template.description}
                    </p>
                  </div>
                  <Badge variant={getCategoryColor(template.category)} size="sm">
                    {template.category}
                  </Badge>
                </div>

                <div className="space-y-[var(--ds-space-2)] mb-[var(--ds-space-4)]">
                  {template.rules.map((rule, index) => (
                    <div key={index} className="flex items-center justify-between text-body-s">
                      <span className="text-[var(--ds-color-text-primary)] font-medium">
                        {rule.type}
                      </span>
                      <span className="text-[var(--ds-color-text-muted)]">
                        {rule.destination}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
                  <span className="text-body-s text-[var(--ds-color-text-muted)]">
                    Used {template.usageCount} times
                  </span>
                </div>

                <div className="flex items-center space-x-[var(--ds-space-2)]">
                  <Button variant="primary" size="sm" className="flex-1">
                    Apply Template
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Icon name="edit" size="sm" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Icon name="copy" size="sm" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-[var(--ds-space-6)]">
          {/* Analytics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--ds-space-4)]">
            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Forward Success Rate
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-success)]">98.5%</p>
              <p className="text-body-s text-[var(--ds-color-text-success)]">+2.1% from last month</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Avg Forward Time
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">1.2s</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">Industry avg: 2.1s</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Most Used Destination
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-primary)]">Mobile</p>
              <p className="text-body-s text-[var(--ds-color-text-muted)]">67% of forwards</p>
            </Card>

            <Card className="p-[var(--ds-space-4)]">
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
                Failed Forwards
              </h4>
              <p className="text-title-l text-[var(--ds-color-intent-error)]">23</p>
              <p className="text-body-s text-[var(--ds-color-text-error)]">Needs attention</p>
            </Card>
          </div>

          {/* Charts Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--ds-space-6)]">
            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Forwarding Volume by Hour
              </h3>
              <div className="h-64 bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                <p className="text-body-l text-[var(--ds-color-text-muted)]">
                  Chart: Daily forwarding patterns
                </p>
              </div>
            </Card>

            <Card className="p-[var(--ds-space-6)]">
              <h3 className="text-title-m text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
                Destination Types Distribution
              </h3>
              <div className="h-64 bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-md)] flex items-center justify-center">
                <p className="text-body-l text-[var(--ds-color-text-muted)]">
                  Chart: Mobile vs Voicemail vs Extension distribution
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}