import type { Project } from '../types'

export const projects: Project[] = [
  {
    title: 'Professional Portfolio Website',
    description: 'This site — built to showcase my IT infrastructure and systems background to recruiters.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    status: 'Live',
    link: 'https://ellyrich13.github.io/portfolio/',
    repo: 'portfolio',
  },
  {
    title: 'IT Operations Management Dashboard',
    description: 'A frontend interface for IT support workflows — ticket management, asset inventory, and system alerts, drawing on real IT operations experience.',
    tech: ['React', 'TypeScript', 'Tailwind', 'React Router', 'Recharts'],
    status: 'Live',
    link: 'https://ellyrich13.github.io/it-ops-dashboard/',
    repo: 'it-ops-dashboard',
  },
  {
    title: 'CloudSecure — SaaS Landing Page',
    description: 'A marketing site for a fictional cybersecurity SaaS company, focused on responsive layout and polished UI.',
    tech: ['React', 'TypeScript', 'Tailwind', 'React Router'],
    status: 'Live',
    link: 'https://ellyrich13.github.io/cloudsecure/',
    repo: 'cloudsecure',
  },
  {
    title: 'Business Inventory Management System',
    description: 'A stock and sales tracking tool for small businesses — product management, supplier info, and reporting.',
    tech: ['React', 'TypeScript', 'Tailwind'],
    status: 'Planned',
    link: '#',
  },
  {
    title: 'E-commerce Application',
    description: 'A full shopping experience — product listings, cart, checkout, and authentication.',
    tech: ['React', 'TypeScript', 'Tailwind', 'API Integration'],
    status: 'Planned',
    link: '#',
  },
  {
    title: 'Healthcare Management Dashboard',
    description: 'A dashboard for patient records, appointment scheduling, and analytics, using fictional data only.',
    tech: ['React', 'TypeScript', 'Tailwind'],
    status: 'Planned',
    link: '#',
  },
]