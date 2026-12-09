import React from 'react'
import Link from 'next/link'

interface SitePageProps {
  params: {
    slug: string
  }
}

export default function TenantSitePage({ params }: SitePageProps) {
  const { slug } = params

  return (
    <div className="min-h-screen bg-[var(--bg-page)] p-8">
      <div className="max-w-3xl mx-auto rounded-3xl bg-white p-8 border border-[var(--border)] shadow-md">
        <div className="inline-block rounded-full bg-[var(--teal-100)] px-3 py-1 text-xs font-semibold text-[var(--teal-800)] mb-3">
          Tenant Portal
        </div>
        <h1 className="text-3xl font-extrabold text-[var(--teal-900)] capitalize">
          {slug.replace(/-/g, ' ')}
        </h1>
        <p className="mt-2 text-sm text-[var(--text-2)]">
          Welcome to the dedicated portal for this tenant. The AI receptionist is online and ready to accept calls.
        </p>

        <div className="mt-8 rounded-2xl bg-[var(--bg-page)] p-6 border border-[var(--border)] flex items-center justify-between">
          <div>
            <h3 className="font-bold text-[var(--teal-900)]">AI Phone Receptionist</h3>
            <p className="text-xs text-[var(--text-3)] mt-0.5">Status: Ready to receive inbound customer calls</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Online
          </span>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="text-sm text-[var(--teal-600)] hover:underline"
          >
            ← Return to SaaS Directory
          </Link>
        </div>
      </div>
    </div>
  )
}
