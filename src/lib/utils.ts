import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm'
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'k'
  return n.toString()
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', { year:'numeric', month:'short', day:'numeric' })
}

export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins  = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)
  if (mins < 60)  return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 30)  return `${days}d ago`
  return formatDate(dateStr)
}

export function getLanguageColor(lang: string | null): string {
  const map: Record<string, string> = {
    TypeScript:'#3178C6', JavaScript:'#F7DF1E', Python:'#3572A5',
    CSS:'#563D7C', HTML:'#E34C26', Rust:'#DEA584', Go:'#00ADD8',
    Java:'#B07219', 'C++':'#F34B7D', Shell:'#89E051', Ruby:'#CC342D',
    Swift:'#FA7343', Kotlin:'#7F52FF', Vue:'#41B883',
  }
  return map[lang ?? ''] ?? '#6B7280'
}
