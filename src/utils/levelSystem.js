// Level configuration
export const LEVELS = [
  { level: 1, title: 'Beginner', minMessages: 0, color: 'text-slate-400' },
  { level: 2, title: 'Trainee', minMessages: 10, color: 'text-blue-400' },
  { level: 3, title: 'Athlete', minMessages: 30, color: 'text-emerald-400' },
  { level: 4, title: 'Champion', minMessages: 60, color: 'text-amber-400' },
  { level: 5, title: 'Legend', minMessages: 100, color: 'text-purple-400' },
]

// XP per message
export const XP_PER_MESSAGE = 10

/**
 * Get current level info based on total messages
 */
export function getCurrentLevel(totalMessages) {
  let currentLevel = LEVELS[0]

  for (const level of LEVELS) {
    if (totalMessages >= level.minMessages) {
      currentLevel = level
    } else {
      break
    }
  }

  return currentLevel
}

/**
 * Get next level info (or null if max level)
 */
export function getNextLevel(totalMessages) {
  const currentLevel = getCurrentLevel(totalMessages)
  const nextLevelIndex = LEVELS.findIndex(l => l.level === currentLevel.level) + 1

  if (nextLevelIndex >= LEVELS.length) {
    return null // Max level reached
  }

  return LEVELS[nextLevelIndex]
}

/**
 * Calculate progress percentage to next level
 */
export function getProgressToNextLevel(totalMessages) {
  const currentLevel = getCurrentLevel(totalMessages)
  const nextLevel = getNextLevel(totalMessages)

  if (!nextLevel) {
    return 100 // Max level, show full bar
  }

  const messagesInCurrentLevel = totalMessages - currentLevel.minMessages
  const messagesNeededForNextLevel = nextLevel.minMessages - currentLevel.minMessages

  return Math.min(100, Math.round((messagesInCurrentLevel / messagesNeededForNextLevel) * 100))
}

/**
 * Get messages remaining until next level
 */
export function getMessagesToNextLevel(totalMessages) {
  const nextLevel = getNextLevel(totalMessages)

  if (!nextLevel) {
    return 0
  }

  return nextLevel.minMessages - totalMessages
}

/**
 * Check if user just leveled up
 */
export function checkLevelUp(previousMessages, currentMessages) {
  const previousLevel = getCurrentLevel(previousMessages)
  const currentLevel = getCurrentLevel(currentMessages)

  if (currentLevel.level > previousLevel.level) {
    return currentLevel
  }

  return null
}

/**
 * Calculate total XP
 */
export function getTotalXP(totalMessages) {
  return totalMessages * XP_PER_MESSAGE
}
