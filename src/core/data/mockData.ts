import type {
  CallMetric,
  ServiceStatus,
  RecentCall,
  AIRecommendation,
  Message,
  VideoConference,
  AgentPerformance,
  CallRoutingRule,
  VoicemailConfig,
  KPI,
  Agent,
  Recommendation
} from '../../types'

export const mockCallMetrics: CallMetric[] = [
  { label: 'Active Calls', value: '24', trend: 8, icon: 'phone' },
  { label: 'Queue Wait Time', value: '2.1 min', trend: -12, icon: 'clock' },
  { label: 'Customer Satisfaction', value: '94%', trend: 5, icon: 'star' },
  { label: 'Resolution Rate', value: '87%', trend: 3, icon: 'check-circle' }
]

export const mockServiceStatuses: ServiceStatus[] = [
  { id: '1', name: 'Call Routing', status: 'active', lastUpdated: '2 minutes ago' },
  { id: '2', name: 'Voicemail Service', status: 'active', lastUpdated: '5 minutes ago' },
  { id: '3', name: 'Analytics Dashboard', status: 'active', lastUpdated: '1 hour ago' },
  { id: '4', name: 'API Integration', status: 'pending', lastUpdated: '3 hours ago' }
]

export const mockRecentCalls: RecentCall[] = [
  { id: '1', customer: 'Acme Corp', duration: '5:42', type: 'inbound', status: 'completed', timestamp: '10:30 AM' },
  { id: '2', customer: 'TechStart Inc', duration: '3:21', type: 'outbound', status: 'completed', timestamp: '10:15 AM' },
  { id: '3', customer: 'Global Solutions', duration: '0:00', type: 'inbound', status: 'missed', timestamp: '10:02 AM' },
  { id: '4', customer: 'Innovation Labs', duration: '2:15', type: 'inbound', status: 'ongoing', timestamp: '9:45 AM' }
]

export const mockAIRecommendations: AIRecommendation[] = [
  {
    id: '1',
    type: 'efficiency',
    title: 'Optimize Call Routing',
    description: 'AI detected 23% faster resolution when routing technical calls to Agent Sarah K.',
    impact: 'high',
    confidence: 94,
    action: 'Auto-route technical calls to top performers'
  },
  {
    id: '2',
    type: 'cost-saving',
    title: 'Reduce Peak Hour Costs',
    description: 'Implement callback system during 2-4 PM peak to reduce queue costs by $2,400/month.',
    impact: 'medium',
    confidence: 87,
    action: 'Enable smart callback system'
  },
  {
    id: '3',
    type: 'performance',
    title: 'Proactive Outreach',
    description: 'Customers with billing issues have 40% higher satisfaction with proactive calls.',
    impact: 'high',
    confidence: 91,
    action: 'Schedule proactive outreach campaigns'
  }
]

export const mockMessages: Message[] = [
  { id: '1', from: 'Sarah Johnson', message: 'Can you help with the network issue?', timestamp: '2 min ago', unread: true, avatar: 'SJ' },
  { id: '2', from: 'IT Support', message: 'Server maintenance scheduled for tonight', timestamp: '15 min ago', unread: false, avatar: 'IT' },
  { id: '3', from: 'Michael Chen', message: 'Meeting rescheduled to 3 PM', timestamp: '1 hour ago', unread: false, avatar: 'MC' },
  { id: '4', from: 'Customer Service', message: 'High priority ticket #12345', timestamp: '2 hours ago', unread: true, avatar: 'CS' }
]

export const mockVideoConferences: VideoConference[] = [
  { id: '1', title: 'Weekly Team Standup', participants: 8, status: 'live', duration: '25:30', host: 'Alice Walker' },
  { id: '2', title: 'Client Presentation - Q3 Review', participants: 12, status: 'scheduled', duration: '60:00', host: 'John Smith' },
  { id: '3', title: 'Technical Discussion', participants: 4, status: 'ended', duration: '45:15', host: 'Emma Davis' }
]

export const mockAgentPerformance: AgentPerformance[] = [
  { id: '1', name: 'Sarah Johnson', handleTime: '4:32', satisfaction: 94, callsHandled: 47, churnRisk: 'low', coachingNeeded: false },
  { id: '2', name: 'Mike Chen', handleTime: '6:18', satisfaction: 89, callsHandled: 52, churnRisk: 'medium', coachingNeeded: true },
  { id: '3', name: 'Emily Rodriguez', handleTime: '3:45', satisfaction: 96, callsHandled: 38, churnRisk: 'low', coachingNeeded: false },
  { id: '4', name: 'David Kim', handleTime: '7:22', satisfaction: 82, callsHandled: 41, churnRisk: 'high', coachingNeeded: true }
]

export const mockCallRoutingRules: CallRoutingRule[] = [
  {
    id: '1',
    name: 'VIP Customer Priority',
    condition: 'Customer tier = VIP',
    action: 'Route to Senior Agent Queue',
    priority: 1,
    enabled: true,
    aiOptimized: true
  },
  {
    id: '2',
    name: 'Technical Support Hours',
    condition: 'Department = Technical AND Time = Business Hours',
    action: 'Route to Tech Support Team',
    priority: 2,
    enabled: true,
    aiOptimized: false
  }
]

export const mockVoicemailConfigs: VoicemailConfig[] = [
  {
    id: '1',
    name: 'General Business Line',
    greeting: 'Thank you for calling Business Voice. Please leave a detailed message...',
    transcription: true,
    emailNotification: true,
    aiSummary: true,
    enabled: true
  },
  {
    id: '2',
    name: 'Technical Support',
    greeting: 'You have reached Technical Support. For urgent issues, press 0...',
    transcription: true,
    emailNotification: true,
    aiSummary: false,
    enabled: true
  }
]

export const mockKPIs: KPI[] = [
  {
    id: '1',
    name: 'Average Handle Time',
    value: '4:32',
    trend: -8,
    target: 300,
    category: 'efficiency',
    period: 'daily'
  },
  {
    id: '2',
    name: 'First Call Resolution',
    value: 87,
    unit: '%',
    trend: 12,
    target: 90,
    category: 'quality',
    period: 'weekly'
  },
  {
    id: '3',
    name: 'Customer Satisfaction Score',
    value: 4.2,
    unit: '/5',
    trend: 6,
    target: 4.5,
    category: 'satisfaction',
    period: 'monthly'
  },
  {
    id: '4',
    name: 'Agent Utilization Rate',
    value: 78,
    unit: '%',
    trend: 3,
    target: 80,
    category: 'efficiency',
    period: 'daily'
  },
  {
    id: '5',
    name: 'Call Abandonment Rate',
    value: 3.2,
    unit: '%',
    trend: -15,
    target: 3.0,
    category: 'performance',
    period: 'weekly'
  },
  {
    id: '6',
    name: 'Revenue per Call',
    value: 127,
    unit: '$',
    trend: 9,
    target: 150,
    category: 'performance',
    period: 'monthly'
  }
]

export const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'senior',
    status: 'online',
    handleTime: '4:32',
    satisfaction: 94,
    callsHandled: 47,
    churnRisk: 'low',
    coachingNeeded: false,
    skills: ['Technical Support', 'Billing', 'Account Management'],
    sentiment: 'positive',
    lastActivity: '2 minutes ago'
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike.chen@company.com',
    role: 'junior',
    status: 'busy',
    handleTime: '6:18',
    satisfaction: 89,
    callsHandled: 52,
    churnRisk: 'medium',
    coachingNeeded: true,
    skills: ['General Support', 'Order Processing'],
    sentiment: 'neutral',
    lastActivity: '5 minutes ago'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    role: 'lead',
    status: 'online',
    handleTime: '3:45',
    satisfaction: 96,
    callsHandled: 38,
    churnRisk: 'low',
    coachingNeeded: false,
    skills: ['Team Leadership', 'Complex Issues', 'Escalations'],
    sentiment: 'positive',
    lastActivity: '1 minute ago'
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@company.com',
    role: 'specialist',
    status: 'away',
    handleTime: '7:22',
    satisfaction: 82,
    callsHandled: 41,
    churnRisk: 'high',
    coachingNeeded: true,
    skills: ['Network Issues', 'VoIP Troubleshooting'],
    sentiment: 'negative',
    lastActivity: '15 minutes ago'
  },
  {
    id: '5',
    name: 'Jessica Wu',
    email: 'jessica.wu@company.com',
    role: 'senior',
    status: 'online',
    handleTime: '4:05',
    satisfaction: 91,
    callsHandled: 43,
    churnRisk: 'low',
    coachingNeeded: false,
    skills: ['Sales Support', 'Upselling', 'Retention'],
    sentiment: 'positive',
    lastActivity: '3 minutes ago'
  },
  {
    id: '6',
    name: 'Alex Thompson',
    email: 'alex.thompson@company.com',
    role: 'junior',
    status: 'offline',
    handleTime: '5:45',
    satisfaction: 85,
    callsHandled: 29,
    churnRisk: 'medium',
    coachingNeeded: true,
    skills: ['Basic Support', 'Documentation'],
    sentiment: 'neutral',
    lastActivity: '2 hours ago'
  }
]

export const mockRecommendations: Recommendation[] = [
  {
    id: '1',
    type: 'optimization',
    priority: 'high',
    title: 'Route Complex Technical Calls to Sarah Johnson',
    description: 'AI analysis shows 23% faster resolution when technical calls are routed to Sarah Johnson instead of general queue.',
    suggestedAction: 'Create auto-routing rule: Technical keywords → Sarah Johnson (when available)',
    impact: {
      metric: 'Average Handle Time',
      estimatedChange: '-23%',
      confidence: 94
    },
    category: 'routing',
    createdAt: '2024-01-15T10:30:00Z',
    status: 'pending'
  },
  {
    id: '2',
    type: 'alert',
    priority: 'high',
    title: 'David Kim Requires Immediate Coaching',
    description: 'Sentiment analysis indicates declining performance and negative customer interactions. Immediate intervention recommended.',
    suggestedAction: 'Schedule 1:1 coaching session with Emily Rodriguez within 24 hours',
    impact: {
      metric: 'Customer Satisfaction',
      estimatedChange: '+12%',
      confidence: 87
    },
    category: 'performance',
    createdAt: '2024-01-15T09:15:00Z',
    status: 'pending'
  },
  {
    id: '3',
    type: 'insight',
    priority: 'medium',
    title: 'Peak Hour Callback System Could Reduce Costs',
    description: 'Analysis of 2-4 PM peak shows 67% customer acceptance rate for callbacks, reducing queue pressure and costs.',
    suggestedAction: 'Implement smart callback system during peak hours (2-4 PM weekdays)',
    impact: {
      metric: 'Operating Costs',
      estimatedChange: '-$2,400/month',
      confidence: 91
    },
    category: 'cost',
    createdAt: '2024-01-15T08:45:00Z',
    status: 'pending'
  },
  {
    id: '4',
    type: 'action',
    priority: 'medium',
    title: 'Proactive Outreach for Billing Issues',
    description: 'Customers with recurring billing questions show 40% higher satisfaction when contacted proactively.',
    suggestedAction: 'Create automated outreach campaign for customers with 2+ billing contacts in 30 days',
    impact: {
      metric: 'Customer Satisfaction',
      estimatedChange: '+40%',
      confidence: 88
    },
    category: 'quality',
    createdAt: '2024-01-15T07:20:00Z',
    status: 'pending'
  },
  {
    id: '5',
    type: 'optimization',
    priority: 'low',
    title: 'Cross-train Agents for Skill Gaps',
    description: 'Network troubleshooting skills are concentrated in few agents, creating bottlenecks during outages.',
    suggestedAction: 'Enroll Mike Chen and Alex Thompson in VoIP troubleshooting certification',
    impact: {
      metric: 'Resolution Time',
      estimatedChange: '-15%',
      confidence: 73
    },
    category: 'performance',
    createdAt: '2024-01-14T16:30:00Z',
    status: 'applied'
  },
  {
    id: '6',
    type: 'insight',
    priority: 'low',
    title: 'Weekend Coverage Optimization',
    description: 'Saturday morning calls have 45% higher complexity but same staffing as regular weekdays.',
    suggestedAction: 'Adjust weekend schedule to include more senior agents on Saturday mornings',
    impact: {
      metric: 'First Call Resolution',
      estimatedChange: '+18%',
      confidence: 79
    },
    category: 'routing',
    createdAt: '2024-01-14T14:15:00Z',
    status: 'dismissed'
  }
]

export const mockVoicemails = [
  {
    id: '1',
    caller: 'John Smith',
    callerNumber: '+1 (555) 123-4567',
    company: 'Acme Corporation',
    timestamp: '2024-01-15T14:30:00Z',
    duration: '2:34',
    isNew: true,
    hasTranscription: true,
    hasEmailSent: true,
    priority: 'high',
    transcription: {
      text: 'Hi, this is John Smith from Acme Corporation. I\'m calling about our upcoming contract renewal. We\'d like to discuss expanding our service package to include the new AI-powered call routing. Please call me back at your earliest convenience. My direct number is 555-123-4567 extension 234. Thank you.',
      confidence: 96,
      keywords: ['contract renewal', 'AI-powered call routing', 'service package'],
      sentiment: 'positive',
      urgency: 'medium'
    },
    emailSent: {
      to: 'manager@company.com',
      sentAt: '2024-01-15T14:32:00Z',
      subject: 'New Voicemail from John Smith - Acme Corporation'
    }
  },
  {
    id: '2',
    caller: 'Sarah Johnson',
    callerNumber: '+1 (555) 987-6543',
    company: 'TechStart Inc',
    timestamp: '2024-01-15T11:15:00Z',
    duration: '1:42',
    isNew: false,
    hasTranscription: true,
    hasEmailSent: true,
    priority: 'medium',
    transcription: {
      text: 'Hello, Sarah Johnson calling from TechStart Inc. We\'re experiencing some issues with our phone system this morning. Calls are dropping after about 30 seconds. Can someone please call us back to help troubleshoot this issue? Our main number is 555-987-6543.',
      confidence: 94,
      keywords: ['phone system', 'calls dropping', 'troubleshoot'],
      sentiment: 'frustrated',
      urgency: 'high'
    },
    emailSent: {
      to: 'support@company.com',
      sentAt: '2024-01-15T11:17:00Z',
      subject: 'URGENT: Voicemail from Sarah Johnson - TechStart Inc'
    }
  },
  {
    id: '3',
    caller: 'Michael Chen',
    callerNumber: '+1 (555) 456-7890',
    company: null,
    timestamp: '2024-01-15T09:45:00Z',
    duration: '0:58',
    isNew: false,
    hasTranscription: true,
    hasEmailSent: false,
    priority: 'low',
    transcription: {
      text: 'Hi, this is Michael Chen. I\'m calling to thank you for the excellent customer service yesterday. The technical support team resolved our network issues quickly and professionally. Just wanted to leave this positive feedback. Have a great day.',
      confidence: 98,
      keywords: ['customer service', 'technical support', 'positive feedback'],
      sentiment: 'very positive',
      urgency: 'low'
    },
    emailSent: null
  },
  {
    id: '4',
    caller: 'Unknown Caller',
    callerNumber: '+1 (555) 000-1234',
    company: null,
    timestamp: '2024-01-14T16:20:00Z',
    duration: '3:12',
    isNew: false,
    hasTranscription: false,
    hasEmailSent: false,
    priority: 'low',
    transcription: {
      text: 'Transcription failed - audio quality too low',
      confidence: 0,
      keywords: [],
      sentiment: 'unknown',
      urgency: 'unknown'
    },
    emailSent: null
  },
  {
    id: '5',
    caller: 'Lisa Rodriguez',
    callerNumber: '+1 (555) 234-5678',
    company: 'Global Solutions Ltd',
    timestamp: '2024-01-14T13:10:00Z',
    duration: '4:23',
    isNew: false,
    hasTranscription: true,
    hasEmailSent: true,
    priority: 'high',
    transcription: {
      text: 'This is Lisa Rodriguez from Global Solutions Ltd. We need to schedule an emergency meeting regarding the service outage that occurred last Friday. This affected our entire customer service department for over 2 hours. We need to discuss compensation and prevention measures immediately. Please have someone from senior management call me back today. This is urgent.',
      confidence: 97,
      keywords: ['emergency meeting', 'service outage', 'compensation', 'senior management'],
      sentiment: 'frustrated',
      urgency: 'critical'
    },
    emailSent: {
      to: 'executives@company.com',
      sentAt: '2024-01-14T13:12:00Z',
      subject: 'CRITICAL: Voicemail from Lisa Rodriguez - Global Solutions Ltd'
    }
  }
]

export const mockActiveCalls = [
  {
    id: 'call-001',
    caller: 'John Smith',
    callerNumber: '+1 (555) 123-4567',
    company: 'Acme Corporation',
    assignedAgent: 'Sarah Johnson',
    agentExtension: '1234',
    startTime: '2024-01-15T15:23:00Z',
    duration: '05:42',
    status: 'active',
    canHold: true,
    canTransfer: true,
    onHold: false,
    callType: 'inbound',
    priority: 'high',
    customerTier: 'enterprise'
  },
  {
    id: 'call-002',
    caller: 'Maria Garcia',
    callerNumber: '+1 (555) 987-6543',
    company: 'Tech Solutions',
    assignedAgent: 'Mike Chen',
    agentExtension: '1235',
    startTime: '2024-01-15T15:18:00Z',
    duration: '08:15',
    status: 'on-hold',
    canHold: false,
    canTransfer: true,
    onHold: true,
    holdStartTime: '2024-01-15T15:24:00Z',
    callType: 'inbound',
    priority: 'medium',
    customerTier: 'business'
  },
  {
    id: 'call-003',
    caller: 'David Thompson',
    callerNumber: '+1 (555) 456-7890',
    company: null,
    assignedAgent: 'Emily Rodriguez',
    agentExtension: '1236',
    startTime: '2024-01-15T15:28:00Z',
    duration: '02:30',
    status: 'active',
    canHold: true,
    canTransfer: true,
    onHold: false,
    callType: 'inbound',
    priority: 'low',
    customerTier: 'standard'
  }
]

export const mockExtensions = [
  {
    extension: '1234',
    agent: 'Sarah Johnson',
    department: 'Technical Support',
    status: 'busy',
    location: 'Desk 1A',
    skills: ['VoIP', 'Network', 'Hardware'],
    canReceiveTransfers: false,
    currentCall: 'call-001'
  },
  {
    extension: '1235',
    agent: 'Mike Chen',
    department: 'Customer Service',
    status: 'busy',
    location: 'Desk 1B',
    skills: ['General Support', 'Billing'],
    canReceiveTransfers: false,
    currentCall: 'call-002'
  },
  {
    extension: '1236',
    agent: 'Emily Rodriguez',
    department: 'Team Lead',
    status: 'busy',
    location: 'Office 2A',
    skills: ['Escalations', 'Management', 'Complex Issues'],
    canReceiveTransfers: false,
    currentCall: 'call-003'
  },
  {
    extension: '1237',
    agent: 'David Kim',
    department: 'Technical Support',
    status: 'available',
    location: 'Desk 2A',
    skills: ['Network', 'VoIP', 'Troubleshooting'],
    canReceiveTransfers: true,
    currentCall: null
  },
  {
    extension: '1238',
    agent: 'Jessica Wu',
    department: 'Sales Support',
    status: 'available',
    location: 'Desk 2B',
    skills: ['Sales', 'Upselling', 'Retention'],
    canReceiveTransfers: true,
    currentCall: null
  },
  {
    extension: '1239',
    agent: 'Alex Thompson',
    department: 'Customer Service',
    status: 'away',
    location: 'Desk 3A',
    skills: ['Basic Support', 'Documentation'],
    canReceiveTransfers: false,
    currentCall: null
  },
  {
    extension: '1240',
    agent: 'Manager Queue',
    department: 'Management',
    status: 'available',
    location: 'Management Line',
    skills: ['Management', 'Escalations'],
    canReceiveTransfers: true,
    currentCall: null
  },
  {
    extension: '1299',
    agent: 'Voicemail',
    department: 'System',
    status: 'available',
    location: 'System',
    skills: ['Voicemail'],
    canReceiveTransfers: true,
    currentCall: null
  }
]

export const mockUnifiedCommunications = {
  integrations: [
    {
      id: 'teams-integration',
      name: 'Microsoft Teams',
      type: 'collaboration',
      status: 'connected',
      icon: 'teams',
      features: ['Voice Calling', 'Video Meetings', 'Chat', 'File Sharing', 'Screen Sharing'],
      activeUsers: 47,
      dailyUsage: {
        voiceCalls: 156,
        videoMeetings: 23,
        chatMessages: 1847,
        filesShared: 34
      },
      integration: {
        clickToDial: true,
        presenceSync: true,
        callHistorySync: true,
        contactSync: true
      }
    },
    {
      id: 'slack-integration',
      name: 'Slack',
      type: 'messaging',
      status: 'connected',
      icon: 'slack',
      features: ['Channel Integration', 'Direct Messages', 'Call Notifications', 'Status Updates'],
      activeUsers: 52,
      dailyUsage: {
        voiceCalls: 0,
        videoMeetings: 0,
        chatMessages: 2341,
        filesShared: 67
      },
      integration: {
        clickToDial: true,
        presenceSync: true,
        callHistorySync: false,
        contactSync: true
      }
    },
    {
      id: 'zoom-integration',
      name: 'Zoom',
      type: 'video',
      status: 'connected',
      icon: 'zoom',
      features: ['Video Conferencing', 'Webinars', 'Phone Integration', 'Recording'],
      activeUsers: 31,
      dailyUsage: {
        voiceCalls: 89,
        videoMeetings: 45,
        chatMessages: 0,
        filesShared: 12
      },
      integration: {
        clickToDial: true,
        presenceSync: false,
        callHistorySync: true,
        contactSync: false
      }
    },
    {
      id: 'webex-integration',
      name: 'Cisco Webex',
      type: 'unified',
      status: 'connected',
      icon: 'webex',
      features: ['All-in-One UC', 'Voice', 'Video', 'Messaging', 'Whiteboarding'],
      activeUsers: 28,
      dailyUsage: {
        voiceCalls: 78,
        videoMeetings: 19,
        chatMessages: 456,
        filesShared: 23
      },
      integration: {
        clickToDial: true,
        presenceSync: true,
        callHistorySync: true,
        contactSync: true
      }
    }
  ],
  activeCollaborations: [
    {
      id: 'collab-001',
      type: 'voice-to-video-escalation',
      title: 'Technical Support Escalation',
      participants: ['Sarah Johnson', 'John Smith (Customer)', 'David Kim (Specialist)'],
      status: 'active',
      startedAs: 'voice-call',
      escalatedTo: 'video-meeting',
      platform: 'Microsoft Teams',
      startTime: '2024-01-15T15:23:00Z',
      duration: '12:34',
      features: ['Screen Share Active', 'Recording On', 'Chat History'],
      customerContext: {
        company: 'Acme Corporation',
        tier: 'enterprise',
        previousContacts: 3,
        currentIssue: 'Network configuration help needed'
      }
    },
    {
      id: 'collab-002',
      type: 'multi-platform-session',
      title: 'Customer Success Review',
      participants: ['Emily Rodriguez', 'Maria Garcia (Customer)', 'Alex Thompson'],
      status: 'scheduled',
      platforms: ['Zoom (Video)', 'Slack (Chat)', 'Voice Bridge'],
      startTime: '2024-01-15T16:00:00Z',
      duration: null,
      features: ['Calendar Integration', 'Auto-Join', 'Presence Sync'],
      customerContext: {
        company: 'Tech Solutions',
        tier: 'business',
        previousContacts: 1,
        currentIssue: 'Quarterly business review'
      }
    },
    {
      id: 'collab-003',
      type: 'emergency-collaboration',
      title: 'Service Outage War Room',
      participants: ['Emily Rodriguez (Lead)', 'Sarah Johnson', 'Mike Chen', 'David Kim', 'External Vendor'],
      status: 'active',
      platforms: ['Voice Conference', 'Teams Chat', 'Screen Share'],
      startTime: '2024-01-15T14:45:00Z',
      duration: '45:12',
      features: ['Priority Routing', 'Auto-Record', 'Executive Escalation'],
      priority: 'critical',
      affectedCustomers: 23
    }
  ],
  integrationMetrics: {
    totalIntegrations: 4,
    activeIntegrations: 4,
    dailyCollaborations: 67,
    voiceToVideoEscalations: 12,
    averageResolutionTime: '8:34',
    customerSatisfactionIncrease: '+18%',
    efficiencyGain: '+34%'
  },
  presenceStatus: [
    { agent: 'Sarah Johnson', voice: 'busy', teams: 'in-meeting', slack: 'active', zoom: 'available' },
    { agent: 'Mike Chen', voice: 'available', teams: 'busy', slack: 'away', zoom: 'available' },
    { agent: 'Emily Rodriguez', voice: 'busy', teams: 'available', slack: 'active', zoom: 'in-meeting' },
    { agent: 'David Kim', voice: 'away', teams: 'offline', slack: 'offline', zoom: 'offline' },
    { agent: 'Jessica Wu', voice: 'available', teams: 'available', slack: 'active', zoom: 'available' },
    { agent: 'Alex Thompson', voice: 'offline', teams: 'offline', slack: 'offline', zoom: 'offline' }
  ]
}

export const mockBeAnywhereDevices = {
  userDevices: [
    {
      id: 'device-desk-phone',
      name: 'Desk Phone',
      type: 'desk_phone',
      model: 'Cisco IP Phone 8865',
      location: 'Office - Desk 12A',
      status: 'online',
      isPrimary: true,
      capabilities: ['voice_calls', 'call_park', 'transfer', 'conference'],
      currentCall: 'call-001',
      lastActivity: '2024-01-15T15:30:00Z',
      networkInfo: {
        ipAddress: '192.168.1.45',
        quality: 'excellent',
        signalStrength: 100
      }
    },
    {
      id: 'device-mobile-app',
      name: 'Mobile App',
      type: 'mobile_app',
      model: 'iPhone 15 Pro',
      location: 'Mobile',
      status: 'online',
      isPrimary: false,
      capabilities: ['voice_calls', 'video_calls', 'messaging', 'presence'],
      currentCall: null,
      lastActivity: '2024-01-15T15:28:00Z',
      networkInfo: {
        ipAddress: '10.0.1.234',
        quality: 'good',
        signalStrength: 85
      }
    },
    {
      id: 'device-desktop-app',
      name: 'Desktop App',
      type: 'desktop_app',
      model: 'Business Voice Desktop',
      location: 'Laptop - Remote',
      status: 'online',
      isPrimary: false,
      capabilities: ['voice_calls', 'video_calls', 'messaging', 'screen_share', 'recording'],
      currentCall: null,
      lastActivity: '2024-01-15T15:25:00Z',
      networkInfo: {
        ipAddress: '73.45.123.67',
        quality: 'good',
        signalStrength: 78
      }
    },
    {
      id: 'device-web-browser',
      name: 'Web Browser',
      type: 'web_browser',
      model: 'Chrome Browser',
      location: 'Home Office',
      status: 'online',
      isPrimary: false,
      capabilities: ['voice_calls', 'video_calls', 'messaging'],
      currentCall: null,
      lastActivity: '2024-01-15T15:20:00Z',
      networkInfo: {
        ipAddress: '192.168.0.102',
        quality: 'fair',
        signalStrength: 65
      }
    },
    {
      id: 'device-conference-room',
      name: 'Conference Room Phone',
      type: 'conference_phone',
      model: 'Polycom Trio 8800',
      location: 'Conference Room B',
      status: 'offline',
      isPrimary: false,
      capabilities: ['voice_calls', 'conference', 'recording'],
      currentCall: null,
      lastActivity: '2024-01-15T12:45:00Z',
      networkInfo: {
        ipAddress: '192.168.1.78',
        quality: 'offline',
        signalStrength: 0
      }
    }
  ],
  activeCallSessions: [
    {
      id: 'call-001',
      caller: 'John Smith',
      callerNumber: '+1 (555) 123-4567',
      startTime: '2024-01-15T15:23:00Z',
      duration: '07:42',
      currentDevice: 'device-desk-phone',
      availableDevices: ['device-mobile-app', 'device-desktop-app', 'device-web-browser'],
      callHistory: [
        {
          action: 'started',
          device: 'device-desk-phone',
          timestamp: '2024-01-15T15:23:00Z'
        },
        {
          action: 'moved_to',
          device: 'device-mobile-app',
          timestamp: '2024-01-15T15:25:30Z',
          duration: '02:30'
        },
        {
          action: 'moved_to',
          device: 'device-desk-phone',
          timestamp: '2024-01-15T15:28:00Z',
          duration: '07:42'
        }
      ],
      callQuality: 'excellent',
      canMove: true,
      canPark: true
    }
  ],
  devicePreferences: {
    primaryDevice: 'device-desk-phone',
    fallbackDevices: ['device-mobile-app', 'device-desktop-app'],
    autoAnswer: {
      enabled: true,
      delaySeconds: 2,
      devices: ['device-desk-phone', 'device-mobile-app']
    },
    simultaneousRing: {
      enabled: true,
      devices: ['device-desk-phone', 'device-mobile-app'],
      timeout: 20
    },
    callParking: {
      enabled: true,
      parkTimeout: 300,
      allowExternalPark: false
    },
    presenceSync: {
      enabled: true,
      syncAcrossDevices: true,
      showLocationInfo: true
    }
  },
  recentDeviceActivity: [
    {
      deviceId: 'device-mobile-app',
      action: 'call_answered',
      timestamp: '2024-01-15T15:25:30Z',
      details: 'Answered call from John Smith',
      location: 'Home Office'
    },
    {
      deviceId: 'device-desk-phone',
      action: 'call_moved',
      timestamp: '2024-01-15T15:28:00Z',
      details: 'Call moved from Mobile App',
      location: 'Office - Desk 12A'
    },
    {
      deviceId: 'device-desktop-app',
      action: 'presence_updated',
      timestamp: '2024-01-15T15:15:00Z',
      details: 'Status changed to Available',
      location: 'Laptop - Remote'
    },
    {
      deviceId: 'device-web-browser',
      action: 'logged_in',
      timestamp: '2024-01-15T14:45:00Z',
      details: 'User logged in from Chrome',
      location: 'Home Office'
    }
  ],
  networkStatus: {
    overall: 'good',
    devices: {
      'device-desk-phone': { latency: '12ms', jitter: '2ms', packetLoss: '0.1%' },
      'device-mobile-app': { latency: '45ms', jitter: '8ms', packetLoss: '0.3%' },
      'device-desktop-app': { latency: '78ms', jitter: '12ms', packetLoss: '0.8%' },
      'device-web-browser': { latency: '95ms', jitter: '15ms', packetLoss: '1.2%' }
    }
  }
}

export const mockConferencing = {
  activeConferences: [
    {
      id: 'conf-001',
      title: 'Weekly Team Standup',
      organizer: 'Emily Rodriguez',
      startTime: '2024-01-15T15:00:00Z',
      duration: '23:45',
      status: 'active',
      type: 'scheduled',
      participants: [
        {
          id: 'user-001',
          name: 'Emily Rodriguez',
          role: 'host',
          status: 'speaking',
          isMuted: false,
          isVideoOn: true,
          isScreenSharing: false,
          joinTime: '2024-01-15T15:00:00Z',
          device: 'desktop_app'
        },
        {
          id: 'user-002', 
          name: 'Sarah Johnson',
          role: 'participant',
          status: 'listening',
          isMuted: true,
          isVideoOn: true,
          isScreenSharing: false,
          joinTime: '2024-01-15T15:02:00Z',
          device: 'mobile_app'
        },
        {
          id: 'user-003',
          name: 'Mike Chen',
          role: 'participant',
          status: 'muted',
          isMuted: true,
          isVideoOn: false,
          isScreenSharing: false,
          joinTime: '2024-01-15T15:01:30Z',
          device: 'desk_phone'
        },
        {
          id: 'user-004',
          name: 'David Kim',
          role: 'presenter',
          status: 'presenting',
          isMuted: false,
          isVideoOn: true,
          isScreenSharing: true,
          joinTime: '2024-01-15T15:05:00Z',
          device: 'desktop_app',
          screenShareType: 'application',
          screenShareApp: 'PowerPoint Presentation'
        }
      ],
      features: {
        recording: {
          enabled: true,
          isRecording: true,
          startTime: '2024-01-15T15:00:00Z',
          recordingId: 'rec-001'
        },
        screenShare: {
          enabled: true,
          activeSharer: 'user-004',
          shareType: 'application',
          shareApp: 'PowerPoint Presentation'
        },
        chat: {
          enabled: true,
          messageCount: 7,
          lastMessage: {
            from: 'Sarah Johnson',
            text: 'Can you share the Q4 metrics slide?',
            timestamp: '2024-01-15T15:20:00Z'
          }
        },
        waitingRoom: {
          enabled: true,
          waitingCount: 1,
          waitingUsers: ['Alex Thompson']
        }
      },
      settings: {
        allowScreenShare: true,
        allowRecording: true,
        muteOnEntry: false,
        requireHostApproval: true,
        maxParticipants: 25
      },
      meetingRoom: 'Conference Room B',
      dialInNumber: '+1 (555) 123-4567',
      accessCode: '789456',
      webMeetingUrl: 'https://meet.company.com/weekly-standup'
    },
    {
      id: 'conf-002',
      title: 'Customer Support Training',
      organizer: 'Jessica Wu',
      startTime: '2024-01-15T14:30:00Z',
      duration: '54:12',
      status: 'active',
      type: 'training',
      participants: [
        {
          id: 'user-005',
          name: 'Jessica Wu',
          role: 'trainer',
          status: 'speaking',
          isMuted: false,
          isVideoOn: true,
          isScreenSharing: true,
          joinTime: '2024-01-15T14:30:00Z',
          device: 'desktop_app',
          screenShareType: 'desktop',
          screenShareApp: 'Full Desktop'
        },
        {
          id: 'user-006',
          name: 'Alex Thompson',
          role: 'trainee',
          status: 'listening',
          isMuted: true,
          isVideoOn: true,
          isScreenSharing: false,
          joinTime: '2024-01-15T14:32:00Z',
          device: 'web_browser'
        },
        {
          id: 'user-007',
          name: 'New Employee #1',
          role: 'trainee',
          status: 'listening',
          isMuted: true,
          isVideoOn: false,
          isScreenSharing: false,
          joinTime: '2024-01-15T14:35:00Z',
          device: 'mobile_app'
        }
      ],
      features: {
        recording: {
          enabled: true,
          isRecording: true,
          startTime: '2024-01-15T14:30:00Z',
          recordingId: 'rec-002'
        },
        screenShare: {
          enabled: true,
          activeSharer: 'user-005',
          shareType: 'desktop',
          shareApp: 'Full Desktop'
        },
        chat: {
          enabled: true,
          messageCount: 15,
          lastMessage: {
            from: 'Alex Thompson',
            text: 'Where can I find the customer escalation process?',
            timestamp: '2024-01-15T15:18:00Z'
          }
        },
        waitingRoom: {
          enabled: false,
          waitingCount: 0,
          waitingUsers: []
        }
      },
      settings: {
        allowScreenShare: true,
        allowRecording: true,
        muteOnEntry: true,
        requireHostApproval: false,
        maxParticipants: 50
      }
    }
  ],
  scheduledConferences: [
    {
      id: 'conf-003',
      title: 'Q1 Planning Session',
      organizer: 'Emily Rodriguez',
      scheduledTime: '2024-01-15T16:30:00Z',
      duration: 60,
      status: 'scheduled',
      type: 'planning',
      invitees: ['Sarah Johnson', 'Mike Chen', 'David Kim', 'Jessica Wu', 'Alex Thompson'],
      meetingRoom: 'Conference Room A',
      dialInNumber: '+1 (555) 123-4567',
      accessCode: '456789',
      webMeetingUrl: 'https://meet.company.com/q1-planning',
      agenda: [
        'Review Q4 results',
        'Set Q1 objectives',
        'Resource allocation',
        'Timeline discussion'
      ],
      features: {
        recording: { enabled: true },
        screenShare: { enabled: true },
        chat: { enabled: true },
        waitingRoom: { enabled: true }
      }
    },
    {
      id: 'conf-004',
      title: 'Client Presentation - Acme Corp',
      organizer: 'Sarah Johnson',
      scheduledTime: '2024-01-16T10:00:00Z',
      duration: 45,
      status: 'scheduled',
      type: 'client_meeting',
      invitees: ['Emily Rodriguez', 'David Kim'],
      externalAttendees: ['John Smith (Acme Corp)', 'Maria Garcia (Acme Corp)'],
      dialInNumber: '+1 (555) 123-4567',
      accessCode: '123789',
      webMeetingUrl: 'https://meet.company.com/acme-presentation',
      features: {
        recording: { enabled: true },
        screenShare: { enabled: true },
        chat: { enabled: false },
        waitingRoom: { enabled: true }
      }
    }
  ],
  conferenceRooms: [
    {
      id: 'room-001',
      name: 'Conference Room A',
      capacity: 12,
      status: 'available',
      location: 'Floor 2, East Wing',
      equipment: ['75" Display', 'Polycom Trio 8800', 'Wireless Presentation', 'Whiteboard'],
      features: ['4K Video', 'Surround Audio', 'Screen Mirroring', 'Recording'],
      currentBooking: null,
      nextBooking: {
        title: 'Q1 Planning Session',
        start: '2024-01-15T16:30:00Z',
        organizer: 'Emily Rodriguez'
      }
    },
    {
      id: 'room-002',
      name: 'Conference Room B',
      capacity: 8,
      status: 'occupied',
      location: 'Floor 2, West Wing',
      equipment: ['55" Display', 'Jabra Speak 750', 'Laptop Connection', 'Flipchart'],
      features: ['HD Video', 'Noise Cancellation', 'BYOD Support'],
      currentBooking: {
        title: 'Weekly Team Standup',
        start: '2024-01-15T15:00:00Z',
        organizer: 'Emily Rodriguez',
        participants: 4
      },
      nextBooking: null
    },
    {
      id: 'room-003',
      name: 'Executive Boardroom',
      capacity: 16,
      status: 'available',
      location: 'Floor 3, Center',
      equipment: ['85" Interactive Display', 'Cisco Room Kit Pro', 'Document Camera', 'Premium Audio'],
      features: ['4K Video', 'AI-powered Framing', 'Noise Intelligence', 'Recording'],
      currentBooking: null,
      nextBooking: {
        title: 'Board Meeting',
        start: '2024-01-16T09:00:00Z',
        organizer: 'CEO Office'
      }
    }
  ],
  screenShareSessions: [
    {
      id: 'share-001',
      conferenceId: 'conf-001',
      sharer: {
        id: 'user-004',
        name: 'David Kim'
      },
      shareType: 'application',
      applicationName: 'PowerPoint Presentation',
      startTime: '2024-01-15T15:10:00Z',
      duration: '13:35',
      status: 'active',
      quality: 'HD',
      viewers: [
        { id: 'user-001', name: 'Emily Rodriguez', device: 'desktop_app' },
        { id: 'user-002', name: 'Sarah Johnson', device: 'mobile_app' },
        { id: 'user-003', name: 'Mike Chen', device: 'desk_phone', audioOnly: true }
      ],
      controls: {
        allowAnnotations: true,
        allowRemoteControl: false,
        showCursor: true
      }
    },
    {
      id: 'share-002',
      conferenceId: 'conf-002',
      sharer: {
        id: 'user-005',
        name: 'Jessica Wu'
      },
      shareType: 'desktop',
      applicationName: 'Full Desktop',
      startTime: '2024-01-15T14:35:00Z',
      duration: '48:47',
      status: 'active',
      quality: 'HD',
      viewers: [
        { id: 'user-006', name: 'Alex Thompson', device: 'web_browser' },
        { id: 'user-007', name: 'New Employee #1', device: 'mobile_app' }
      ],
      controls: {
        allowAnnotations: false,
        allowRemoteControl: true,
        showCursor: true
      }
    }
  ],
  recordingSessions: [
    {
      id: 'rec-001',
      conferenceId: 'conf-001',
      title: 'Weekly Team Standup',
      startTime: '2024-01-15T15:00:00Z',
      duration: '23:45',
      status: 'recording',
      quality: 'HD',
      includesScreenShare: true,
      includesAudio: true,
      includesVideo: true,
      includesChat: true,
      fileSize: '245 MB',
      organizer: 'Emily Rodriguez'
    },
    {
      id: 'rec-002',
      conferenceId: 'conf-002',
      title: 'Customer Support Training',
      startTime: '2024-01-15T14:30:00Z',
      duration: '54:12',
      status: 'recording',
      quality: 'HD',
      includesScreenShare: true,
      includesAudio: true,
      includesVideo: true,
      includesChat: true,
      fileSize: '567 MB',
      organizer: 'Jessica Wu'
    }
  ],
  conferencingMetrics: {
    totalActiveConferences: 2,
    totalParticipants: 7,
    averageConferenceDuration: '38:58',
    screenSharingSessions: 2,
    recordingSessions: 2,
    roomUtilization: '67%',
    audioQualityScore: 94,
    videoQualityScore: 89,
    participantSatisfaction: 96
  }
}