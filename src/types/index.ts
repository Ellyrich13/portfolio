export interface Project {
  title: string
  description: string
  tech: string[]
  status: 'Live' | 'In Progress' | 'Planned'
  link: string
  repo?: string
}

export interface Job {
  role: string
  company: string
  location: string
  period: string
  points: string[]
}

export interface SkillCategory {
  title: string
  items: string[]
}