'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { formatNumber } from '@/lib/utils'
import { fadeUp } from '@/lib/animations'
import type { LucideIcon } from 'lucide-react'

interface Props { icon: LucideIcon; value: number; label: string }

export default function StatCard({ icon: Icon, value, label }: Props) {
  const [displayed, setDisplayed] = useState(0)

  useEffect(() => {
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + increment, value)
      setDisplayed(Math.round(current))
      if (current >= value) clearInterval(timer)
    }, 1200 / steps)
    return () => clearInterval(timer)
  }, [value])

  return (
    <motion.div variants={fadeUp} className="card p-5 flex flex-col gap-2">
      <Icon size={18} className="text-brand" />
      <span className="text-text-primary text-2xl font-bold">
        {formatNumber(displayed)}
      </span>
      <span className="text-text-muted text-xs uppercase tracking-wider">{label}</span>
    </motion.div>
  )
}
