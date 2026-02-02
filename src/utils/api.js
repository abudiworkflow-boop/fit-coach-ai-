// Webhook URL from environment variable
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || ''

/**
 * Send a message to the fitness coach via n8n webhook
 * @param {string} message - The user's message
 * @param {string} userName - The user's name
 * @returns {Promise<{response: string}>}
 */
export async function sendMessage(message, userName) {
  if (!WEBHOOK_URL) {
    // Demo mode: return simulated responses when no webhook is configured
    return simulateResponse(message, userName)
  }

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        userName,
      }),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return { response: data.response || data.message || 'I received your message!' }
  } catch (error) {
    console.error('Error sending message:', error)
    throw new Error('Failed to connect to the fitness coach. Please try again.')
  }
}

/**
 * Simulate AI responses for demo mode when no webhook is configured
 */
function simulateResponse(message, userName) {
  return new Promise((resolve) => {
    // Simulate network delay
    const delay = 1000 + Math.random() * 1500

    const responses = [
      `Great question, ${userName}! For that, I'd recommend starting with proper form and gradually increasing intensity. Consistency is key!`,
      `${userName}, that's a fantastic goal! Let's break it down into smaller milestones. What's your current fitness level?`,
      `I love your enthusiasm, ${userName}! Remember, progress takes time. Focus on small improvements each week.`,
      `${userName}, nutrition plays a huge role here. Are you tracking your protein intake? Aim for about 0.8-1g per pound of body weight.`,
      `That's a common challenge, ${userName}. Try incorporating active recovery days and make sure you're getting 7-9 hours of sleep.`,
      `Excellent approach, ${userName}! Compound exercises like squats, deadlifts, and bench press will give you the most bang for your buck.`,
      `${userName}, staying motivated is about finding your 'why'. What drives you to improve your fitness?`,
      `Recovery is just as important as training, ${userName}. How are your stress levels and sleep quality?`,
    ]

    const randomResponse = responses[Math.floor(Math.random() * responses.length)]

    setTimeout(() => {
      resolve({ response: randomResponse })
    }, delay)
  })
}

/**
 * Check if webhook is configured
 */
export function isWebhookConfigured() {
  return Boolean(WEBHOOK_URL)
}
