import { useState, useCallback } from 'react'
import { sendMessage } from '../utils/api'
import { useChatHistory } from './useLocalStorage'

/**
 * Custom hook for chat functionality
 * @param {string} userName - The user's name for personalization
 * @param {function} onMessageSent - Callback when user sends a message
 */
export function useChat(userName, onMessageSent) {
  const { messages, addMessage, clearMessages } = useChatHistory()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendUserMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return

    setError(null)

    // Add user message immediately
    const userMessage = {
      type: 'user',
      text: text.trim(),
    }
    addMessage(userMessage)

    // Notify parent that user sent a message
    if (onMessageSent) {
      onMessageSent()
    }

    // Send to API and get response
    setIsLoading(true)
    try {
      const { response } = await sendMessage(text.trim(), userName)

      // Add coach response
      const coachMessage = {
        type: 'coach',
        text: response,
      }
      addMessage(coachMessage)
    } catch (err) {
      setError(err.message)
      // Add error message to chat
      const errorMessage = {
        type: 'system',
        text: 'Sorry, I had trouble responding. Please try again.',
      }
      addMessage(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [userName, isLoading, addMessage, onMessageSent])

  const clearChat = useCallback(() => {
    clearMessages()
    setError(null)
  }, [clearMessages])

  return {
    messages,
    isLoading,
    error,
    sendMessage: sendUserMessage,
    clearChat,
  }
}
