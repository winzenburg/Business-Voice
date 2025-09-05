import { Outlet, Link, useLocation } from 'react-router-dom'
import { Icon } from '../../ds/components/common/Icon'

export const Layout = () => {
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true
    return path !== '/' && location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-[var(--ds-color-bg-canvas)]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[var(--ds-color-intent-primary)] text-white px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)]">
        Skip to main content
      </a>
      
      <header className="bg-[var(--ds-color-bg-surface)] shadow-[var(--ds-shadow-md)]">
        <div className="max-w-7xl mx-auto px-[var(--ds-space-4)] sm:px-[var(--ds-space-6)] lg:px-[var(--ds-space-8)]">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-[var(--ds-space-8)]">
              <div className="flex-shrink-0">
                <Link
                  to="/"
                  className="text-[var(--ds-font-size-xl)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)] hover:text-[var(--ds-color-intent-primary)] transition-colors"
                >
                  Business Voice
                </Link>
              </div>
              <nav className="hidden md:block">
                <ul className="flex space-x-[var(--ds-space-6)]" role="menubar">
                  <li role="none">
                    <Link 
                      to="/"
                      className={`px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] ${
                        isActive('/')
                          ? 'text-[var(--ds-color-intent-primary)] bg-[var(--ds-color-bg-canvas)]'
                          : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-intent-primary)]'
                      }`}
                      role="menuitem"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li role="none">
                    <Link 
                      to="/communications"
                      className={`px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] ${
                        isActive('/communications')
                          ? 'text-[var(--ds-color-intent-primary)] bg-[var(--ds-color-bg-canvas)]'
                          : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-intent-primary)]'
                      }`}
                      role="menuitem"
                    >
                      Communications
                    </Link>
                  </li>
                  <li role="none">
                    <Link 
                      to="/services"
                      className={`px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] ${
                        isActive('/services')
                          ? 'text-[var(--ds-color-intent-primary)] bg-[var(--ds-color-bg-canvas)]'
                          : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-intent-primary)]'
                      }`}
                      role="menuitem"
                    >
                      Services
                    </Link>
                  </li>
                  <li role="none">
                    <Link 
                      to="/analytics"
                      className={`px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] ${
                        isActive('/analytics')
                          ? 'text-[var(--ds-color-intent-primary)] bg-[var(--ds-color-bg-canvas)]'
                          : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-intent-primary)]'
                      }`}
                      role="menuitem"
                    >
                      Analytics
                    </Link>
                  </li>
                  <li role="none">
                    <Link 
                      to="/settings"
                      className={`px-[var(--ds-space-3)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] ${
                        isActive('/settings')
                          ? 'text-[var(--ds-color-intent-primary)] bg-[var(--ds-color-bg-canvas)]'
                          : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-intent-primary)]'
                      }`}
                      role="menuitem"
                    >
                      Settings
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="flex items-center space-x-[var(--ds-space-4)]">
              <div className="flex items-center space-x-[var(--ds-space-2)] px-[var(--ds-space-3)] py-[var(--ds-space-1)] bg-green-50 border border-green-200 rounded-full">
                <Icon name="shield" size={16} className="text-green-600" />
                <span className="text-[var(--ds-font-size-xs)] font-[var(--ds-font-weight-medium)] text-green-700">
                  SOC 2 Compliant
                </span>
              </div>
              <button 
                className="text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] p-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                aria-label="Notifications"
              >
                <Icon name="bell" size={20} />
              </button>
              <button 
                className="text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] p-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                aria-label="User menu"
                title="Secure Enterprise Account"
              >
                <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                  <Icon name="user" size={16} className="text-white" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-[var(--ds-space-4)] sm:px-[var(--ds-space-6)] lg:px-[var(--ds-space-8)] py-[var(--ds-space-8)]">
        <Outlet />
      </main>
    </div>
  )
}