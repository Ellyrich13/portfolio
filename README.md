# Elliot Hammond — Portfolio

Personal portfolio site for Elliot Ashietey Hammond, an IT Infrastructure & Operations Manager based in Accra, Ghana, showcasing professional background alongside self-directed frontend development work.

**Live site:** https://ellyrich13.github.io/portfolio/

## Overview

Built to give recruiters and hiring managers a single place to see professional experience, technical skills, and project work — including live integration with the GitHub API and three deployed web applications built as part of an ongoing self-directed learning track in frontend development.

## Features

- Responsive layout across mobile, tablet, and desktop
- Light/dark mode toggle with persistent theming across all sections
- Scroll-triggered fade-in animations
- Career highlights image slideshow
- **Live GitHub API integration** — real-time star counts and last-updated timestamps pulled directly from `api.github.com` for each live project card (genuinely unmocked data fetching)
- **Contact form** — client-side validated (name, valid email, minimum message length) before sending live via Formspree
- Resume download
- Projects section linking out to two other deployed sibling projects
- **Automated tests** — form validation logic covered with Vitest
- **CI pipeline** — lint, test, and build run automatically on every push via GitHub Actions

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/react)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- [Formspree](https://formspree.io/)
- [GitHub REST API](https://docs.github.com/en/rest) — live repo stats
- Deployed via [GitHub Pages](https://pages.github.com/), CI via [GitHub Actions](https://github.com/features/actions)

## Project Structure
src/
├── components/ # Page sections (Hero, About, Skills, Projects, Gallery, Contact, Footer, etc.)
├── data/ # Typed content data (projects, skills, experience, gallery)
├── services/ # Live GitHub API integration
├── types/ # Shared TypeScript interfaces
├── utils/ # Shared form validation logic
├── App.tsx
└── main.tsx
Content is separated from presentation — each section component reads from a corresponding file in `data/`, typed against interfaces in `types/`, rather than hardcoding content inline.

## Getting Started

```bash
git clone https://github.com/Ellyrich13/portfolio.git
cd portfolio
npm install
npm run dev
```

## Testing

```bash
npm run test
```

## Deployment

```bash
npm run deploy
```

## Related Projects

- [CloudSecure](https://ellyrich13.github.io/cloudsecure/) — cybersecurity SaaS landing page with a mock sign-up flow
- [IT Operations Dashboard](https://ellyrich13.github.io/it-ops-dashboard/) — enterprise IT ops admin dashboard with mock auth and API mocking

## Contact

- Email: elliothammond13@gmail.com
- LinkedIn: [linkedin.com/in/elliot-hammond](https://linkedin.com/in/elliot-hammond)