import React, { useRef, useEffect } from 'react'
import { MessageBubble } from './MessageBubble'
import { MessageInput } from './MessageInput'
import { TypingIndicator } from './TypingIndicator'

/**
 * Main chat container component
 */
export function ChatContainer({ messages, isLoading, onSendMessage, userName }) {
  const messagesEndRef = useRef(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <div className="flex flex-col h-full bg-slate-900">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <EmptyState userName={userName} />
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input area */}
      <MessageInput onSend={onSendMessage} disabled={isLoading} />
    </div>
  )
}

/**
 * Empty state when no messages yet
 */
function EmptyState({ userName }) {
  const suggestions = [
    "How do I build muscle effectively?",
    "What's a good beginner workout routine?",
    "How can I improve my running endurance?",
    "What should I eat before a workout?",
  ]

  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4">
      <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-full flex items-center justify-center mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-8 h-8 text-white"
        >
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
      </div>

      <h2 className="text-xl font-semibold text-slate-100 mb-2">
        Hey {userName}! Ready to crush your goals?
      </h2>
      <p className="text-slate-400 mb-8 max-w-md">
        I'm your AI fitness coach. Ask me anything about workouts, nutrition, recovery, or motivation.
      </p>

      <div className="grid gap-2 w-full max-w-sm">
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
          Try asking
        </p>
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            className="text-left px-4 py-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 rounded-lg text-sm text-slate-300 transition-colors duration-200"
            onClick={() => {
              // Dispatch custom event to fill input
              window.dispatchEvent(new CustomEvent('suggestion-click', { detail: suggestion }))
            }}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}
