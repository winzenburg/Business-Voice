import React, { useState } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

interface Integration {
  id: string
  name: string
  description: string
  status: 'connected' | 'available' | 'unavailable'
  icon: string
  category: 'conferencing' | 'mobile' | 'desktop' | 'productivity'
}

export const Integrations: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'conferencing' | 'mobile' | 'desktop'>('all')

  const integrations: Integration[] = [
    {
      id: 'webex',
      name: 'Webex Meetings',
      description: 'Launch and join Webex meetings directly from your phone',
      status: 'connected',
      icon: 'video',
      category: 'conferencing'
    },
    {
      id: 'webex-teams',
      name: 'Webex Teams',
      description: 'Integrate with Webex Teams messaging and collaboration',
      status: 'available',
      icon: 'message-circle',
      category: 'conferencing'
    },
    {
      id: 'mobile-ios',
      name: 'Business Voice Mobile (iOS)',
      description: 'Download the iOS app for your iPhone and iPad',
      status: 'available',
      icon: 'phone',
      category: 'mobile'
    },
    {
      id: 'mobile-android',
      name: 'Business Voice Mobile (Android)',
      description: 'Download the Android app for your mobile devices',
      status: 'available',
      icon: 'phone',
      category: 'mobile'
    },
    {
      id: 'desktop-windows',
      name: 'Desktop App (Windows)',
      description: 'Download the Windows desktop application',
      status: 'connected',
      icon: 'cpu',
      category: 'desktop'
    },
    {
      id: 'desktop-mac',
      name: 'Desktop App (macOS)',
      description: 'Download the macOS desktop application',
      status: 'available',
      icon: 'cpu',
      category: 'desktop'
    },
    {
      id: 'outlook',
      name: 'Outlook Integration',
      description: 'Click-to-call from Outlook contacts and calendar',
      status: 'available',
      icon: 'mail',
      category: 'productivity'
    },
    {
      id: 'chrome',
      name: 'Chrome Extension',
      description: 'Click-to-call from web pages and CRM systems',
      status: 'connected',
      icon: 'globe',
      category: 'productivity'
    }
  ]

  const filteredIntegrations = activeTab === 'all' 
    ? integrations 
    : integrations.filter(integration => integration.category === activeTab)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'success'
      case 'available': return 'info'
      case 'unavailable': return 'warning'
      default: return 'info'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'connected': return 'Connected'
      case 'available': return 'Available'
      case 'unavailable': return 'Unavailable'
      default: return 'Unknown'
    }
  }

  const handleLaunchWebex = () => {
    // Example Webex meeting launch
    const meetingUrl = 'https://company.webex.com/meet/johndoe'
    window.open(meetingUrl, '_blank')
  }

  const handleDownload = (appId: string) => {
    const downloadUrls = {
      'mobile-ios': 'https://apps.apple.com/us/app/business-voice',
      'mobile-android': 'https://play.google.com/store/apps/details?id=com.company.businessvoice',
      'desktop-windows': 'https://downloads.company.com/businessvoice/windows/BusinessVoice.exe',
      'desktop-mac': 'https://downloads.company.com/businessvoice/mac/BusinessVoice.dmg'
    }
    
    const url = downloadUrls[appId as keyof typeof downloadUrls]
    if (url) {
      window.open(url, '_blank')
    }
  }

  return (
    <div className="space-y-[var(--ds-space-6)]">
      {/* Header */}
      <div>
        <h1 className="text-title-xl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
          Integrations
        </h1>
        <p className="text-body-l text-[var(--ds-color-text-muted)]">
          Connect with your favorite apps and access Business Voice everywhere
        </p>
      </div>

      {/* Quick Launch Panel */}
      <Card className="p-[var(--ds-space-6)] bg-gradient-to-r from-purple-50 to-indigo-50">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Quick Launch
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--ds-space-4)]">
          <button 
            onClick={handleLaunchWebex}
            className="p-[var(--ds-space-4)] bg-white rounded-[var(--ds-radius-md)] hover:shadow-md transition-shadow text-left"
          >
            <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-body-m">
                Wx
              </div>
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Start Webex Meeting
              </h4>
            </div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              Launch your personal meeting room
            </p>
          </button>

          <button className="p-[var(--ds-space-4)] bg-white rounded-[var(--ds-radius-md)] hover:shadow-md transition-shadow text-left">
            <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-body-m">
                BV
              </div>
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Mobile App
              </h4>
            </div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              Take your calls on the go
            </p>
          </button>

          <button className="p-[var(--ds-space-4)] bg-white rounded-[var(--ds-radius-md)] hover:shadow-md transition-shadow text-left">
            <div className="flex items-center space-x-[var(--ds-space-3)] mb-[var(--ds-space-2)]">
              <div className="w-10 h-10 bg-yellow-600 rounded-lg flex items-center justify-center text-white font-bold text-body-m">
                Chr
              </div>
              <h4 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                Browser Extension
              </h4>
            </div>
            <p className="text-body-s text-[var(--ds-color-text-muted)]">
              Click to call from any webpage
            </p>
          </button>
        </div>
      </Card>

      {/* Filter Tabs */}
      <div className="flex space-x-[var(--ds-space-1)] bg-[var(--ds-color-bg-muted)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-md)]">
        {(['all', 'conferencing', 'mobile', 'desktop'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[var(--ds-space-4)] py-[var(--ds-space-2)] rounded-[var(--ds-radius-sm)] text-body-m font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-[var(--ds-color-intent-primary)] shadow-sm'
                : 'text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)]'
            }`}
          >
            {tab === 'all' && 'All Integrations'}
            {tab === 'conferencing' && 'Conferencing'}
            {tab === 'mobile' && 'Mobile Apps'}
            {tab === 'desktop' && 'Desktop Apps'}
          </button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
        {filteredIntegrations.map((integration) => (
          <Card key={integration.id} className="p-[var(--ds-space-6)] hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-[var(--ds-space-4)]">
              <div className="flex items-center space-x-[var(--ds-space-3)]">
                <div className="w-12 h-12 bg-[var(--ds-color-bg-muted)] rounded-lg flex items-center justify-center">
                  <div className={`w-8 h-8 ${integration.logoColor} rounded flex items-center justify-center text-white text-body-s font-bold`}>
                    {integration.logoText}
                  </div>
                </div>
                <div>
                  <h3 className="text-body-l font-medium text-[var(--ds-color-text-primary)]">
                    {integration.name}
                  </h3>
                  <Badge 
                    variant={getStatusColor(integration.status) as any} 
                    size="sm"
                  >
                    {getStatusLabel(integration.status)}
                  </Badge>
                </div>
              </div>
            </div>

            <p className="text-body-m text-[var(--ds-color-text-muted)] mb-[var(--ds-space-4)]">
              {integration.description}
            </p>

            <div className="flex space-x-[var(--ds-space-2)]">
              {integration.status === 'connected' && (
                <>
                  <Button variant="primary" size="sm">
                    Open
                  </Button>
                  <Button variant="ghost" size="sm">
                    Configure
                  </Button>
                  <Button variant="ghost" size="sm">
                    Disconnect
                  </Button>
                </>
              )}
              
              {integration.status === 'available' && (
                <>
                  {integration.category === 'mobile' || integration.category === 'desktop' ? (
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => handleDownload(integration.id)}
                    >
                      Download
                    </Button>
                  ) : (
                    <Button variant="primary" size="sm">
                      Connect
                    </Button>
                  )}
                  <Button variant="ghost" size="sm">
                    Learn More
                  </Button>
                </>
              )}
              
              {integration.status === 'unavailable' && (
                <Button variant="secondary" size="sm" disabled>
                  Not Available
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Mobile Apps Deep Links */}
      <Card className="p-[var(--ds-space-6)]">
        <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
          Mobile Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-4)]">
          <div className="space-y-[var(--ds-space-3)]">
            <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
              App Store Links
            </h4>
            <div className="space-y-[var(--ds-space-2)]">
              <Button 
                variant="secondary" 
                size="md" 
                className="w-full justify-start"
                onClick={() => handleDownload('mobile-ios')}
              >
                Download for iPhone
              </Button>
              <Button 
                variant="secondary" 
                size="md" 
                className="w-full justify-start"
                onClick={() => handleDownload('mobile-android')}
              >
                Download for Android
              </Button>
            </div>
          </div>
          
          <div className="space-y-[var(--ds-space-3)]">
            <h4 className="text-body-m font-medium text-[var(--ds-color-text-primary)]">
              Quick Setup
            </h4>
            <div className="space-y-[var(--ds-space-2)]">
              <Button variant="secondary" size="md" className="w-full justify-start">
                Email Download Links
              </Button>
              <Button variant="secondary" size="md" className="w-full justify-start">
                SMS Download Links
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Help & Support */}
      <Card className="p-[var(--ds-space-6)] bg-[var(--ds-color-bg-subtle)]">
        <div className="text-center">
          <h3 className="text-title-s text-[var(--ds-color-text-primary)] mb-[var(--ds-space-2)]">
            Need Help with Integrations?
          </h3>
          <p className="text-body-m text-[var(--ds-color-text-muted)] mb-[var(--ds-space-4)]">
            Our support team can help you set up and configure your integrations
          </p>
          <div className="flex justify-center space-x-[var(--ds-space-3)]">
            <Button variant="primary" size="md">
              Contact Support
            </Button>
            <Button variant="ghost" size="md">
              View Setup Guides
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}