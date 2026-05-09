export interface GitHubUser {
  login: string; avatar_url: string; name: string | null; bio: string | null;
  location: string | null; company: string | null; blog: string | null;
  html_url: string; public_repos: number; followers: number; following: number;
  created_at: string; updated_at: string;
}
export interface GitHubRepo {
  id: number; name: string; full_name: string; description: string | null;
  html_url: string; language: string | null; stargazers_count: number;
  forks_count: number; updated_at: string; topics: string[]; fork: boolean; homepage: string | null;
}
export interface GitHubEvent {
  id: string; type: string; created_at: string;
  repo: { name: string; url: string };
  payload: Record<string, unknown>;
}
export interface LanguageStat { name: string; count: number; percentage: number; color: string }
