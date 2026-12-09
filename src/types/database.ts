export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      businesses: {
        Row: {
          id: string
          user_id: string
          name: string
          slug: string
          industry: string | null
          phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          slug: string
          industry?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          slug?: string
          industry?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      appointments: {
        Row: {
          id: string
          business_id: string
          customer_name: string
          customer_phone: string
          customer_email: string | null
          status: 'pending' | 'confirmed' | 'cancelled'
          scheduled_at: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          business_id: string
          customer_name: string
          customer_phone: string
          customer_email?: string | null
          status?: 'pending' | 'confirmed' | 'cancelled'
          scheduled_at: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          business_id?: string
          customer_name?: string
          customer_phone?: string
          customer_email?: string | null
          status?: 'pending' | 'confirmed' | 'cancelled'
          scheduled_at?: string
          notes?: string | null
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
  }
}