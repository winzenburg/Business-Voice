import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { IntercomAssistant } from '../../core/components/IntercomAssistant'
import { RoleSwitcher, useRole } from '../../core/components/RoleSwitcher'

export const UserAppShell = () => {
  const location = useLocation()
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState(false)
  const roleSwitcherRef = useRef<HTMLDivElement>(null)
  const { currentRole, setRole } = useRole()

  const isActive = (path: string) => {
    return location.pathname.startsWith(path)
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

  const navigationItems = [
    { path: '/app/home', label: 'Home' },
    { path: '/app/calls', label: 'Calls' },
    { path: '/app/voicemail', label: 'Voicemail' },
    { path: '/app/forwarding', label: 'Forwarding' },
    { path: '/app/contacts', label: 'Contacts' },
    { path: '/app/meetings', label: 'Meetings' },
    { path: '/app/integrations', label: 'Integrations' },
    { path: '/app/settings', label: 'Settings' }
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
            <div className="flex items-center space-x-[var(--ds-space-4)]">
              <Link
                to="/app"
                className="text-title-m text-[var(--ds-color-text-primary)] hover:text-[var(--ds-color-intent-primary)] transition-colors"
              >
                Business Voice
              </Link>
              <span className="text-body-s text-[var(--ds-color-text-muted)]">User Portal</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:block" role="navigation" aria-label="Main navigation">
              <ul className="flex space-x-[var(--ds-space-1)]" role="menubar">
                {navigationItems.map((item) => (
                  <li key={item.path} role="none">
                    <Link
                      to={item.path}
                      role="menuitem"
                      className={`px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-md)] text-body-m font-medium transition-colors ${
                        isActive(item.path)
                          ? 'bg-[var(--ds-color-bg-muted)] text-[var(--ds-color-intent-primary)]'
                          : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-muted)]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-[var(--ds-space-4)]">
              <button className="text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] text-body-m">
                Notifications
              </button>
              <div className="relative" ref={roleSwitcherRef}>
                <button 
                  onClick={() => setIsRoleSwitcherOpen(!isRoleSwitcherOpen)}
                  className="flex items-center space-x-[var(--ds-space-2)] text-[var(--ds-color-text-primary)] hover:bg-[var(--ds-color-bg-muted)] px-[var(--ds-space-2)] py-[var(--ds-space-1)] rounded-[var(--ds-radius-md)] transition-colors"
                >
                  <div className="w-8 h-8 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center text-white text-body-s font-medium">
                    {currentRole.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="text-body-m">John Doe</div>
                    <div className="text-body-xs text-[var(--ds-color-text-muted)]">{currentRole}</div>
                  </div>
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
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="max-w-7xl mx-auto px-[var(--ds-space-4)] sm:px-[var(--ds-space-6)] lg:px-[var(--ds-space-8)] py-[var(--ds-space-8)]">
        <Outlet />
      </main>

      {/* AI Assistant for end users */}
      <IntercomAssistant />
    </div>
  )
}