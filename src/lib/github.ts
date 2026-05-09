import type { GitHubEvent, GitHubRepo, GitHubUser } from '@/types/github'

const BASE = 'https://api.github.com'
const headers: HeadersInit = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
}
function handleError(status: number, context: string): never {
  if (status === 404) throw new Error('User not found')
  if (status === 403) throw new Error('GitHub API rate limit reached. Try again in 60 seconds.')
  throw new Error(`Failed to fetch ${context}`)
}
export async function getUser(username: string): Promise<GitHubUser> {
  const res = await fetch(`${BASE}/users/${username}`, { headers })
  if (!res.ok) handleError(res.status, 'user')
  return res.json()
}
export async function getRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(`${BASE}/users/${username}/repos?per_page=100&sort=stars&direction=desc`, { headers })
  if (!res.ok) handleError(res.status, 'repos')
  return res.json()
}
export async function getEvents(username: string): Promise<GitHubEvent[]> {
  const res = await fetch(`${BASE}/users/${username}/events/public?per_page=30`, { headers })
  if (!res.ok) handleError(res.status, 'events')
  return res.json()
}
