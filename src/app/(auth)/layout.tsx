import React from 'react'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-page)] p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border border-[var(--border)]">
        {children}
      </div>
    </div>
  )
}
