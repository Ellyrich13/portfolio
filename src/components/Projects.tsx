import { useState, useEffect } from 'react'
import { CheckCircle2, Clock, Circle, Star, RefreshCw } from 'lucide-react'
import { projects } from '../data/projects'
import { fetchRepoStats, formatRelativeDate, type RepoStats } from '../services/github'

const statusConfig = {
  Live: { icon: CheckCircle2, className: 'bg-teal-500/10 text-teal-600 dark:text-teal-400' },
  'In Progress': { icon: Clock, className: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400' },
  Planned: { icon: Circle, className: 'bg-slate-400/10 text-slate-500 dark:text-slate-400' },
}

function Projects() {
  const [stats, setStats] = useState<Record<string, RepoStats>>({})

  useEffect(() => {
    projects.forEach((proj) => {
      if (!proj.repo) return
      fetchRepoStats(proj.repo)
        .then((data) => setStats((prev) => ({ ...prev, [proj.repo!]: data })))
        .catch(() => {
          // Silently skip — GitHub's public API is rate-limited, so this
          // degrades gracefully to just not showing live stats for that card.
        })
    })
  }, [])

  return (
    <section id="projects" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Projects</h2>
        <div className="w-12 h-1 bg-teal-500 rounded-full mx-auto md:mx-0 mb-10" />
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj) => {
            const isLive = proj.status === 'Live'
            const { icon: StatusIcon, className } = statusConfig[proj.status]
            const CardTag = isLive ? 'a' : 'div'
            const repoStats = proj.repo ? stats[proj.repo] : undefined

            return (
              <CardTag
                key={proj.title}
                {...(isLive ? { href: proj.link, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`block bg-white dark:bg-slate-800 rounded-lg p-6 transition-colors border border-slate-200 dark:border-transparent ${
                  isLive ? 'hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer' : 'opacity-70 cursor-default'
                }`}
              >
                <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{proj.title}</h3>
                  <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full whitespace-nowrap ${className}`}>
                    <StatusIcon size={12} />
                    {proj.status}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{proj.description}</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-3">
                  {proj.tech.map((t) => (
                    <span key={t} className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs px-2 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                {repoStats && (
                  <div className="flex items-center justify-center md:justify-start gap-4 text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-700">
                    <span className="flex items-center gap-1">
                      <Star size={12} />
                      {repoStats.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <RefreshCw size={12} />
                      Updated {formatRelativeDate(repoStats.updatedAt)}
                    </span>
                  </div>
                )}
              </CardTag>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects