import React, { useState } from 'react'
import { Card } from '../common/Card'
import { Button } from '../common/Button'
import { Badge } from '../common/Badge'
import { Icon } from '../common/Icon'

interface Message {
  id: string
  type: 'user' | 'ai' | 'suggestion'
  content: string
  timestamp: string
}

export const AIAssistant: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hi! I\'m your AI assistant. I can help you optimize call routing, analyze agent performance, and provide insights.',
      timestamp: '10:30 AM'
    },
    {
      id: '2',
      type: 'suggestion',
      content: 'Agent Sarah K. has 23% faster resolution times on technical calls. Consider routing more technical issues to her.',
      timestamp: '10:32 AM'
    }
  ])

  const suggestions = [
    'Optimize call routing',
    'Analyze queue wait times',
    'Review agent performance',
    'Generate weekly report'
  ]

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        type: 'user',
        content: inputValue,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages([...messages, newMessage])
      setInputValue('')
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: 'I\'m analyzing your request. Based on current data, I recommend reviewing your call routing rules for optimal efficiency.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, aiResponse])
      }, 1000)
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
  }

  return (
    <div className="fixed bottom-[var(--ds-space-4)] left-[var(--ds-space-4)] z-50">
      {isExpanded ? (
        <Card className="w-80 max-h-96 flex flex-col shadow-[var(--ds-shadow-lg)]">
          {/* Header */}
          <div className="flex items-center justify-between p-[var(--ds-space-4)] border-b border-[var(--ds-color-border-default)]">
            <div className="flex items-center space-x-[var(--ds-space-3)]">
              <div className="w-[var(--ds-space-8)] h-[var(--ds-space-8)] bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-medium)]">
                AI
              </div>
              <div>
                <h3 className="text-[var(--ds-font-size-md)] font-[var(--ds-font-weight-medium)] text-[var(--ds-color-text-primary)]">
                  AI Assistant
                </h3>
                <div className="flex items-center space-x-[var(--ds-space-1)]">
                  <div className="w-[var(--ds-space-2)] h-[var(--ds-space-2)] bg-green-500 rounded-full" />
                  <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] p-[var(--ds-space-1)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
              aria-label="Minimize chat"
            >
              <Icon name="minimize" size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-[var(--ds-space-4)] space-y-[var(--ds-space-4)] max-h-48">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${
                  message.type === 'user' 
                    ? 'bg-[var(--ds-color-intent-primary)] text-white' 
                    : message.type === 'suggestion'
                    ? 'bg-yellow-50 border border-yellow-200'
                    : 'bg-[var(--ds-color-bg-canvas)]'
                } rounded-[var(--ds-radius-md)] px-[var(--ds-space-3)] py-[var(--ds-space-2)]`}>
                  {message.type === 'suggestion' && (
                    <div className="flex items-center space-x-[var(--ds-space-2)] mb-[var(--ds-space-1)]">
                      <Icon name="sparkles" size={12} className="text-yellow-500" />
                      <Badge variant="warning" size="sm">Suggestion</Badge>
                    </div>
                  )}
                  <p className={`text-[var(--ds-font-size-sm)] ${
                    message.type === 'user' 
                      ? 'text-white' 
                      : message.type === 'suggestion'
                      ? 'text-yellow-800'
                      : 'text-[var(--ds-color-text-primary)]'
                  }`}>
                    {message.content}
                  </p>
                  <p className={`text-[var(--ds-font-size-xs)] mt-[var(--ds-space-1)] ${
                    message.type === 'user' 
                      ? 'text-white/70' 
                      : message.type === 'suggestion'
                      ? 'text-yellow-600'
                      : 'text-[var(--ds-color-text-muted)]'
                  }`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Suggestions - only show when input is empty and not focused */}
          {inputValue === '' && !isInputFocused && (
            <div className="px-[var(--ds-space-4)] py-[var(--ds-space-2)] border-t border-[var(--ds-color-border-subtle)]">
              <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
                Quick suggestions:
              </p>
              <div className="flex flex-wrap gap-[var(--ds-space-1)]">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-[var(--ds-font-size-xs)] px-[var(--ds-space-2)] py-[var(--ds-space-1)] bg-[var(--ds-color-bg-canvas)] hover:bg-[var(--ds-color-bg-surface)] border border-[var(--ds-color-border-default)] rounded-full text-[var(--ds-color-text-muted)] hover:text-[var(--ds-color-text-primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-[var(--ds-space-4)] border-t border-[var(--ds-color-border-default)]">
            <div className="flex space-x-[var(--ds-space-2)]">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                placeholder="Ask me anything..."
                className="flex-1 px-[var(--ds-space-3)] py-[var(--ds-space-2)] text-[var(--ds-font-size-sm)] bg-[var(--ds-color-bg-surface)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-sm)] text-[var(--ds-color-text-primary)] placeholder-[var(--ds-color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] focus:border-transparent transition-colors"
              />
              <Button
                variant="primary"
                size="sm"
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
              >
                Send
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <button
          onClick={() => setIsExpanded(true)}
          className="bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-[var(--ds-space-4)] rounded-full shadow-[var(--ds-shadow-lg)] hover:shadow-[var(--ds-shadow-xl)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] focus:ring-offset-2"
          aria-label="Open AI Assistant"
        >
          <div className="flex items-center space-x-[var(--ds-space-2)]">
            <div className="w-[var(--ds-space-6)] h-[var(--ds-space-6)] bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-bold)]">AI</span>
            </div>
            <div className="w-[var(--ds-space-2)] h-[var(--ds-space-2)] bg-green-400 rounded-full animate-pulse" />
          </div>
        </button>
      )}
    </div>
  )
}