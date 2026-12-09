import React from 'react'
import Link from 'next/link'

export default function SignupPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-1)]">Create Account</h1>
        <p className="mt-1 text-sm text-[var(--text-2)]">
          Get started with your AI Voice Receptionist SaaS
        </p>
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-1)]">Business Name</label>
          <input
            type="text"
            placeholder="Apex Healthcare or Metro Realty"
            className="mt-1 w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--teal-600)] focus:outline-none"
          />
        </div>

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
          Create Account
        </button>
      </form>

      <div className="text-center text-sm text-[var(--text-2)]">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-[var(--teal-600)] hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  )
}
