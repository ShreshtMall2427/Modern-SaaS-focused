export interface Business {
  id: string
  userId: string
  name: string
  slug: string
  industry?: string
  phone?: string
  createdAt?: string
}

export interface Appointment {
  id: string
  businessId: string
  customerName: string
  customerPhone: string
  customerEmail?: string
  scheduledAt: string
  status: 'pending' | 'confirmed' | 'cancelled'
  notes?: string
  createdAt?: string
}

export interface VoiceSessionState {
  isConnected: boolean
  isConnecting: boolean
  isSpeaking: boolean
  error: string | null
}