import React from 'react'

/**
 * Level progress bar component
 */
export function LevelProgress({ currentLevel, nextLevel, progressPercent, messagesToNext }) {
  const isMaxLevel = !nextLevel

  return (
    <div className="bg-slate-800/50 rounded-xl p-4">
      {/* Current level display */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xs text-slate-500 uppercase tracking-wider">Level {currentLevel.level}</span>
          <h3 className={`text-lg font-semibold ${currentLevel.color}`}>
            {currentLevel.title}
          </h3>
        </div>
        {!isMaxLevel && (
          <div className="text-right">
            <span className="text-xs text-slate-500">Next</span>
            <p className={`text-sm font-medium ${nextLevel.color}`}>
              {nextLevel.title}
            </p>
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="relative h-3 bg-slate-700 rounded-full overflow-hidden">
        <div
          className="progress-fill absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
        {/* Glow effect on progress */}
        <div
          className="absolute inset-y-0 left-0 bg-emerald-400/20 rounded-full blur-sm"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Progress text */}
      <div className="flex justify-between items-center mt-2">
        <span className="text-xs text-slate-500">{progressPercent}%</span>
        {!isMaxLevel ? (
          <span className="text-xs text-slate-400">
            {messagesToNext} message{messagesToNext !== 1 ? 's' : ''} to next level
          </span>
        ) : (
          <span className="text-xs text-emerald-400 font-medium">Max level reached!</span>
        )}
      </div>
    </div>
  )
}
