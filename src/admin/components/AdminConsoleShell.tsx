import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { RoleSwitcher, useRole } from '../../core/components/RoleSwitcher'
import { Icon } from '../../ds/components/common/Icon'
import { Badge } from '../../ds/components/common/Badge'

export const AdminConsoleShell = () => {
  const location = useLocation()
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['overview', 'users', 'telephony', 'features', 'intelligence']))
  const roleSwitcherRef = useRef<HTMLDivElement>(null)
  const { currentRole, setRole } = useRole()

  const isActive = (path: string) => {
    return location.pathname === path
  }

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId)
    } else {
      newExpanded.add(sectionId)
    }
    setExpandedSections(newExpanded)
  }

  // Close role switcher when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (roleSwitcherRef.current && !roleSwitcherRef.current.contains(event.target as Node)) {
        setIsRoleSwitcherOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Navigation structure following UCaaS best practices
  const navigationSections = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'layout-dashboard',
      items: [
        { path: '/admin/dashboard', label: 'Dashboard', icon: 'home', badge: null }
      ]
    },
    {
      id: 'users',
      label: 'Users & Access',
      icon: 'users',
      items: [
        { path: '/admin/users', label: 'User Management', icon: 'user-plus', badge: null },
        { path: '/admin/groups', label: 'Groups & Departments', icon: 'users', badge: null },
        { path: '/admin/roles', label: 'Roles & Permissions', icon: 'shield', badge: null },
        { path: '/admin/directory', label: 'Company Directory', icon: 'book', badge: null }
      ]
    },
    {
      id: 'telephony',
      label: 'Telephony',
      icon: 'phone',
      items: [
        { path: '/admin/numbers', label: 'Phone Numbers', icon: 'phone', badge: null },
        { path: '/admin/devices', label: 'Devices', icon: 'smartphone', badge: null },
        { path: '/admin/forwarding', label: 'Call Routing', icon: 'phone-forwarded', badge: null },
        { path: '/admin/call-control', label: 'Call Policies', icon: 'phone-call', badge: null },
        { path: '/admin/hunt-groups', label: 'Hunt Groups', icon: 'users', badge: null },
        { path: '/admin/sequential-ring', label: 'Sequential Ring', icon: 'phone-incoming', badge: null },
        { path: '/admin/ivr', label: 'Auto Attendant & IVR', icon: 'git-branch', badge: null },
        { path: '/admin/queues', label: 'Call Queues', icon: 'list', badge: null },
        { path: '/admin/key-system', label: 'Key System', icon: 'grid', badge: null }
      ]
    },
    {
      id: 'features',
      label: 'Features',
      icon: 'layers',
      items: [
        { path: '/admin/unified-communications', label: 'Unified Communications', icon: 'message-square', badge: null },
        { path: '/admin/conferencing', label: 'Conferencing', icon: 'video', badge: null },
        { path: '/admin/be-anywhere', label: 'Mobility (Be Anywhere)', icon: 'map-pin', badge: null },
        { path: '/admin/click-to-call', label: 'Click-to-Call', icon: 'mouse-pointer', badge: null },
        { path: '/admin/voicemail', label: 'Voicemail Settings', icon: 'voicemail', badge: null },
        { path: '/admin/recording', label: 'Call Recording', icon: 'mic', badge: null }
      ]
    },
    {
      id: 'integrations',
      label: 'Integrations',
      icon: 'plug',
      items: [
        { path: '/admin/webex-integration', label: 'Webex', icon: 'video', badge: 'Active' },
        { path: '/admin/crm', label: 'CRM Integrations', icon: 'database', badge: null },
        { path: '/admin/api', label: 'API Management', icon: 'code', badge: null },
        { path: '/admin/webhooks', label: 'Webhooks', icon: 'zap', badge: null }
      ]
    },
    {
      id: 'analytics',
      label: 'Analytics & Reports',
      icon: 'bar-chart',
      items: [
        { path: '/admin/analytics', label: 'Call Analytics', icon: 'activity', badge: null },
        { path: '/admin/reports', label: 'Reports', icon: 'file-text', badge: null },
        { path: '/admin/quality', label: 'Quality Management', icon: 'award', badge: null },
        { path: '/admin/audit', label: 'Audit Logs', icon: 'shield', badge: null }
      ]
    },
    {
      id: 'intelligence',
      label: 'AI Intelligence',
      icon: 'cpu',
      items: [
        { path: '/admin/ai-dashboard', label: 'AI Dashboard', icon: 'activity', badge: 'Beta' },
        { path: '/admin/forecasting', label: 'Call Volume Forecasting', icon: 'trending-up', badge: null },
        { path: '/admin/routing-optimization', label: 'Routing Optimization', icon: 'git-branch', badge: null },
        { path: '/admin/sentiment-analysis', label: 'Sentiment Analysis', icon: 'smile', badge: null },
        { path: '/admin/agent-coaching', label: 'Agent Coaching', icon: 'award', badge: null },
        { path: '/admin/churn-prediction', label: 'Churn Prediction', icon: 'alert-triangle', badge: null },
        { path: '/admin/efficiency-alerts', label: 'Efficiency Alerts', icon: 'zap', badge: null },
        { path: '/admin/transcription', label: 'Voicemail Transcription', icon: 'file-text', badge: null }
      ]
    },
    {
      id: 'billing',
      label: 'Billing & Usage',
      icon: 'credit-card',
      items: [
        { path: '/admin/billing', label: 'Billing Overview', icon: 'dollar-sign', badge: null },
        { path: '/admin/usage', label: 'Usage Reports', icon: 'pie-chart', badge: null },
        { path: '/admin/licenses', label: 'License Management', icon: 'key', badge: null },
        { path: '/admin/invoices', label: 'Invoices', icon: 'file-text', badge: null }
      ]
    },
    {
      id: 'settings',
      label: 'System Settings',
      icon: 'settings',
      items: [
        { path: '/admin/services', label: 'Service Configuration', icon: 'sliders', badge: null },
        { path: '/admin/security', label: 'Security Settings', icon: 'lock', badge: null },
        { path: '/admin/notifications', label: 'System Notifications', icon: 'bell', badge: null },
        { path: '/admin/settings', label: 'General Settings', icon: 'settings', badge: null }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-[var(--ds-color-bg-canvas)] flex">
      {/* Skip to main content link for screen readers */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[var(--ds-color-intent-primary)] text-white px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] z-50"
      >
        Skip to main content
      </a>
      
      {/* Sidebar Navigation */}
      <aside className={`${isSidebarCollapsed ? 'w-16' : 'w-64'} bg-[var(--ds-color-bg-surface)] border-r border-[var(--ds-color-border-default)] transition-all duration-200 flex flex-col`}>
        {/* Brand Header */}
        <div className="h-16 border-b border-[var(--ds-color-border-default)] flex items-center justify-between px-[var(--ds-space-4)]">
          {!isSidebarCollapsed && (
            <div className="flex items-center space-x-[var(--ds-space-2)]">
              <span className="text-title-m text-[var(--ds-color-text-primary)] font-semibold">
                Business Voice
              </span>
              <Badge variant="destructive" size="sm">ADMIN</Badge>
            </div>
          )}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-[var(--ds-space-2)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors"
            aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Icon name={isSidebarCollapsed ? "chevron-right" : "chevron-left"} size="sm" />
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 overflow-y-auto py-[var(--ds-space-4)]" role="navigation" aria-label="Admin navigation">
          {navigationSections.map((section) => (
            <div key={section.id} className="mb-[var(--ds-space-2)]">
              {/* Section Header */}
              {!isSidebarCollapsed ? (
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-[var(--ds-space-4)] py-[var(--ds-space-2)] flex items-center justify-between hover:bg-[var(--ds-color-bg-muted)] transition-colors"
                >
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name={section.icon} size="sm" />
                    <span className="text-body-s font-medium text-[var(--ds-color-text-muted)] uppercase tracking-wider">
                      {section.label}
                    </span>
                  </div>
                  <Icon 
                    name={expandedSections.has(section.id) ? "chevron-down" : "chevron-right"} 
                    size="xs"
                  />
                </button>
              ) : (
                <div className="px-[var(--ds-space-3)] py-[var(--ds-space-1)]">
                  <Icon name={section.icon} size="sm" />
                </div>
              )}

              {/* Section Items */}
              {(!isSidebarCollapsed && expandedSections.has(section.id)) && (
                <div className="ml-[var(--ds-space-2)]">
                  {section.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center justify-between px-[var(--ds-space-4)] py-[var(--ds-space-2)] text-body-m transition-colors rounded-l-[var(--ds-radius-md)] ${
                        isActive(item.path)
                          ? 'bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-intent-primary)] border-r-2 border-[var(--ds-color-intent-primary)]'
                          : 'text-[var(--ds-color-text-secondary)] hover:text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-subtle)]'
                      }`}
                    >
                      <div className="flex items-center space-x-[var(--ds-space-3)]">
                        <Icon name={item.icon} size="xs" />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <Badge variant="success" size="sm">{item.badge}</Badge>
                      )}
                    </Link>
                  ))}
                </div>
              )}

              {/* Collapsed state - show tooltip items */}
              {isSidebarCollapsed && expandedSections.has(section.id) && (
                <div>
                  {section.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center justify-center py-[var(--ds-space-2)] transition-colors ${
                        isActive(item.path)
                          ? 'bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-intent-primary)] border-r-2 border-[var(--ds-color-intent-primary)]'
                          : 'text-[var(--ds-color-text-secondary)] hover:text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-subtle)]'
                      }`}
                      title={item.label}
                    >
                      <Icon name={item.icon} size="sm" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom Section - Help & Support */}
        <div className="border-t border-[var(--ds-color-border-default)] p-[var(--ds-space-4)]">
          {!isSidebarCollapsed ? (
            <div className="space-y-[var(--ds-space-2)]">
              <Link to="/admin/help" className="flex items-center space-x-[var(--ds-space-2)] text-body-s text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]">
                <Icon name="help-circle" size="xs" />
                <span>Help & Documentation</span>
              </Link>
              <Link to="/admin/support" className="flex items-center space-x-[var(--ds-space-2)] text-body-s text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]">
                <Icon name="message-circle" size="xs" />
                <span>Contact Support</span>
              </Link>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-[var(--ds-space-2)]">
              <Icon name="help-circle" size="sm" />
              <Icon name="message-circle" size="sm" />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-[var(--ds-color-bg-surface)] border-b border-[var(--ds-color-border-default)] px-[var(--ds-space-6)]">
          <div className="h-full flex items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Icon name="search" size="sm" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--ds-color-text-muted)]" />
                <input
                  type="search"
                  placeholder="Search users, numbers, devices..."
                  className="w-full pl-10 pr-4 py-2 bg-[var(--ds-color-bg-muted)] border border-[var(--ds-color-border-subtle)] rounded-[var(--ds-radius-md)] text-body-m focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-border-brand)]"
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-[var(--ds-space-4)]">
              {/* Quick Actions */}
              <button className="p-[var(--ds-space-2)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors relative">
                <Icon name="bell" size="sm" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--ds-color-intent-error)] rounded-full"></span>
              </button>
              
              <button className="p-[var(--ds-space-2)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors">
                <Icon name="settings" size="sm" />
              </button>

              {/* User Menu */}
              <div className="relative" ref={roleSwitcherRef}>
                <button 
                  onClick={() => setIsRoleSwitcherOpen(!isRoleSwitcherOpen)}
                  className="flex items-center space-x-[var(--ds-space-2)] text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-muted)] px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-md)] transition-colors"
                  aria-label="Open user menu"
                  aria-expanded={isRoleSwitcherOpen}
                  aria-haspopup="true"
                >
                  <div className="w-8 h-8 bg-[var(--ds-color-intent-error)] rounded-full flex items-center justify-center text-white text-body-s font-medium">
                    A
                  </div>
                  <div className="text-left">
                    <div className="text-body-m font-medium">Admin User</div>
                    <div className="text-body-xs text-[var(--ds-color-text-muted)]">{currentRole}</div>
                  </div>
                  <Icon name="chevron-down" size="xs" />
                </button>
                <RoleSwitcher 
                  currentRole={currentRole}
                  onRoleChange={setRole}
                  isOpen={isRoleSwitcherOpen}
                  onClose={() => setIsRoleSwitcherOpen(false)}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main id="main-content" className="flex-1 p-[var(--ds-space-6)] overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}