'use client'
import { Suspense, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Github, Zap } from 'lucide-react'
import SearchBar from '@/components/search/SearchBar'
import ProfileCard from '@/components/profile/ProfileCard'
import StatsRow from '@/components/profile/StatsRow'
import RepoGrid from '@/components/profile/RepoGrid'
import LanguageChart from '@/components/profile/LanguageChart'
import Heatmap from '@/components/profile/Heatmap'
import ActivityFeed from '@/components/profile/ActivityFeed'
import { fadeUp, stagger } from '@/lib/animations'

function HomeContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const username = searchParams.get('u') ?? ''

  useEffect(() => {
    if (!searchParams.get('u')) router.push('/?u=dakseid')
  }, []) // eslint-disable-line

  return (
    <div className="min-h-screen">
      {username ? (
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-16">
          <div className="flex justify-center mb-10">
            <Suspense><SearchBar compact /></Suspense>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={fadeUp}>
              <ProfileCard username={username} />
            </motion.div>
            <motion.div variants={fadeUp}>
              <StatsRow username={username} />
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RepoGrid username={username} />
              </div>
              <div>
                <LanguageChart username={username} />
              </div>
            </motion.div>
            <motion.div variants={fadeUp}>
              <Heatmap username={username} />
            </motion.div>

            <motion.div variants={fadeUp}>
              <ActivityFeed username={username} />
            </motion.div>
          </motion.div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6 max-w-xl"
          >
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-2 border border-surface-border rounded-full px-4 py-1.5 text-sm text-text-muted"
            >
              <Zap size={14} className="text-brand" />
              GitHub analytics, instantly
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl font-bold text-text-primary"
            >
              Dev<span className="text-gradient">Pulse</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-text-secondary text-lg">
              Enter any GitHub username to instantly see their profile,
              repositories, language breakdown, and activity.
            </motion.p>

            <motion.div variants={fadeUp} className="w-full flex justify-center">
              <Suspense><SearchBar /></Suspense>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex items-center gap-2 text-text-muted text-sm"
            >
              <Github size={14} />
              No login required · Public profiles only
            </motion.div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default function Home() {
  return <Suspense><HomeContent /></Suspense>
}
