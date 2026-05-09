'use client'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'
import { useLanguageStats } from '@/hooks/useGitHub'
import { SkeletonChart } from '@/components/ui/Skeleton'
import { fadeIn } from '@/lib/animations'

type TooltipPoint = { payload: { name: string; percentage: number } }
type TooltipProps = { active?: boolean; payload?: TooltipPoint[] }

function CustomTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-surface-card border border-surface-border rounded-lg px-3 py-2 text-xs">
      <span className="text-text-primary font-medium">{d.name}</span>
      <span className="text-text-muted ml-2">{d.percentage}%</span>
    </div>
  )
}

export default function LanguageChart({ username }: { username: string }) {
  const stats = useLanguageStats(username)

  if (!stats.length) return <SkeletonChart />

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="card p-6"
    >
      <h2 className="flex items-center gap-2 text-text-primary font-bold text-xl mb-6">
        <Code2 size={18} className="text-brand" />
        Languages
      </h2>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={stats}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="percentage"
            animationBegin={0}
            animationDuration={800}
          >
            {stats.map((s, i) => (
              <Cell key={i} fill={s.color} opacity={0.9} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="space-y-2 mt-2">
        {stats.map(s => (
          <div key={s.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span className="text-text-secondary font-mono">{s.name}</span>
            </div>
            <span className="text-text-muted">{s.percentage}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
