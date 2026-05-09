import Link from 'next/link'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <p className="text-brand font-mono text-sm mb-4">404</p>
      <h1 className="text-text-primary text-4xl font-bold mb-3">Page not found</h1>
      <p className="text-text-secondary mb-8 max-w-sm">
        This page does not exist. Head back to search GitHub profiles.
      </p>
      <Link
        href="/"
        className="flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-medium px-6 py-2.5 rounded-full transition-colors"
      >
        <Home size={16} /> Back to DevPulse
      </Link>
    </div>
  )
}
