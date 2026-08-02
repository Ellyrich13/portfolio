# Elliot Hammond — Portfolio

Personal portfolio site for Elliot Ashietey Hammond, an IT Infrastructure & Operations Manager based in Accra, Ghana, showcasing professional background alongside self-directed frontend development work.

**Live site:** https://ellyrich13.github.io/portfolio/

## Overview

Built to give recruiters and hiring managers a single place to see professional experience, technical skills, and project work — including three live web applications built from scratch as part of an ongoing self-directed learning track in frontend development.

## Features

- Responsive layout across mobile, tablet, and desktop
- Light/dark mode toggle with persistent theming across all sections
- Scroll-triggered fade-in animations
- Career highlights image slideshow
- Contact form with live email delivery via Formspree
- Resume download
- Projects section with live status indicators, linking out to deployed sibling projects

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — build tooling
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Lucide React](https://lucide.dev/) — icons
- [Formspree](https://formspree.io/) — contact form backend
- Deployed via [GitHub Pages](https://pages.github.com/)

## Project Structure
src/
├── components/ # Page sections (Hero, About, Skills, Projects, etc.)
├── data/ # Typed content data (projects, skills, experience, gallery)
├── types/ # Shared TypeScript interfaces
├── App.tsx
└── main.tsx

Content is separated from presentation — each section component reads from a corresponding file in `data/`, typed against interfaces in `types/`, rather than hardcoding content inline.

## Getting Started

```bash
# Clone the repo
git clone https://github.com/Ellyrich13/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run the dev server
npm run dev
```

Open `http://localhost:5173/` to view it locally.

## Deployment

Deployed to GitHub Pages via the `gh-pages` package:

```bash
npm run deploy
```

## Related Projects

- [CloudSecure](https://ellyrich13.github.io/cloudsecure/) — cybersecurity SaaS landing page
- [IT Operations Dashboard](https://ellyrich13.github.io/it-ops-dashboard/) — enterprise IT ops admin dashboard

## Contact

- Email: elliothammond13@gmail.com
- LinkedIn: [linkedin.com/in/elliot-hammond](https://linkedin.com/in/elliot-hammond)