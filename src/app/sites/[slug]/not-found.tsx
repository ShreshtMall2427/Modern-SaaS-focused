import Link from 'next/link'

export default function SiteNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold text-[var(--text-1)]">Business Site Not Found</h1>
      <p className="mt-2 text-[var(--text-2)]">This tenant site does not exist.</p>
      <Link href="/" className="mt-4 text-[var(--teal-600)] underline">
        Return Home
      </Link>
    </div>
  )
}
