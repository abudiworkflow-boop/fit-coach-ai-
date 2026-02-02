import React, { useState, useCallback } from 'react'
import { ChatContainer } from './components/Chat'
import { GamificationSidebar, LevelUpModal } from './components/Gamification'
import { WelcomeModal } from './components/Auth'
import { Header, MobileStatsSheet } from './components/Layout'
import { useUserData } from './hooks/useLocalStorage'
import { useChat } from './hooks/useChat'
import { useGamification } from './hooks/useGamification'
import { isWebhookConfigured } from './utils/api'

function App() {
  const { user, saveUser } = useUserData()
  const [showMobileStats, setShowMobileStats] = useState(false)

  // Gamification hook
  const {
    totalMessages,
    streakDays,
    totalXP,
    currentLevel,
    nextLevel,
    progressPercent,
    messagesToNext,
    levelUpData,
    dismissLevelUp,
    onMessageSent,
  } = useGamification()

  // Chat hook - pass gamification callback
  const {
    messages,
    isLoading,
    sendMessage,
  } = useChat(user?.name || '', onMessageSent)

  // Handle welcome form submission
  const handleWelcomeSubmit = useCallback((name, email) => {
    saveUser(name, email)
  }, [saveUser])

  // Show welcome modal if no user
  if (!user) {
    return <WelcomeModal onSubmit={handleWelcomeSubmit} />
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <Header
        userName={user.name}
        onShowStats={() => setShowMobileStats(true)}
        showStatsButton={true}
      />

      {/* Demo mode banner */}
      {!isWebhookConfigured() && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2">
          <p className="text-xs text-amber-400 text-center">
            Demo Mode: Responses are simulated. Configure VITE_WEBHOOK_URL in .env to connect to n8n.
          </p>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat area */}
        <main className="flex-1 min-w-0">
          <ChatContainer
            messages={messages}
            isLoading={isLoading}
            onSendMessage={sendMessage}
            userName={user.name}
          />
        </main>

        {/* Gamification sidebar (desktop only) */}
        <aside className="hidden lg:block w-80">
          <GamificationSidebar
            currentLevel={currentLevel}
            nextLevel={nextLevel}
            progressPercent={progressPercent}
            messagesToNext={messagesToNext}
            totalMessages={totalMessages}
            streakDays={streakDays}
            totalXP={totalXP}
            userName={user.name}
          />
        </aside>
      </div>

      {/* Mobile stats sheet */}
      <MobileStatsSheet
        isOpen={showMobileStats}
        onClose={() => setShowMobileStats(false)}
        currentLevel={currentLevel}
        nextLevel={nextLevel}
        progressPercent={progressPercent}
        messagesToNext={messagesToNext}
        totalMessages={totalMessages}
        streakDays={streakDays}
        totalXP={totalXP}
        userName={user.name}
      />

      {/* Level up modal */}
      {levelUpData && (
        <LevelUpModal levelData={levelUpData} onDismiss={dismissLevelUp} />
      )}
    </div>
  )
}

export default App
