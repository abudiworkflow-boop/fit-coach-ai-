import { useState, useEffect, useCallback } from 'react'

/**
 * Custom hook for persisting state to localStorage
 * @param {string} key - The localStorage key
 * @param {any} initialValue - Initial value if nothing in localStorage
 */
export function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // Update localStorage when state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  // Memoized setter
  const setValue = useCallback((value) => {
    setStoredValue((prev) => {
      const valueToStore = value instanceof Function ? value(prev) : value
      return valueToStore
    })
  }, [])

  // Clear this specific key
  const clearValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch (error) {
      console.error(`Error clearing localStorage key "${key}":`, error)
    }
  }, [key, initialValue])

  return [storedValue, setValue, clearValue]
}

/**
 * Hook for managing user data
 */
export function useUserData() {
  const [user, setUser, clearUser] = useLocalStorage('fitness-coach-user', null)

  const saveUser = useCallback((name, email) => {
    setUser({ name, email, createdAt: new Date().toISOString() })
  }, [setUser])

  return { user, saveUser, clearUser }
}

/**
 * Hook for managing chat history
 */
export function useChatHistory() {
  const [messages, setMessages, clearMessages] = useLocalStorage('fitness-coach-messages', [])

  const addMessage = useCallback((message) => {
    setMessages((prev) => [...prev, { ...message, id: Date.now(), timestamp: new Date().toISOString() }])
  }, [setMessages])

  return { messages, addMessage, clearMessages }
}

/**
 * Hook for managing user stats
 */
export function useUserStats() {
  const [stats, setStats, clearStats] = useLocalStorage('fitness-coach-stats', {
    totalMessages: 0,
    lastChatDate: null,
    streakDays: 0,
  })

  const incrementMessages = useCallback(() => {
    setStats((prev) => {
      const today = new Date().toDateString()
      const lastDate = prev.lastChatDate ? new Date(prev.lastChatDate).toDateString() : null

      let newStreak = prev.streakDays

      if (lastDate !== today) {
        // Check if yesterday
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const wasYesterday = lastDate === yesterday.toDateString()

        if (wasYesterday) {
          newStreak = prev.streakDays + 1
        } else if (lastDate !== today) {
          // Streak broken (or first message)
          newStreak = 1
        }
      }

      return {
        totalMessages: prev.totalMessages + 1,
        lastChatDate: new Date().toISOString(),
        streakDays: newStreak,
      }
    })
  }, [setStats])

  return { stats, incrementMessages, clearStats }
}
