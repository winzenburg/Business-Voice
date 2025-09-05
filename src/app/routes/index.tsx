import { Routes, Route, Navigate } from 'react-router-dom'
import { UserAppShell } from '../components/UserAppShell'

// User Pages
import { UserHome } from '../pages/UserHome'
import { TestHome } from '../pages/TestHome'
import { UserHomeSimple } from '../pages/UserHomeSimple'
import { Voicemail } from '../pages/Voicemail'
import { Calls } from '../pages/Calls'
import { Forwarding } from '../pages/Forwarding'
import { Integrations } from '../pages/Integrations'
import { Settings } from '../pages/Settings'
import { ClickToCall } from '../pages/ClickToCall'
import { Communications } from '../pages/Communications'
import { UnifiedCommunications } from '../pages/UnifiedCommunications'
import { CallControl } from '../pages/CallControl'
import { EnhancedVoicemail } from '../pages/EnhancedVoicemail'
import { CallForwarding } from '../pages/CallForwarding'
import { BeAnywhere } from '../pages/BeAnywhere'
import { Conferencing } from '../pages/Conferencing'
import { EnhancedClickToCall } from '../pages/EnhancedClickToCall'
import { WebexIntegration } from '../pages/WebexIntegration'

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UserAppShell />}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<UserHomeSimple />} />
        <Route path="home-test" element={<TestHome />} />
        <Route path="home-full" element={<UserHome />} />
        <Route path="voicemail" element={<EnhancedVoicemail />} />
        <Route path="voicemail-simple" element={<Voicemail />} />
        <Route path="calls" element={<Calls />} />
        <Route path="forwarding" element={<CallForwarding />} />
        <Route path="forwarding-simple" element={<Forwarding />} />
        <Route path="integrations" element={<Integrations />} />
        <Route path="settings" element={<Settings />} />
        <Route path="contacts" element={
          <div className="text-center py-[var(--ds-space-16)]">
            <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Contacts
            </h1>
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Your personal and company contacts
            </p>
          </div>
        } />
        <Route path="meetings" element={
          <div className="text-center py-[var(--ds-space-16)]">
            <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
              Meetings
            </h1>
            <p className="text-body-l text-[var(--ds-color-text-muted)]">
              Schedule and join meetings with screen sharing
            </p>
          </div>
        } />
        <Route path="messages" element={<Communications />} />
        <Route path="unified-communications" element={<UnifiedCommunications />} />
        <Route path="call-control" element={<CallControl />} />
        <Route path="be-anywhere" element={<BeAnywhere />} />
        <Route path="conferencing" element={<Conferencing />} />
        <Route path="enhanced-click-to-call" element={<EnhancedClickToCall />} />
        <Route path="webex-integration" element={<WebexIntegration />} />
        
        {/* Legacy routes for backward compatibility */}
        <Route path="click-to-call" element={<ClickToCall />} />
      </Route>
    </Routes>
  )
}