import { Outlet, Link, useLocation } from 'react-router-dom'
import { Icon } from '../../ds/components/common/Icon'
import { Card } from '../../ds/components/common/Card'
import { AssistantDock } from '../components/ai/AssistantDock'

export const Shell = () => {
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true
    return path !== '/' && location.pathname.startsWith(path)
  }

  const navigationItems = [
    { path: '/', label: 'Dashboard', icon: 'layout-dashboard' },
    { path: '/communications', label: 'Communications', icon: 'phone' },
    { path: '/services', label: 'Services', icon: 'settings' },
    { path: '/analytics', label: 'Analytics', icon: 'bar-chart' },
    { path: '/click-to-call', label: 'Click-to-Call', icon: 'phone' },
    { path: '/settings', label: 'Settings', icon: 'gear' }
  ]

  return (
    <div className="min-h-screen bg-[var(--ds-color-bg-canvas)]">
      {/* Skip to main content link for screen readers */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[var(--ds-color-intent-primary)] text-white px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] z-50"
      >
        Skip to main content
      </a>
      
      {/* Top Navigation */}
      <header className="bg-[var(--ds-color-bg-surface)] border-b border-[var(--ds-color-border-default)]">
        <div className="max-w-7xl mx-auto px-[var(--ds-space-4)] sm:px-[var(--ds-space-6)] lg:px-[var(--ds-space-8)]">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center">
              <Link
                to="/"
                className="text-[var(--ds-font-size-xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] hover:text-[var(--ds-color-intent-primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] rounded-[var(--ds-radius-sm)]"
              >
                Business Voice
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:block" role="navigation" aria-label="Main navigation">
              <ul className="flex space-x-[var(--ds-space-1)]" role="menubar">
                {navigationItems.map((item) => (
                  <li key={item.path} role="none">
                    <Link
                      to={item.path}
                      className={`px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] ${
                        isActive(item.path)
                          ? 'text-[var(--ds-color-intent-primary)] bg-[var(--ds-color-intent-primary-subtle)]'
                          : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-muted)]'
                      }`}
                      role="menuitem"
                      aria-current={isActive(item.path) ? 'page' : undefined}
                    >
                      <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)]">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              {/* Security Badge */}
              <div className="hidden sm:flex items-center space-x-[var(--ds-space-2)] px-[var(--ds-space-3)] py-[var(--ds-space-1)] bg-green-50 border border-green-200 rounded-full">
                <Icon name="shield" size={14} className="text-green-600" />
                <span className="text-[var(--ds-font-size-xs)] font-[var(--ds-font-weight-medium)] text-green-700">
                  SOC 2 Compliant
                </span>
              </div>

              {/* Notifications */}
              <button 
                className="relative p-[var(--ds-space-2)] text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                aria-label="View notifications"
                title="Notifications"
              >
                <Icon name="bell" size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--ds-color-intent-danger)] rounded-full"></span>
              </button>

              {/* User Menu */}
              <button 
                className="flex items-center space-x-[var(--ds-space-2)] p-[var(--ds-space-2)] text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                aria-label="User menu"
                title="Account settings"
              >
                <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                  <Icon name="user" size={16} className="text-white" />
                </div>
                <span className="hidden md:block text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)]">
                  Admin
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Sidebar - Hidden by default, would need state management for mobile menu */}
      <aside className="lg:hidden">
        <Card className="fixed inset-y-0 left-0 z-40 w-64 transform -translate-x-full transition-transform duration-300 ease-in-out">
          <nav className="p-[var(--ds-space-4)]" role="navigation" aria-label="Mobile navigation">
            <ul className="space-y-[var(--ds-space-1)]">
              {navigationItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-[var(--ds-space-3)] px-[var(--ds-space-3)] py-[var(--ds-space-3)] rounded-[var(--ds-radius-md)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] ${
                      isActive(item.path)
                        ? 'text-[var(--ds-color-intent-primary)] bg-[var(--ds-color-intent-primary-subtle)]'
                        : 'text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-muted)]'
                    }`}
                    aria-current={isActive(item.path) ? 'page' : undefined}
                  >
                    <Icon name={item.icon} size={20} />
                    <span className="text-[var(--ds-font-size-base)] font-[var(--ds-font-weight-medium)]">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Card>
      </aside>

      {/* Main Content */}
      <main 
        id="main-content" 
        className="max-w-7xl mx-auto px-[var(--ds-space-4)] sm:px-[var(--ds-space-6)] lg:px-[var(--ds-space-8)] py-[var(--ds-space-8)]"
        role="main"
      >
        <Outlet />
      </main>

      {/* AI Assistant Dock */}
      <AssistantDock />
    </div>
  )
}