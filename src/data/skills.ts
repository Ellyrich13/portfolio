import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    title: 'Systems & Infrastructure',
    items: ['Windows Server', 'Active Directory', 'Linux', 'Hyper-V', 'VMware'],
  },
  {
    title: 'Databases',
    items: ['Oracle 11g/19c', 'MySQL', 'MS SQL Server'],
  },
  {
    title: 'Security & Networking',
    items: ['Cisco ASA', 'FortiGate', 'VPN', 'Identity & Access Management'],
  },
  {
    title: 'Tools & Scripting',
    items: ['PowerShell', 'Python (basic)', 'TeamViewer', 'AnyDesk', 'Microsoft 365'],
  },
  {
    title: 'Web Development (self-directed)',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'Git/GitHub'],
  },
  {
    title: 'Testing & APIs',
    items: ['Vitest', 'React Testing Library', 'REST APIs', 'Mock Service Worker'],
  },
]