'use client'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { useGitHubRepos } from '@/hooks/useGitHub'
import RepoCard from '@/components/ui/RepoCard'
import { SkeletonRepoGrid } from '@/components/ui/Skeleton'
import ErrorState from '@/components/ui/ErrorState'
import { stagger } from '@/lib/animations'

export default function RepoGrid({ username }: { username: string }) {
  const { data: repos, isLoading, isError, error, refetch } = useGitHubRepos(username)

  if (isLoading) return <SkeletonRepoGrid />
  if (isError) return <ErrorState message={(error as Error).message} onRetry={refetch} />
  if (!repos) return null

  const top = repos.filter(r => !r.fork).slice(0, 6)

  return (
    <div>
      <h2 className="flex items-center gap-2 text-text-primary font-bold text-xl mb-4">
        <BookOpen size={18} className="text-brand" />
        Top Repositories
        <span className="text-text-muted text-sm font-normal ml-1">
          ({repos.filter(r => !r.fork).length} public)
        </span>
      </h2>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {top.map(repo => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </motion.div>
    </div>
  )
}
