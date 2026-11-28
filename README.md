# GDG RVCE — Official Community Website

[![Interface Unlocked](https://img.shields.io/badge/Interface%20Unlocked-UI%20Design%20Challenge-4285F4?style=for-the-badge&logo=google)](https://gdg.community.dev/gdg-on-campus-rv-college-of-engineering-bengaluru-india/)
[![Deployment Status](https://img.shields.io/badge/Deployment-Live%20on%20Vercel-34A853?style=for-the-badge&logo=vercel)](https://gdg-rvce-website-gold.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)

Official submission for the **Interface Unlocked – UI Design Challenge**, representing the digital identity for **Google Developer Groups on Campus · RV College of Engineering (GDG RVCE)**, Bengaluru.

- **Live Deployed Website:** [https://gdg-rvce-website-gold.vercel.app/](https://gdg-rvce-website-gold.vercel.app/)
- **GitHub Repository:** [https://github.com/rasam729/GDG-RVCE-Website](https://github.com/rasam729/GDG-RVCE-Website)
- **Official Design Note:** [`DESIGN_NOTE.md`](./DESIGN_NOTE.md) (Comprehensive design rationale, typography, and brand guideline adherence)

---

## Key Highlights & Interactive Features

### 1. Google Dinosaur Autopilot Runner
An homage to the iconic Google Chrome offline runner built directly in custom HTML5 Canvas:
- **Autopilot AI Engine:** Real-time distance and obstacle detection causing the dinosaur to calculate jump velocity and duck timing autonomously.
- **High-DPI Retina Rendering:** Dynamically samples `devicePixelRatio` to render crisp pixel-art sprites across all mobile and 4K displays.
- **Motion Accessibility:** Automatically pauses simulation under `prefers-reduced-motion: reduce`.

### 2. Calibrated Google Color System (OKLCH)
Built strictly around the official four Google brand colours, mathematically defined in perceptual OKLCH color space for optical uniformity and WCAG AA contrast compliance across both Light and Dark themes:
- **Google Blue:** `oklch(0.60 0.19 259)` (`#4285F4`) — Primary actions, focus rings, brand anchors.
- **Google Red:** `oklch(0.60 0.21 27)` (`#EA4335`) — Event badges, category accents.
- **Google Yellow:** `oklch(0.83 0.17 85)` (`#FBBC04`) — Warm glows, highlight metrics.
- **Google Green:** `oklch(0.62 0.15 150)` (`#34A853`) — Active status indicators, live timers.

### 3. Tactile Micro-Interactions & Physics
- **Spring Physics (`btn-pop` & `card-rise`):** Tactile cubic-bezier transitions for buttons and cards with colored ambient glow shadows.
- **Hero Typography:** Layered multi-colored wordmark with individual letter hover physics and depth drop-shadows.
- **Persistent Theme Switcher:** Instant, flash-free toggling between neutral clean light mode and deep OLED dark mode.

---

## Three Core Pages Architecture

### Home (`/`)
- **Hero & First Impression:** High-energy introduction with live status ping, layered wordmark, quick community stats, and primary calls to action.
- **Chrome Dino Canvas:** Embedded autonomous mini-game running above the fold.
- **Featured Upcoming Event:** Spotlight card with a live countdown timer and direct RSVP path.
- **Domains Bento Grid:** Structured overview of the 6 technical verticals: Machine Learning, Open-Source, CP, Research, Cloud, and Cybersecurity.
- **Recaps & Community Links:** Photo archive of past milestones and direct links to Chapter page, LinkedIn, Instagram, and Email.

### Events (`/events`)
- **Search & Multi-Filter Suite:** Real-time search across titles, summaries, and tags; filter pills by domain (Workshop, Tech Talk, Showcase, Open Source) and status (All, Upcoming, Past).
- **Interactive Event Detail Modal:** Dialog displaying comprehensive event details, timing, venue, map/mode tag, and RSVP link.
- **Zero-State Fallback:** Clean empty state with a single-click reset button.

### Team (`/team`)
- **Role Categorization:** Filterable tabs between Organizers and Technical Leads.
- **Profile Cards:** Interactive cards featuring profile images, official roles, bios, and direct GitHub and LinkedIn links.
- **Dynamic Color Accents:** Algorithmic Google color assignment for avatar rings and card accents.

---

## Brand Compliance & Quality Standards

- **Brand Guidelines:** Strictly follows the official GDG brand specifications. Features the official geometric logo placeholder with generous spacing.
- **Community Disclaimer:** Explicitly stated as a community site: *"A community site, not an official Google product."*
- **Privacy & Ground Rules:** Contains sample mock data only; zero personal contact details exposed; zero tracking cookies or analytics.
- **Mobile-First Responsiveness:** Thoroughly tested and responsive from 320px phone screens up to large monitors.
- **Accessibility:** Semantic HTML5 landmarks, visible focus rings, ARIA roles, and skip-to-content navigation.

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/rasam729/GDG-RVCE-Website.git
cd GDG-RVCE-Website

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

---

## Tech Stack & Open-Source Credits

- **Core:** React 19, TypeScript
- **Routing:** TanStack Router & Start
- **Styling:** Tailwind CSS v4, OKLCH Color Tokens
- **Icons:** Lucide React
- **Hosting:** Vercel Edge Network
- **Credits:** Placeholder portraits via Pravatar, event photography via Unsplash/Picsum, typography via Google Fonts (Poppins / Google Sans).
