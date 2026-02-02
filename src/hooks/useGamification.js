import { useState, useCallback, useEffect } from 'react'
import { useUserStats } from './useLocalStorage'
import {
  getCurrentLevel,
  getNextLevel,
  getProgressToNextLevel,
  getMessagesToNextLevel,
  checkLevelUp,
  getTotalXP
} from '../utils/levelSystem'

/**
 * Custom hook for gamification system
 */
export function useGamification() {
  const { stats, incrementMessages, clearStats } = useUserStats()
  const [levelUpData, setLevelUpData] = useState(null)

  // Calculate derived values
  const currentLevel = getCurrentLevel(stats.totalMessages)
  const nextLevel = getNextLevel(stats.totalMessages)
  const progressPercent = getProgressToNextLevel(stats.totalMessages)
  const messagesToNext = getMessagesToNextLevel(stats.totalMessages)
  const totalXP = getTotalXP(stats.totalMessages)

  // Handle message sent - check for level up
  const onMessageSent = useCallback(() => {
    const previousMessages = stats.totalMessages
    incrementMessages()

    // Check for level up after increment
    // We need to check with the new count
    const newLevel = checkLevelUp(previousMessages, previousMessages + 1)
    if (newLevel) {
      setLevelUpData(newLevel)
    }
  }, [stats.totalMessages, incrementMessages])

  // Dismiss level up modal
  const dismissLevelUp = useCallback(() => {
    setLevelUpData(null)
  }, [])

  // Reset all stats
  const resetStats = useCallback(() => {
    clearStats()
    setLevelUpData(null)
  }, [clearStats])

  return {
    // Stats
    totalMessages: stats.totalMessages,
    streakDays: stats.streakDays,
    lastChatDate: stats.lastChatDate,
    totalXP,

    // Level info
    currentLevel,
    nextLevel,
    progressPercent,
    messagesToNext,

    // Level up
    levelUpData,
    dismissLevelUp,

    // Actions
    onMessageSent,
    resetStats,
  }
}
