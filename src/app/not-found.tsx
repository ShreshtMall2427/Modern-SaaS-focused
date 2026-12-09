import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-6xl font-extrabold text-[var(--teal-600)]">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-[var(--text-1)]">Page Not Found</h2>
      <p className="mt-2 text-[var(--text-2)] max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[var(--teal-600)] px-5 py-2.5 text-white font-medium hover:bg-[var(--teal-700)] transition"
      >
        Back to Home
      </Link>
    </div>
  )
}