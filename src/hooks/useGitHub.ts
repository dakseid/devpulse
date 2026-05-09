'use client'
import { useQuery } from '@tanstack/react-query'
import { getUser, getRepos, getEvents } from '@/lib/github'
import { getLanguageColor } from '@/lib/utils'
import type { GitHubUser, GitHubRepo, GitHubEvent, LanguageStat } from '@/types/github'

export const useGitHubUser  = (u: string) => useQuery<GitHubUser>({ queryKey:['user',u],  queryFn:()=>getUser(u),   enabled:!!u })
export const useGitHubRepos = (u: string) => useQuery<GitHubRepo[]>({ queryKey:['repos',u], queryFn:()=>getRepos(u),  enabled:!!u })
export const useGitHubEvents= (u: string) => useQuery<GitHubEvent[]>({ queryKey:['events',u],queryFn:()=>getEvents(u), enabled:!!u })

export function useLanguageStats(username: string): LanguageStat[] {
  const { data: repos } = useGitHubRepos(username)
  if (!repos) return []
  const counts: Record<string, number> = {}
  repos.filter(r => !r.fork && r.language).forEach(r => {
    counts[r.language!] = (counts[r.language!] ?? 0) + 1
  })
  const total = Object.values(counts).reduce((a, b) => a + b, 0)
  return Object.entries(counts)
    .sort(([,a],[,b]) => b - a).slice(0, 8)
    .map(([name, count]) => ({ name, count, percentage: Math.round(count / total * 100), color: getLanguageColor(name) }))
}
