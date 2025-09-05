import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../ds/components/common/Card'
import { Icon } from '../ds/components/common/Icon'

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-[var(--ds-space-8)]">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-[var(--ds-space-12)]">
          <h1 className="text-title-xxl text-[var(--ds-color-text-primary)] mb-[var(--ds-space-4)]">
            Business Voice Exchange
          </h1>
          <p className="text-body-xl text-[var(--ds-color-text-muted)]">
            Enterprise Telecommunications Platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--ds-space-8)]">
          {/* User App Card */}
          <Link to="/app/home" className="block transform transition-transform hover:scale-105">
            <Card className="p-[var(--ds-space-8)] h-full bg-white hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-[var(--ds-space-6)]">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                
                <h2 className="text-title-l text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  User Portal
                </h2>
                
                <p className="text-body-l text-[var(--ds-color-text-muted)] mb-[var(--ds-space-6)]">
                  Access your phone, voicemail, meetings, and communications
                </p>
                
                <div className="space-y-[var(--ds-space-2)] text-body-m text-[var(--ds-color-text-muted)] text-left">
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>Make and receive calls</span>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>Check voicemail</span>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>Join meetings</span>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>Manage contacts</span>
                  </div>
                </div>
                
                <div className="mt-[var(--ds-space-8)]">
                  <span className="inline-flex items-center px-[var(--ds-space-6)] py-[var(--ds-space-3)] bg-[var(--ds-color-intent-primary)] text-white rounded-[var(--ds-radius-md)] text-body-l font-medium">
                    Enter User Portal →
                  </span>
                </div>
              </div>
            </Card>
          </Link>

          {/* Admin Console Card */}
          <Link to="/admin/dashboard" className="block transform transition-transform hover:scale-105">
            <Card className="p-[var(--ds-space-8)] h-full bg-white hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mb-[var(--ds-space-6)]">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                
                <h2 className="text-title-l text-[var(--ds-color-text-primary)] mb-[var(--ds-space-3)]">
                  Admin Console
                </h2>
                
                <p className="text-body-l text-[var(--ds-color-text-muted)] mb-[var(--ds-space-6)]">
                  Manage users, numbers, devices, and system configuration
                </p>
                
                <div className="space-y-[var(--ds-space-2)] text-body-m text-[var(--ds-color-text-muted)] text-left">
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>Provision users</span>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>Manage phone numbers</span>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>Configure devices</span>
                  </div>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <Icon name="check" size="sm" colorToken="ds-color-intent-success" />
                    <span>View analytics</span>
                  </div>
                </div>
                
                <div className="mt-[var(--ds-space-8)]">
                  <span className="inline-flex items-center px-[var(--ds-space-6)] py-[var(--ds-space-3)] bg-[var(--ds-color-intent-error)] text-white rounded-[var(--ds-radius-md)] text-body-l font-medium">
                    Enter Admin Console →
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        <div className="text-center mt-[var(--ds-space-12)]">
          <p className="text-body-m text-[var(--ds-color-text-muted)]">
            Powered by Telco Business Design System
          </p>
        </div>
      </div>
    </div>
  )
}