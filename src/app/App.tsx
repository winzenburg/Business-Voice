import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Landing } from '../core/Landing'
import { AppRoutes } from './routes'
import { AdminRoutes } from '../admin/routes'

import '../tokens.css'

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Landing />} />
        
        {/* User App Routes */}
        <Route path="/app/*" element={<AppRoutes />} />
        
        {/* Admin Console Routes */}
        <Route path="/admin/*" element={<AdminRoutes />} />
        
        {/* Legacy routes redirect to appropriate new paths */}
        <Route path="/communications" element={<Navigate to="/app/messages" replace />} />
        <Route path="/services" element={<Navigate to="/admin/services" replace />} />
        <Route path="/analytics" element={<Navigate to="/admin/analytics" replace />} />
        <Route path="/click-to-call" element={<Navigate to="/app/calls" replace />} />
      </Routes>
    </Router>
  )
}

export default App