import { cn } from '@/lib/utils'

interface Props { label: string; className?: string }

export default function Tag({ label, className }: Props) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-muted text-text-secondary border border-surface-border',
      className
    )}>
      {label}
    </span>
  )
}
