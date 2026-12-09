'use client'

import { useState, useCallback } from 'react'

export interface RealtimeVoiceHook {
  isConnected: boolean
  isConnecting: boolean
  isSpeaking: boolean
  error: string | null
  startSession: () => Promise<void>
  endSession: () => void
}

export function useRealtimeVoice(): RealtimeVoiceHook {
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const startSession = useCallback(async () => {
    try {
      setIsConnecting(true)
      setError(null)
      // Realtime session handshake placeholder
      setIsConnected(true)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to connect voice session'
      setError(message)
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const endSession = useCallback(() => {
    setIsConnected(false)
    setIsSpeaking(false)
  }, [])

  return {
    isConnected,
    isConnecting,
    isSpeaking,
    error,
    startSession,
    endSession,
  }
}

export default useRealtimeVoice