'use client'
import { motion } from 'framer-motion'
import { Star, GitFork, ExternalLink } from 'lucide-react'
import { fadeUp } from '@/lib/animations'
import { formatNumber, getLanguageColor } from '@/lib/utils'
import type { GitHubRepo } from '@/types/github'

export default function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <motion.a
      variants={fadeUp}
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="card p-5 flex flex-col gap-3 group cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-text-primary font-mono text-sm font-medium group-hover:text-brand-light transition-colors truncate">
          {repo.name}
        </span>
        <ExternalLink
          size={14}
          className="text-text-muted flex-shrink-0 mt-0.5 group-hover:text-brand-light transition-colors"
        />
      </div>

      {/* Description */}
      {repo.description && (
        <p className="text-text-secondary text-xs leading-relaxed line-clamp-2 flex-1">
          {repo.description}
        </p>
      )}

      {/* Topics */}
      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 3).map(t => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 bg-brand-lighter text-brand rounded-full font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1">
        {repo.language ? (
          <span className="flex items-center gap-1.5 text-text-muted text-xs">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: getLanguageColor(repo.language) }}
            />
            {repo.language}
          </span>
        ) : <span />}
        <div className="flex items-center gap-3 text-text-muted text-xs">
          <span className="flex items-center gap-1">
            <Star size={12} /> {formatNumber(repo.stargazers_count)}
          </span>
          <span className="flex items-center gap-1">
            <GitFork size={12} /> {formatNumber(repo.forks_count)}
          </span>
        </div>
      </div>
    </motion.a>
  )
}
