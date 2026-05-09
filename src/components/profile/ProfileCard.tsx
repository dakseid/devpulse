'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Building2, Link2, Calendar, ExternalLink, Share2, Check } from 'lucide-react'
import { useGitHubUser } from '@/hooks/useGitHub'
import { SkeletonProfileCard } from '@/components/ui/Skeleton'
import ErrorState from '@/components/ui/ErrorState'
import { formatDate } from '@/lib/utils'
import { slideLeft } from '@/lib/animations'

export default function ProfileCard({ username }: { username: string }) {
  const { data: user, isLoading, isError, error, refetch } = useGitHubUser(username)
  const [copied, setCopied] = useState(false)

  async function handleShare() {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isLoading) return <SkeletonProfileCard />
  if (isError) return <ErrorState message={(error as Error).message} onRetry={refetch} />
  if (!user) return null

  return (
    <motion.div
      variants={slideLeft}
      initial="hidden"
      animate="visible"
      className="card p-6 flex flex-col md:flex-row gap-6"
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="relative w-24 h-24 md:w-28 md:h-28">
          <Image
            src={user.avatar_url}
            alt={`${user.login} avatar`}
            fill
            className="rounded-full object-cover ring-2 ring-brand ring-offset-2 ring-offset-surface-card"
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h1 className="text-text-primary text-2xl font-bold leading-tight">
              {user.name ?? user.login}
            </h1>
            <p className="text-brand-light font-mono text-sm mt-0.5">@{user.login}</p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-xs text-text-muted border border-surface-border hover:border-brand hover:text-brand-light rounded-full px-3 py-1.5 transition-colors"
              aria-label="Share profile"
            >
              {copied ? <Check size={12} /> : <Share2 size={12} />}
              {copied ? 'Copied!' : 'Share'}
            </button>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs bg-brand hover:bg-brand-dark text-white rounded-full px-3 py-1.5 transition-colors"
            >
              <ExternalLink size={12} /> View on GitHub
            </a>
          </div>
        </div>

        {user.bio && (
          <p className="text-text-secondary text-sm mt-3 leading-relaxed max-w-2xl">
            {user.bio}
          </p>
        )}

        {/* Meta row */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
          {user.location && (
            <span className="flex items-center gap-1.5 text-text-muted text-xs">
              <MapPin size={13} /> {user.location}
            </span>
          )}
          {user.company && (
            <span className="flex items-center gap-1.5 text-text-muted text-xs">
              <Building2 size={13} /> {user.company.replace(/^@/, '')}
            </span>
          )}
          {user.blog && (
            <a
              href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-brand-light text-xs hover:underline"
            >
              <Link2 size={13} /> {user.blog.replace(/^https?:\/\//, '')}
            </a>
          )}
          <span className="flex items-center gap-1.5 text-text-muted text-xs">
            <Calendar size={13} /> Joined {formatDate(user.created_at)}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
