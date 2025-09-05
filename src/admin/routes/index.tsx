import { Routes, Route, Navigate } from 'react-router-dom'
import { AdminConsoleShell } from '../components/AdminConsoleShell'
import { PlaceholderPage } from '../components/PlaceholderPage'

// Admin Pages
import { AdminDashboard } from '../pages/AdminDashboard'
import { Dashboard } from '../pages/Dashboard'
import { Services } from '../pages/Services'
import { Analytics } from '../pages/Analytics'
import { UserManagement } from '../pages/UserManagement'
import { NumberManagement } from '../pages/NumberManagement'
import { DeviceManagement } from '../pages/DeviceManagement'
import { CallForwardingManagement } from '../pages/CallForwardingManagement'
import { UnifiedCommunicationsManagement } from '../pages/UnifiedCommunicationsManagement'
import { CallControlManagement } from '../pages/CallControlManagement'
import { BeAnywhereManagement } from '../pages/BeAnywhereManagement'
import { ConferencingManagement } from '../pages/ConferencingManagement'
import { ClickToCallManagement } from '../pages/ClickToCallManagement'
import { WebexIntegrationManagement } from '../pages/WebexIntegrationManagement'

export const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminConsoleShell />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        
        {/* Overview */}
        <Route path="dashboard" element={<AdminDashboard />} />

        {/* Users & Access */}
        <Route path="users" element={<UserManagement />} />
        <Route path="groups" element={
          <PlaceholderPage
            title="Groups & Departments"
            description="Organize users into departments, teams, and functional groups for easier management and policy application."
            icon="users"
            features={[
              "Create and manage organizational groups",
              "Assign users to multiple groups",
              "Group-based policy assignment",
              "Department directory integration",
              "Bulk operations on groups",
              "Group-level reporting and analytics"
            ]}
          />
        } />
        <Route path="roles" element={
          <PlaceholderPage
            title="Roles & Permissions"
            description="Define user roles and manage granular permissions across the Business Voice Exchange platform."
            icon="shield"
            features={[
              "Predefined roles (Admin, Manager, Agent, Viewer)",
              "Custom role creation",
              "Granular permission management",
              "Role-based feature access control",
              "Permission inheritance and overrides",
              "Audit trail for permission changes"
            ]}
          />
        } />
        <Route path="directory" element={
          <PlaceholderPage
            title="Company Directory"
            description="Centralized company directory with contact information, organizational structure, and presence status."
            icon="book"
            features={[
              "Unified company directory",
              "Employee contact information",
              "Organizational hierarchy view",
              "Presence and availability status",
              "Directory search and filters",
              "Integration with external directories"
            ]}
          />
        } />

        {/* Telephony */}
        <Route path="numbers" element={<NumberManagement />} />
        <Route path="devices" element={<DeviceManagement />} />
        <Route path="forwarding" element={<CallForwardingManagement />} />
        <Route path="call-control" element={<CallControlManagement />} />
        <Route path="hunt-groups" element={
          <PlaceholderPage
            title="Hunt Groups"
            description="Configure hunt groups to distribute incoming calls across multiple team members automatically."
            icon="users"
            features={[
              "Sequential and simultaneous ring patterns",
              "Hunt group membership management",
              "Overflow and no-answer routing",
              "Hunt group statistics and reporting",
              "Time-based hunt group rules",
              "Integration with call queues"
            ]}
          />
        } />
        <Route path="sequential-ring" element={
          <PlaceholderPage
            title="Sequential Ring"
            description="Set up sequential ring patterns to reach users across multiple devices and numbers in order."
            icon="phone-incoming"
            features={[
              "Multi-device sequential ringing",
              "Customizable ring delays",
              "Find-me/follow-me functionality",
              "Time-based routing rules",
              "Mobile and remote worker support",
              "Voicemail integration"
            ]}
          />
        } />
        <Route path="ivr" element={
          <PlaceholderPage
            title="Auto Attendant & IVR"
            description="Create interactive voice response systems and auto attendants to route calls efficiently."
            icon="git-branch"
            features={[
              "Visual IVR builder",
              "Multi-level menu systems",
              "Business hours routing",
              "Custom voice prompts",
              "Dial-by-name directory",
              "Integration with call queues"
            ]}
          />
        } />
        <Route path="queues" element={
          <PlaceholderPage
            title="Call Queues"
            description="Manage call queues for customer service, support, and sales teams with advanced routing logic."
            icon="list"
            features={[
              "Queue creation and configuration",
              "Agent assignment and skills-based routing",
              "Queue statistics and real-time monitoring",
              "Hold music and announcements",
              "Overflow and escalation rules",
              "SLA monitoring and reporting"
            ]}
          />
        } />
        <Route path="key-system" element={
          <PlaceholderPage
            title="Key System"
            description="Configure key system features for one-touch hold, transfer, and line management."
            icon="grid"
            features={[
              "One-touch call hold and retrieve",
              "Shared line appearances",
              "Busy lamp field (BLF) configuration",
              "Speed dial and one-touch transfer",
              "Intercom and paging features",
              "Key system device provisioning"
            ]}
          />
        } />

        {/* Features */}
        <Route path="unified-communications" element={<UnifiedCommunicationsManagement />} />
        <Route path="conferencing" element={<ConferencingManagement />} />
        <Route path="be-anywhere" element={<BeAnywhereManagement />} />
        <Route path="click-to-call" element={<ClickToCallManagement />} />
        <Route path="voicemail" element={
          <PlaceholderPage
            title="Voicemail Settings"
            description="Configure system-wide voicemail settings, transcription options, and retention policies."
            icon="voicemail"
            features={[
              "Global voicemail policies",
              "Transcription service configuration",
              "Email delivery settings",
              "Retention and archival policies",
              "Greeting management",
              "Notification preferences"
            ]}
          />
        } />
        <Route path="recording" element={
          <PlaceholderPage
            title="Call Recording"
            description="Manage call recording policies, storage, and compliance requirements across the organization."
            icon="mic"
            features={[
              "Selective and automatic recording",
              "Compliance and legal hold",
              "Storage and retention policies",
              "Recording playback and search",
              "User consent management",
              "Integration with quality management"
            ]}
          />
        } />

        {/* Integrations */}
        <Route path="webex-integration" element={<WebexIntegrationManagement />} />
        <Route path="crm" element={
          <PlaceholderPage
            title="CRM Integrations"
            description="Connect Business Voice Exchange with popular CRM systems for seamless customer interaction tracking."
            icon="database"
            features={[
              "Salesforce integration",
              "Microsoft Dynamics connectivity",
              "HubSpot synchronization",
              "Custom CRM API connectors",
              "Call logging and activity tracking",
              "Contact synchronization"
            ]}
          />
        } />
        <Route path="api" element={
          <PlaceholderPage
            title="API Management"
            description="Manage API access, webhooks, and third-party integrations for the Business Voice Exchange platform."
            icon="code"
            features={[
              "REST API documentation",
              "API key management",
              "Rate limiting and quotas",
              "Developer portal access",
              "API usage analytics",
              "SDK and sample code"
            ]}
          />
        } />
        <Route path="webhooks" element={
          <PlaceholderPage
            title="Webhooks"
            description="Configure webhooks to receive real-time notifications about call events and system changes."
            icon="zap"
            features={[
              "Event-driven webhook configuration",
              "Real-time call event notifications",
              "User status change alerts",
              "System health notifications",
              "Custom payload formatting",
              "Webhook delivery monitoring"
            ]}
          />
        } />

        {/* Analytics & Reports */}
        <Route path="analytics" element={<Analytics />} />
        <Route path="reports" element={
          <PlaceholderPage
            title="Reports"
            description="Generate comprehensive reports on call activity, user performance, and system utilization."
            icon="file-text"
            features={[
              "Scheduled report generation",
              "Custom report builder",
              "Call detail records (CDR)",
              "User activity reports",
              "System utilization metrics",
              "Export to PDF, Excel, and CSV"
            ]}
          />
        } />
        <Route path="quality" element={
          <PlaceholderPage
            title="Quality Management"
            description="Monitor call quality, agent performance, and customer satisfaction metrics."
            icon="award"
            features={[
              "Call quality scoring",
              "Agent performance dashboards",
              "Customer satisfaction tracking",
              "Quality assurance workflows",
              "Coaching and feedback tools",
              "Compliance monitoring"
            ]}
          />
        } />
        <Route path="audit" element={
          <PlaceholderPage
            title="Audit Logs"
            description="Track all administrative actions and system changes for compliance and security purposes."
            icon="shield"
            features={[
              "Comprehensive audit trail",
              "User action logging",
              "System change tracking",
              "Security event monitoring",
              "Compliance reporting",
              "Log retention and archival"
            ]}
          />
        } />

        {/* AI Intelligence */}
        <Route path="ai-dashboard" element={
          <PlaceholderPage
            title="AI Dashboard"
            description="Central hub for all AI-powered insights, predictions, and recommendations across your communication platform."
            icon="activity"
            badge="Beta"
            comingSoon={true}
            features={[
              "Real-time AI insights overview",
              "Predictive analytics summaries",
              "Recommendation engine results",
              "AI model performance metrics",
              "Automated alert management",
              "Custom AI dashboard widgets"
            ]}
          />
        } />
        <Route path="forecasting" element={
          <PlaceholderPage
            title="Call Volume Forecasting"
            description="AI-powered predictions of call volumes, staffing requirements, and resource planning recommendations."
            icon="trending-up"
            badge="AI"
            comingSoon={true}
            features={[
              "Predictive call volume modeling",
              "Staffing level recommendations",
              "Seasonal trend analysis",
              "Resource planning optimization",
              "Historical pattern recognition",
              "Multi-location forecasting"
            ]}
          />
        } />
        <Route path="routing-optimization" element={
          <PlaceholderPage
            title="Routing Optimization"
            description="AI-suggested improvements to call routing rules, hunt groups, and forwarding configurations."
            icon="git-branch"
            badge="AI"
            comingSoon={true}
            features={[
              "Intelligent routing recommendations",
              "Hunt group optimization",
              "Call path analysis",
              "Performance impact predictions",
              "A/B testing for routing changes",
              "Automated routing adjustments"
            ]}
          />
        } />
        <Route path="sentiment-analysis" element={
          <PlaceholderPage
            title="Sentiment Analysis"
            description="AI-powered analysis of call sentiment, customer satisfaction, and communication effectiveness."
            icon="smile"
            badge="AI"
            comingSoon={true}
            features={[
              "Real-time sentiment detection",
              "Customer emotion tracking",
              "Agent performance insights",
              "Conversation quality metrics",
              "Escalation prediction",
              "Customer satisfaction correlation"
            ]}
          />
        } />
        <Route path="agent-coaching" element={
          <PlaceholderPage
            title="Agent Coaching"
            description="AI-driven coaching recommendations and performance insights for contact center agents."
            icon="award"
            badge="AI"
            comingSoon={true}
            features={[
              "Personalized coaching recommendations",
              "Performance improvement suggestions",
              "Best practice identification",
              "Skill gap analysis",
              "Training content recommendations",
              "Progress tracking dashboards"
            ]}
          />
        } />
        <Route path="churn-prediction" element={
          <PlaceholderPage
            title="Churn Prediction"
            description="AI models to identify at-risk customers and accounts with proactive retention recommendations."
            icon="alert-triangle"
            badge="AI"
            comingSoon={true}
            features={[
              "Customer churn risk scoring",
              "Early warning indicators",
              "Retention strategy recommendations",
              "Account health monitoring",
              "Proactive intervention alerts",
              "Success outcome tracking"
            ]}
          />
        } />
        <Route path="efficiency-alerts" element={
          <PlaceholderPage
            title="Efficiency Alerts"
            description="AI-generated alerts about system inefficiencies, optimization opportunities, and performance improvements."
            icon="zap"
            badge="AI"
            comingSoon={true}
            features={[
              "Automated efficiency detection",
              "Performance optimization alerts",
              "Resource utilization insights",
              "Cost reduction opportunities",
              "System bottleneck identification",
              "Improvement impact measurement"
            ]}
          />
        } />
        <Route path="transcription" element={
          <PlaceholderPage
            title="Voicemail Transcription"
            description="AI-powered voicemail transcription service with accuracy monitoring and custom vocabulary management."
            icon="file-text"
            badge="AI"
            features={[
              "High-accuracy speech-to-text",
              "Custom vocabulary training",
              "Multi-language support",
              "Transcription quality monitoring",
              "Batch processing capabilities",
              "Integration with voicemail systems"
            ]}
          />
        } />

        {/* Billing & Usage */}
        <Route path="billing" element={
          <PlaceholderPage
            title="Billing Overview"
            description="Monitor usage, manage subscriptions, and track costs across all Business Voice Exchange services."
            icon="dollar-sign"
            features={[
              "Real-time usage monitoring",
              "Cost allocation by department",
              "Invoice management and history",
              "Budget alerts and controls",
              "Usage forecasting",
              "Billing analytics and reports"
            ]}
          />
        } />
        <Route path="usage" element={
          <PlaceholderPage
            title="Usage Reports"
            description="Detailed usage analytics and consumption reports for minutes, licenses, and services."
            icon="pie-chart"
            features={[
              "Detailed usage breakdowns",
              "Trending and historical analysis",
              "Per-user consumption reports",
              "Service utilization metrics",
              "Cost center allocation",
              "Export and scheduled delivery"
            ]}
          />
        } />
        <Route path="licenses" element={
          <PlaceholderPage
            title="License Management"
            description="Manage user licenses, feature entitlements, and subscription renewals across the platform."
            icon="key"
            features={[
              "License allocation and assignment",
              "Feature entitlement management",
              "Subscription renewal tracking",
              "License utilization reports",
              "Automatic provisioning rules",
              "Cost optimization recommendations"
            ]}
          />
        } />
        <Route path="invoices" element={
          <PlaceholderPage
            title="Invoices"
            description="Access and manage invoices, payment history, and billing documentation."
            icon="file-text"
            features={[
              "Invoice history and archives",
              "Payment status tracking",
              "Billing dispute management",
              "Automated invoice processing",
              "Tax and regulatory compliance",
              "Integration with accounting systems"
            ]}
          />
        } />

        {/* System Settings */}
        <Route path="services" element={<Services />} />
        <Route path="security" element={
          <PlaceholderPage
            title="Security Settings"
            description="Configure security policies, access controls, and compliance settings for the entire platform."
            icon="lock"
            features={[
              "Single Sign-On (SSO) configuration",
              "Multi-factor authentication",
              "Password and access policies",
              "IP allowlisting and restrictions",
              "Security audit and monitoring",
              "Compliance framework settings"
            ]}
          />
        } />
        <Route path="notifications" element={
          <PlaceholderPage
            title="System Notifications"
            description="Configure system-wide notifications, alerts, and communication preferences."
            icon="bell"
            features={[
              "Global notification settings",
              "Alert threshold configuration",
              "Escalation and routing rules",
              "Notification channel management",
              "Custom alert templates",
              "Notification audit and tracking"
            ]}
          />
        } />
        <Route path="settings" element={
          <PlaceholderPage
            title="General Settings"
            description="Global configuration settings, branding, and system-wide preferences."
            icon="settings"
            features={[
              "Company branding and themes",
              "Regional and timezone settings",
              "Default user preferences",
              "System maintenance windows",
              "Feature flag management",
              "Integration with external systems"
            ]}
          />
        } />

        {/* Help & Support */}
        <Route path="help" element={
          <PlaceholderPage
            title="Help & Documentation"
            description="Access comprehensive documentation, tutorials, and help resources for Business Voice Exchange."
            icon="help-circle"
            features={[
              "User guides and documentation",
              "Video tutorials and training",
              "API reference materials",
              "Best practices and use cases",
              "Troubleshooting guides",
              "Community forums and support"
            ]}
          />
        } />
        <Route path="support" element={
          <PlaceholderPage
            title="Contact Support"
            description="Get help from our technical support team with tickets, live chat, and phone support options."
            icon="message-circle"
            features={[
              "Support ticket management",
              "Live chat assistance",
              "Phone support scheduling",
              "Technical health checks",
              "Escalation management",
              "Support history and tracking"
            ]}
          />
        } />
      </Route>
    </Routes>
  )
}