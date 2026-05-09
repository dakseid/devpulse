'use client'
import { motion } from 'framer-motion'
import { Star, GitFork, BookOpen, Users } from 'lucide-react'
import { useGitHubUser, useGitHubRepos } from '@/hooks/useGitHub'
import StatCard from '@/components/ui/StatCard'
import { SkeletonStatsRow } from '@/components/ui/Skeleton'
import { stagger } from '@/lib/animations'

export default function StatsRow({ username }: { username: string }) {
  const { data: user,  isLoading: ul } = useGitHubUser(username)
  const { data: repos, isLoading: rl } = useGitHubRepos(username)

  if (ul || rl) return <SkeletonStatsRow />
  if (!user || !repos) return null

  const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0)
  const totalForks = repos.reduce((acc, r) => acc + r.forks_count, 0)

  const stats = [
    { icon: Star,     value: totalStars,        label: 'Total Stars'  },
    { icon: GitFork,  value: totalForks,         label: 'Total Forks'  },
    { icon: BookOpen, value: user.public_repos,  label: 'Public Repos' },
    { icon: Users,    value: user.followers,     label: 'Followers'    },
  ]

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {stats.map(s => <StatCard key={s.label} {...s} />)}
    </motion.div>
  )
}
