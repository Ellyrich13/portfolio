export interface RepoStats {
  stars: number
  updatedAt: string
}

export async function fetchRepoStats(repoName: string): Promise<RepoStats> {
  const res = await fetch(`https://api.github.com/repos/Ellyrich13/${repoName}`)
  if (!res.ok) throw new Error(`Failed to fetch stats for ${repoName}`)
  const data = await res.json()
  return {
    stars: data.stargazers_count,
    updatedAt: data.updated_at,
  }
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'today'
  if (diffDays === 1) return 'yesterday'
  if (diffDays < 30) return `${diffDays} days ago`
  const diffMonths = Math.floor(diffDays / 30)
  if (diffMonths < 12) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`
  const diffYears = Math.floor(diffMonths / 12)
  return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`
}