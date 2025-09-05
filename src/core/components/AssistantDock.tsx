import { useState, useRef, useEffect } from 'react'
import { Card } from '../../ds/components/common/Card'
import { Button } from '../../ds/components/common/Button'
import { Badge } from '../../ds/components/common/Badge'
import { Icon } from '../../ds/components/common/Icon'

export const AssistantDock = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const dockRef = useRef<HTMLDivElement>(null)

  const suggestions = [
    'Optimize call routing',
    'Show agent performance',
    'Reduce wait times',
    'Weekly report'
  ]

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isExpanded])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isExpanded) {
        setIsExpanded(false)
      }
    }
    
    if (isExpanded) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isExpanded])

  const handleSendMessage = () => {
    if (message.trim()) {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessage('')
      }, 1500)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion)
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  if (isMinimized) {
    return (
      <button
        onClick={() => {
          setIsMinimized(false)
          setIsExpanded(false)
        }}
        className="fixed bottom-[var(--ds-space-6)] left-[var(--ds-space-6)] z-50 w-12 h-12 bg-[var(--ds-color-intent-primary)] hover:bg-[var(--ds-color-intent-primary-hover)] rounded-full flex items-center justify-center shadow-[var(--ds-shadow-lg)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] focus:ring-offset-2"
        aria-label="Show AI Assistant"
      >
        <Icon name="bot" size={20} className="text-white" />
      </button>
    )
  }

  return (
    <div
      ref={dockRef}
      className={`fixed bottom-[var(--ds-space-6)] left-[var(--ds-space-6)] z-50 transition-all duration-300 ${
        isExpanded ? 'w-96' : 'w-auto'
      }`}
      role="region"
      aria-label="AI Assistant"
    >
      <Card className="shadow-[var(--ds-shadow-xl)] border border-[var(--ds-color-border-default)] bg-[var(--ds-color-bg-surface)]">
        {!isExpanded ? (
          <button
            onClick={() => setIsExpanded(true)}
            className="flex items-center space-x-[var(--ds-space-3)] p-[var(--ds-space-4)] hover:bg-[var(--ds-color-bg-muted)] transition-colors rounded-[var(--ds-radius-md)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
            aria-label="Open AI Assistant"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                <Icon name="bot" size={20} className="text-white" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--ds-color-intent-primary)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--ds-color-intent-primary)]"></span>
              </span>
            </div>
            <div className="text-left">
              <p className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                AI Assistant
              </p>
              <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                Click to get help
              </p>
            </div>
          </button>
        ) : (
          <div className="p-[var(--ds-space-4)]">
            <div className="flex items-center justify-between mb-[var(--ds-space-4)]">
              <div className="flex items-center space-x-[var(--ds-space-3)]">
                <div className="w-10 h-10 bg-[var(--ds-color-intent-primary)] rounded-full flex items-center justify-center">
                  <Icon name="bot" size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-[var(--ds-font-size-sm)] font-[var(--ds-font-weight-semibold)] text-[var(--ds-color-text-primary)]">
                    AI Assistant
                  </p>
                  <div className="flex items-center space-x-[var(--ds-space-2)]">
                    <span className="w-2 h-2 bg-[var(--ds-color-status-positive)] rounded-full animate-pulse"></span>
                    <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                      {isTyping ? 'Thinking...' : 'Online'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-[var(--ds-space-2)]">
                <button
                  onClick={() => setIsExpanded(false)}
                  className="p-[var(--ds-space-2)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                  aria-label="Collapse AI Assistant"
                  title="Collapse"
                >
                  <Icon name="chevron-down" size={16} className="text-[var(--ds-color-text-muted)]" />
                </button>
                <button
                  onClick={() => setIsMinimized(true)}
                  className="p-[var(--ds-space-2)] hover:bg-[var(--ds-color-bg-muted)] rounded-[var(--ds-radius-sm)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                  aria-label="Close AI Assistant"
                  title="Close"
                >
                  <Icon name="x" size={16} className="text-[var(--ds-color-text-muted)]" />
                </button>
              </div>
            </div>

            {/* Suggestion Chips */}
            <div className="mb-[var(--ds-space-4)]">
              <p className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)] mb-[var(--ds-space-2)]">
                Suggested actions:
              </p>
              <div className="flex flex-wrap gap-[var(--ds-space-2)]">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSuggestionClick(suggestion);
                    }}
                    className="px-[var(--ds-space-3)] py-[var(--ds-space-1)] text-[var(--ds-font-size-xs)] bg-[var(--ds-color-bg-muted)] hover:bg-[var(--ds-color-bg-info)] text-[var(--ds-color-text-primary)] rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)]"
                    aria-label={`Suggestion: ${suggestion}`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="flex space-x-[var(--ds-space-2)]">
              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 px-[var(--ds-space-3)] py-[var(--ds-space-2)] bg-[var(--ds-color-bg-muted)] border border-[var(--ds-color-border-default)] rounded-[var(--ds-radius-md)] text-[var(--ds-font-size-sm)] text-[var(--ds-color-text-primary)] placeholder-[var(--ds-color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-color-intent-primary)] focus:border-transparent"
                aria-label="AI Assistant message input"
                disabled={isTyping}
              />
              <Button
                variant="primary"
                size="sm"
                onClick={handleSendMessage}
                disabled={!message.trim() || isTyping}
                aria-label="Send message"
              >
                <Icon name="send" size={16} />
              </Button>
            </div>

            {/* Typing Indicator */}
            {isTyping && (
              <div className="mt-[var(--ds-space-3)] flex items-center space-x-[var(--ds-space-2)]">
                <div className="flex space-x-[var(--ds-space-1)]">
                  <span className="w-2 h-2 bg-[var(--ds-color-text-muted)] rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-[var(--ds-color-text-muted)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-2 h-2 bg-[var(--ds-color-text-muted)] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
                <span className="text-[var(--ds-font-size-xs)] text-[var(--ds-color-text-muted)]">
                  AI is processing your request...
                </span>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}