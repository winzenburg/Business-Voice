import { useState, useRef, useEffect } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Icon } from '../../ds/components/common/Icon'

interface Message {
  id: string
  text: string
  sender: 'user' | 'assistant'
  timestamp: Date
  actions?: QuickAction[]
  isTyping?: boolean
}

interface QuickAction {
  label: string
  action: string
  icon?: string
}

export const IntercomAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! 👋 I'm your Business Voice AI assistant. How can I help you today?",
      sender: 'assistant',
      timestamp: new Date(),
      actions: [
        { label: 'Check voicemail', action: 'voicemail', icon: 'voicemail' },
        { label: 'Recent calls', action: 'calls', icon: 'phone' },
        { label: 'System status', action: 'status', icon: 'activity' },
        { label: 'Get help', action: 'help', icon: 'help-circle' }
      ]
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus input when opening
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, { text: string; actions?: QuickAction[] }> = {
        voicemail: {
          text: "You have 3 new voicemails. One is marked as urgent from Sarah Johnson about the project deadline.",
          actions: [
            { label: 'Play voicemails', action: 'play_vm', icon: 'play' },
            { label: 'View transcripts', action: 'transcripts', icon: 'file-text' }
          ]
        },
        calls: {
          text: "You've had 12 calls today. 2 missed calls from VIP contacts need your attention.",
          actions: [
            { label: 'Return calls', action: 'return', icon: 'phone-call' },
            { label: 'View details', action: 'details', icon: 'info' }
          ]
        },
        default: {
          text: "I understand you need help with that. Let me connect you with the right resources.",
          actions: [
            { label: 'View documentation', action: 'docs', icon: 'book' },
            { label: 'Contact support', action: 'support', icon: 'users' }
          ]
        }
      }

      const responseKey = inputValue.toLowerCase().includes('voicemail') ? 'voicemail' :
                         inputValue.toLowerCase().includes('call') ? 'calls' : 'default'

      setIsTyping(false)
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: responses[responseKey].text,
        sender: 'assistant',
        timestamp: new Date(),
        actions: responses[responseKey].actions
      }])
    }, 1500)
  }

  const handleQuickAction = (action: string) => {
    const actionMessages: Record<string, string> = {
      voicemail: "Show me my voicemails",
      calls: "Show me recent calls",
      status: "What's the system status?",
      help: "I need help"
    }

    if (actionMessages[action]) {
      setInputValue(actionMessages[action])
      handleSend()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  }

  return (
    <>
      {/* Launcher Button - Intercom Style */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center group z-50"
          aria-label="Open chat assistant"
        >
          <div className="relative">
            <Icon name="message-circle" size={24} className="text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          </div>
        </button>
      )}

      {/* Chat Window - Intercom Style */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 animate-slideUp">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-2xl">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Icon name="bot" size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Business Voice AI</h3>
                  <p className="text-xs text-blue-100">Always here to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Close chat"
              >
                <Icon name="x" size={20} />
              </button>
            </div>
            <div className="flex items-center space-x-4 text-xs text-blue-100">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Active now</span>
              </div>
              <span>•</span>
              <span>Typical reply time: instant</span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                  {message.sender === 'assistant' && (
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <Icon name="bot" size={12} className="text-white" />
                      </div>
                      <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
                    </div>
                  )}
                  
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white ml-auto'
                        : 'bg-white border border-gray-200'
                    }`}
                  >
                    <p className={`text-sm ${message.sender === 'user' ? 'text-white' : 'text-gray-800'}`}>
                      {message.text}
                    </p>
                  </div>

                  {message.sender === 'user' && (
                    <div className="text-right mt-1">
                      <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
                    </div>
                  )}

                  {/* Quick Actions */}
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-2 space-y-2">
                      {message.actions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickAction(action.action)}
                          className="flex items-center space-x-2 w-full text-left px-3 py-2 bg-white hover:bg-blue-50 border border-gray-200 rounded-lg transition-colors group"
                        >
                          {action.icon && (
                            <Icon 
                              name={action.icon} 
                              size={16} 
                              className="text-blue-600 group-hover:text-blue-700" 
                            />
                          )}
                          <span className="text-sm text-gray-700 group-hover:text-gray-900">
                            {action.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200 rounded-b-2xl">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex items-center space-x-2"
            >
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full px-4 py-3 pr-10 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Add attachment"
                >
                  <Icon name="paperclip" size={18} />
                </button>
              </div>
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className={`p-3 rounded-full transition-all ${
                  inputValue.trim()
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-400'
                }`}
                aria-label="Send message"
              >
                <Icon name="send" size={18} />
              </button>
            </form>
            
            {/* Powered By */}
            <div className="mt-3 text-center">
              <p className="text-xs text-gray-400">
                Powered by Business Voice AI • <button className="hover:text-gray-600 underline">Privacy</button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </>
  )
}