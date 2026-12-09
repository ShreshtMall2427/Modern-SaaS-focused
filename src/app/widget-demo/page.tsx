import React from 'react'
import Link from 'next/link'

export default function WidgetDemoPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] p-8">
      <div className="max-w-2xl mx-auto rounded-2xl bg-white p-8 border border-[var(--border)] shadow-sm">
        <h1 className="text-2xl font-bold text-[var(--teal-900)]">Widget Integration Preview</h1>
        <p className="mt-2 text-sm text-[var(--text-2)]">
          This page demonstrates how the embeddable voice receptionist widget loads on external tenant websites.
        </p>

        <div className="mt-6 rounded-xl bg-slate-900 p-4 text-xs font-mono text-emerald-400 overflow-x-auto">
          <code>
            {`<script\n  src="${process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com'}/widget.js"\n  data-business-id="your-business-id"\n  async>\n</script>`}
          </code>
        </div>

        <div className="mt-8 flex gap-4">
          <Link
            href="/"
            className="rounded-lg bg-[var(--teal-600)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--teal-700)] transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
