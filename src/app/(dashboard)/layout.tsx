import React from 'react'
import Link from 'next/link'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      <header className="border-b border-[var(--border)] bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-[var(--teal-700)]">
            AI Receptionist
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-[var(--text-2)]">Multi-Tenant Console</span>
          </div>
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  )
}
