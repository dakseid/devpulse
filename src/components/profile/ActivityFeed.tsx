'use client'
import { motion } from 'framer-motion'
import { Zap, GitCommit, Star, GitFork, BookOpen } from 'lucide-react'
import { useGitHubEvents } from '@/hooks/useGitHub'
import { Skeleton } from '@/components/ui/Skeleton'
import { fadeUp, stagger } from '@/lib/animations'
import { timeAgo } from '@/lib/utils'
import type { GitHubEvent } from '@/types/github'

type EventPayload = {
  commits?: Array<unknown>
  ref_type?: string
  action?: string
}

function asEventPayload(value: unknown): EventPayload {
  if (!value || typeof value !== 'object') return {}
  const record = value as Record<string, unknown>
  return {
    commits: Array.isArray(record.commits) ? record.commits : undefined,
    ref_type: typeof record.ref_type === 'string' ? record.ref_type : undefined,
    action: typeof record.action === 'string' ? record.action : undefined,
  }
}

function getEventIcon(type: string) {
  switch (type) {
    case 'PushEvent':   return <GitCommit size={14} className="text-brand" />
    case 'WatchEvent':  return <Star size={14} className="text-amber-400" />
    case 'ForkEvent':   return <GitFork size={14} className="text-blue-400" />
    case 'CreateEvent': return <BookOpen size={14} className="text-green-400" />
    default:            return <Zap size={14} className="text-text-muted" />
  }
}

function describeEvent(e: GitHubEvent): string {
  const repo = e.repo.name
  const payload = asEventPayload(e.payload)
  switch (e.type) {
    case 'PushEvent': {
      const commits = payload.commits?.length ?? 1
      return `Pushed ${commits} commit${commits !== 1 ? 's' : ''} to ${repo}`
    }
    case 'WatchEvent':  return `Starred ${repo}`
    case 'ForkEvent':   return `Forked ${repo}`
    case 'CreateEvent': {
      const ref = payload.ref_type ?? 'repository'
      return `Created ${ref} in ${repo}`
    }
    case 'IssuesEvent': {
      const action = payload.action ?? 'opened'
      return `${action} an issue in ${repo}`
    }
    case 'PullRequestEvent': {
      const action = payload.action ?? 'opened'
      return `${action} a pull request in ${repo}`
    }
    default: return `Activity in ${repo}`
  }
}

export default function ActivityFeed({ username }: { username: string }) {
  const { data: events, isLoading } = useGitHubEvents(username)

  if (isLoading) {
    return (
      <div className="card p-6 space-y-4">
        <Skeleton className="h-5 w-36" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="w-7 h-7 rounded-full" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/4" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  const feed = (events ?? []).slice(0, 8)
  if (!feed.length) return null

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="card p-6"
    >
      <h2 className="flex items-center gap-2 text-text-primary font-bold text-xl mb-6">
        <Zap size={18} className="text-brand" />
        Recent Activity
      </h2>
      <div className="space-y-4">
        {feed.map(e => (
          <motion.div key={e.id} variants={fadeUp} className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-surface-muted flex items-center justify-center flex-shrink-0 mt-0.5">
              {getEventIcon(e.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-text-secondary text-sm leading-snug">
                {describeEvent(e)}
              </p>
              <span className="text-text-muted text-xs mt-0.5 block">
                {timeAgo(e.created_at)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
