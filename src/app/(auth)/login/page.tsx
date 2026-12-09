import React from 'react'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-1)]">Sign In</h1>
        <p className="mt-1 text-sm text-[var(--text-2)]">
          Welcome back to AI Voice Receptionist
        </p>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-1)]">Email address</label>
          <input
            type="email"
            placeholder="name@company.com"
            className="mt-1 w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--teal-600)] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--text-1)]">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="mt-1 w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--teal-600)] focus:outline-none"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-[var(--teal-600)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--teal-700)] transition"
        >
          Sign In
        </button>
      </form>

      <div className="text-center text-sm text-[var(--text-2)]">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="font-medium text-[var(--teal-600)] hover:underline">
          Sign up
        </Link>
      </div>
    </div>
  )
}
