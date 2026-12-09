import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'AI Voice Receptionist SaaS | Multi-Tenant Calling & Booking',
  description: 'AI-powered voice receptionist and automated appointment booking system for hospitals, real estate, and local businesses.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--text-1)] antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
