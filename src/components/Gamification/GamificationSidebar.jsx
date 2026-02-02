import React from 'react'
import { LevelProgress } from './LevelProgress'
import { StreakCounter } from './StreakCounter'

/**
 * Gamification sidebar showing user stats and progress
 */
export function GamificationSidebar({
  currentLevel,
  nextLevel,
  progressPercent,
  messagesToNext,
  totalMessages,
  streakDays,
  totalXP,
  userName,
}) {
  return (
    <div className="h-full bg-slate-900 border-l border-slate-800 p-4 flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-100">Your Progress</h2>
        <p className="text-sm text-slate-500">Keep pushing, {userName}!</p>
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
      <div className="grid grid-cols-2 gap-3 mb-6">
        <StatCard
          label="Messages"
          value={totalMessages}
          icon="💬"
        />
        <StatCard
          label="Total XP"
          value={totalXP.toLocaleString()}
          icon="⭐"
        />
      </div>

      {/* Level Roadmap */}
      <div className="flex-1">
        <LevelRoadmap currentLevel={currentLevel.level} />
      </div>

      {/* Footer hint */}
      <div className="mt-auto pt-4 border-t border-slate-800">
        <p className="text-xs text-slate-600 text-center">
          Send messages to earn XP and level up!
        </p>
      </div>
    </div>
  )
}

/**
 * Individual stat card
 */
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

/**
 * Visual level roadmap
 */
function LevelRoadmap({ currentLevel }) {
  const levels = [
    { level: 1, title: 'Beginner', color: 'bg-slate-500' },
    { level: 2, title: 'Trainee', color: 'bg-blue-500' },
    { level: 3, title: 'Athlete', color: 'bg-emerald-500' },
    { level: 4, title: 'Champion', color: 'bg-amber-500' },
    { level: 5, title: 'Legend', color: 'bg-purple-500' },
  ]

  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Level Roadmap</p>
      {levels.map((level) => {
        const isCompleted = level.level < currentLevel
        const isCurrent = level.level === currentLevel
        const isLocked = level.level > currentLevel

        return (
          <div
            key={level.level}
            className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
              isCurrent ? 'bg-slate-800/50 ring-1 ring-slate-700' : ''
            }`}
          >
            {/* Level indicator */}
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                isCompleted
                  ? `${level.color} text-white`
                  : isCurrent
                  ? `${level.color} text-white animate-pulse-slow`
                  : 'bg-slate-800 text-slate-600'
              }`}
            >
              {isCompleted ? '✓' : level.level}
            </div>

            {/* Level name */}
            <span
              className={`text-sm ${
                isLocked ? 'text-slate-600' : isCurrent ? 'text-slate-100 font-medium' : 'text-slate-400'
              }`}
            >
              {level.title}
            </span>

            {/* Current indicator */}
            {isCurrent && (
              <span className="ml-auto text-xs text-emerald-400">Current</span>
            )}
          </div>
        )
      })}
    </div>
  )
}
