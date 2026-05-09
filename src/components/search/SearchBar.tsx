'use client'
import { useState, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search, X, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useGitHubUser } from '@/hooks/useGitHub'

const SUGGESTIONS = ['torvalds', 'dan-abramov', 'sindresorhus', 'kentcdodds', 'wesbos']

interface Props { compact?: boolean }

export default function SearchBar({ compact = false }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentUser = searchParams.get('u') ?? ''
  const [input, setInput] = useState(currentUser)
  const inputRef = useRef<HTMLInputElement>(null)
  const { isFetching } = useGitHubUser(currentUser)

  function handleSearch(value: string) {
    const trimmed = value.trim().toLowerCase().replace(/^@/, '')
    if (!trimmed) return
    router.push(`/?u=${trimmed}`)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSearch(input)
  }

  return (
    <div className={cn('w-full', compact ? 'max-w-2xl' : 'max-w-xl')}>
      <div className="relative flex items-center">
        <div className="absolute left-4 text-text-muted pointer-events-none">
          <Search size={18} />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Enter a GitHub username..."
          className={cn(
            'w-full bg-surface-card border border-surface-border rounded-xl',
            'pl-11 pr-32 py-3.5 text-text-primary placeholder:text-text-muted',
            'focus:outline-none focus:border-brand transition-colors duration-200',
            'text-sm font-mono',
          )}
          aria-label="Search GitHub username"
        />
        {input && (
          <button
            onClick={() => { setInput(''); inputRef.current?.focus() }}
            className="absolute right-24 text-text-muted hover:text-text-primary transition-colors"
            aria-label="Clear input"
          >
            <X size={16} />
          </button>
        )}
        <button
          onClick={() => handleSearch(input)}
          disabled={!input.trim() || isFetching}
          className="absolute right-2 flex items-center gap-1.5 bg-brand hover:bg-brand-dark disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          aria-label="Search"
        >
          {isFetching ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
          Search
        </button>
      </div>

      {!compact && (
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <span className="text-text-muted text-xs">Try:</span>
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => { setInput(s); handleSearch(s) }}
              className="text-xs font-mono text-brand-light border border-surface-border hover:border-brand rounded-full px-3 py-1 transition-colors"
            >
              @{s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
