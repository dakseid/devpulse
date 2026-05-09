'use client'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'
import { useGitHubEvents } from '@/hooks/useGitHub'
import { Skeleton } from '@/components/ui/Skeleton'
import { fadeIn } from '@/lib/animations'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function getCellColor(count: number): string {
  if (count === 0) return '#1A1A27'
  if (count <= 2)  return 'rgba(37,99,235,0.25)'
  if (count <= 5)  return 'rgba(37,99,235,0.50)'
  if (count <= 9)  return 'rgba(37,99,235,0.75)'
  return '#2563EB'
}

export default function Heatmap({ username }: { username: string }) {
  const { data: events, isLoading } = useGitHubEvents(username)

  const activityMap = useMemo(() => {
    const map: Record<string, number> = {}
    if (!events) return map
    events.forEach(e => {
      const date = e.created_at.split('T')[0]
      map[date] = (map[date] ?? 0) + 1
    })
    return map
  }, [events])

  const weeks = useMemo(() => {
    const today = new Date()
    const start = new Date(today)
    start.setDate(today.getDate() - 364)
    start.setDate(start.getDate() - start.getDay())

    const weeks: Array<Array<{ date: string; count: number }>> = []
    const cursor = new Date(start)

    for (let w = 0; w < 53; w++) {
      const week: Array<{ date: string; count: number }> = []
      for (let d = 0; d < 7; d++) {
        const dateStr = cursor.toISOString().split('T')[0]
        week.push({ date: dateStr, count: activityMap[dateStr] ?? 0 })
        cursor.setDate(cursor.getDate() + 1)
      }
      weeks.push(week)
    }
    return weeks
  }, [activityMap])

  const monthLabels = useMemo(() => {
    return weeks.map((week, i) => {
      const month = new Date(week[0].date).getMonth()
      const prevMonth = i > 0 ? new Date(weeks[i - 1][0].date).getMonth() : -1
      return month !== prevMonth ? MONTHS[month] : ''
    })
  }, [weeks])

  if (isLoading) {
    return (
      <div className="card p-6">
        <Skeleton className="h-5 w-48 mb-4" />
        <Skeleton className="h-28 w-full" />
      </div>
    )
  }

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="card p-6"
    >
      <h2 className="flex items-center gap-2 text-text-primary font-bold text-xl mb-6">
        <Activity size={18} className="text-brand" />
        Activity
        <span className="text-text-muted text-sm font-normal">(last 12 months)</span>
      </h2>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-max">
          {/* Month labels */}
          <div className="flex gap-[3px] mb-1 ml-8">
            {monthLabels.map((label, i) => (
              <div
                key={i}
                className="text-[9px] text-text-muted font-mono"
                style={{ width: '11px', minWidth: '11px' }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="flex gap-[3px]">
            {/* Day labels */}
            <div className="flex flex-col gap-[3px] mr-1">
              {DAYS.map((d, i) => (
                <div
                  key={d}
                  className="text-[9px] text-text-muted font-mono flex items-center"
                  style={{ height: '11px', visibility: i % 2 === 0 ? 'hidden' : 'visible' }}
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Weeks */}
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map(day => (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.count} event${day.count !== 1 ? 's' : ''}`}
                    className="rounded-sm cursor-default hover:ring-1 hover:ring-brand hover:ring-offset-1 hover:ring-offset-surface-card transition-colors"
                    style={{
                      width: '11px',
                      height: '11px',
                      backgroundColor: getCellColor(day.count),
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-1.5 mt-3 justify-end">
            <span className="text-text-muted text-[10px]">Less</span>
            {[0, 2, 5, 8, 12].map(v => (
              <div
                key={v}
                className="rounded-sm"
                style={{ width: '11px', height: '11px', backgroundColor: getCellColor(v) }}
              />
            ))}
            <span className="text-text-muted text-[10px]">More</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
