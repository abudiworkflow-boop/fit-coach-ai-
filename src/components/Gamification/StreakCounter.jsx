import React from 'react'

/**
 * Streak counter component showing consecutive days
 */
export function StreakCounter({ streakDays }) {
  const hasStreak = streakDays > 0
  const isHotStreak = streakDays >= 7

  return (
    <div className={`rounded-xl p-4 ${isHotStreak ? 'bg-orange-500/10 border border-orange-500/20' : 'bg-slate-800/50'}`}>
      <div className="flex items-center gap-3">
        {/* Fire icon */}
        <div className={`text-2xl ${hasStreak ? '' : 'grayscale opacity-50'}`}>
          {isHotStreak ? '🔥' : hasStreak ? '🔥' : '💤'}
        </div>

        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <span className={`text-2xl font-bold ${isHotStreak ? 'text-orange-400' : hasStreak ? 'text-slate-100' : 'text-slate-500'}`}>
              {streakDays}
            </span>
            <span className="text-sm text-slate-400">
              day{streakDays !== 1 ? 's' : ''}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {isHotStreak
              ? 'On fire! Keep it up!'
              : hasStreak
              ? 'Current streak'
              : 'Start your streak today!'}
          </p>
        </div>

        {/* Streak badge for milestones */}
        {streakDays >= 30 && (
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            30+
          </div>
        )}
      </div>
    </div>
  )
}
