import React from 'react'
import { LevelProgress } from '../Gamification/LevelProgress'
import { StreakCounter } from '../Gamification/StreakCounter'

/**
 * Mobile bottom sheet for stats
 */
export function MobileStatsSheet({
  isOpen,
  onClose,
  currentLevel,
  nextLevel,
  progressPercent,
  messagesToNext,
  totalMessages,
  streakDays,
  totalXP,
  userName,
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-slate-900 rounded-t-3xl p-6 bottom-sheet-enter max-h-[80vh] overflow-y-auto">
        {/* Handle */}
        <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-6" />

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Your Progress</h2>
            <p className="text-sm text-slate-500">Keep pushing, {userName}!</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-slate-400"
            >
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Level Progress */}
        <div className="mb-4">
          <LevelProgress
            currentLevel={currentLevel}
            nextLevel={nextLevel}
            progressPercent={progressPercent}
            messagesToNext={messagesToNext}
          />
        </div>

        {/* Streak Counter */}
        <div className="mb-4">
          <StreakCounter streakDays={streakDays} />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Messages" value={totalMessages} icon="💬" />
          <StatCard label="Total XP" value={totalXP.toLocaleString()} icon="⭐" />
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-slate-800/50 rounded-xl p-3">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-sm">{icon}</span>
        <span className="text-xs text-slate-500">{label}</span>
      </div>
      <p className="text-xl font-bold text-slate-100">{value}</p>
    </div>
  )
}
