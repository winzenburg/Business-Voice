// Telco Business Portal Types
// Following Design System principles for type definitions

export interface CallMetric {
  label: string
  value: string
  trend: number
  icon: string
}

export interface ServiceStatus {
  id: string
  name: string
  status: 'active' | 'inactive' | 'pending'
  lastUpdated: string
}

export interface RecentCall {
  id: string
  customer: string
  duration: string
  type: 'inbound' | 'outbound'
  status: 'completed' | 'missed' | 'ongoing'
  timestamp: string
}

export interface AIRecommendation {
  id: string
  type: 'efficiency' | 'cost-saving' | 'performance' | 'security'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  confidence: number
  action: string
}

export interface NetworkMetric {
  timestamp: string
  callVolume: number
  latency: number
  uptime: number
  bandwidth: number
}

export interface Message {
  id: string
  from: string
  message: string
  timestamp: string
  unread: boolean
  avatar: string
}

export interface VideoConference {
  id: string
  title: string
  participants: number
  status: 'live' | 'scheduled' | 'ended'
  duration: string
  host: string
}

export interface KPI {
  id: string
  name: string
  value: string | number
  unit?: string
  trend: number
  target?: number
  category: 'performance' | 'satisfaction' | 'efficiency' | 'quality'
  period: 'daily' | 'weekly' | 'monthly' | 'quarterly'
}

export interface Agent {
  id: string
  name: string
  email: string
  role: 'senior' | 'junior' | 'lead' | 'specialist'
  status: 'online' | 'busy' | 'away' | 'offline'
  handleTime: string
  satisfaction: number
  callsHandled: number
  churnRisk: 'low' | 'medium' | 'high'
  coachingNeeded: boolean
  skills: string[]
  sentiment: 'positive' | 'neutral' | 'negative'
  lastActivity: string
}

export interface Recommendation {
  id: string
  type: 'optimization' | 'alert' | 'insight' | 'action'
  priority: 'high' | 'medium' | 'low'
  title: string
  description: string
  suggestedAction: string
  impact: {
    metric: string
    estimatedChange: string
    confidence: number
  }
  category: 'routing' | 'performance' | 'cost' | 'quality'
  createdAt: string
  status: 'pending' | 'applied' | 'dismissed'
}

export interface AgentPerformance extends Agent {}

export interface CallRoutingRule {
  id: string
  name: string
  condition: string
  action: string
  priority: number
  enabled: boolean
  aiOptimized: boolean
}

export interface VoicemailConfig {
  id: string
  name: string
  greeting: string
  transcription: boolean
  emailNotification: boolean
  aiSummary: boolean
  enabled: boolean
}

export type ViewType = 'dashboard' | 'communications' | 'services' | 'analytics' | 'settings'