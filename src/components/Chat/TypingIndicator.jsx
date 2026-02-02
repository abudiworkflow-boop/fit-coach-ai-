import React from 'react'

/**
 * Typing indicator shown when coach is "thinking"
 */
export function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-md">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-emerald-400">Coach</span>
          <span className="text-xs text-slate-500">is typing</span>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <span className="w-2 h-2 bg-slate-500 rounded-full typing-dot"></span>
          <span className="w-2 h-2 bg-slate-500 rounded-full typing-dot"></span>
          <span className="w-2 h-2 bg-slate-500 rounded-full typing-dot"></span>
        </div>
      </div>
    </div>
  )
}
