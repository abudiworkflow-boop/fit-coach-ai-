import React, { useEffect } from 'react'
import confetti from 'canvas-confetti'

/**
 * Modal shown when user levels up
 */
export function LevelUpModal({ levelData, onDismiss }) {
  // Trigger confetti on mount
  useEffect(() => {
    // Fire confetti from both sides
    const duration = 2000
    const end = Date.now() + duration

    const colors = ['#10b981', '#3b82f6', '#f59e0b']

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors,
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors,
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    frame()
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onDismiss}
      />

      {/* Modal */}
      <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-sm w-full text-center level-up-glow">
        {/* Level icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-primary-500 rounded-full flex items-center justify-center animate-bounce-subtle">
          <span className="text-4xl">🏆</span>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-slate-100 mb-2">Level Up!</h2>

        {/* New level */}
        <div className="mb-6">
          <p className="text-slate-400 mb-1">You've reached</p>
          <p className={`text-3xl font-bold ${levelData.color}`}>
            {levelData.title}
          </p>
          <p className="text-sm text-slate-500 mt-1">Level {levelData.level}</p>
        </div>

        {/* Motivational message */}
        <p className="text-slate-400 mb-6">
          {getMotivationalMessage(levelData.level)}
        </p>

        {/* Dismiss button */}
        <button
          onClick={onDismiss}
          className="w-full py-3 bg-gradient-to-r from-emerald-600 to-primary-600 hover:from-emerald-500 hover:to-primary-500 text-white font-semibold rounded-xl transition-all duration-200"
        >
          Keep Going!
        </button>
      </div>
    </div>
  )
}

function getMotivationalMessage(level) {
  const messages = {
    2: "You're building great habits! Keep the momentum going.",
    3: "You're on a roll! Your dedication is paying off.",
    4: "Incredible progress! You're in the top tier now.",
    5: "You've reached the pinnacle! You're a true fitness legend.",
  }
  return messages[level] || "Amazing work! Keep pushing your limits."
}
