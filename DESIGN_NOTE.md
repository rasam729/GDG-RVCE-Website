# GDG RVCE Design Note — Interface Unlocked UI Challenge

**Chapter:** Google Developer Groups on Campus · RV College of Engineering (Bengaluru)  
**Challenge:** Interface Unlocked – UI Design Challenge (Home, Events, Team)  
**Author:** Sameeksha  
**Date:** 28 November 2026  

---

## 1. Concept & Chosen Style Rationale

For the new **GDG RVCE** community web identity, we blended **Clean Modernism & Bento Grid Architecture** with **Playful Developer Micro-interactions** (including our signature Dino autopilot runner, tactile 3D hover physics, and live Google colour shifting):

- **Community-First, Developer-Centric:** A developer club website should inspire curiosity. Rather than a static brochure, every surface invites interaction with subtle tactile bounces (`btn-pop`, `card-rise`), floating syntax chips (`</>`, `{ }`), and dynamic countdown timers.
- **Bento Grid Hierarchy:** Modular card tiles keep dense information (domains, event recaps, speaker bios, social hubs) neat, structured, and easy to parse across all viewports.
- **Light & Dark Mode Harmony:** A persistent, smooth theme toggle switching between crisp neutral light mode and high-contrast OLED dark mode with glowing Google-accented borders.

---

## 2. Colour & Typography System

### Google Colour Palette (OKLCH Color Space)
We built the visual identity strictly around the official four Google brand colours, calibrated in modern `oklch` space to ensure AAA/AA contrast compliance against light and dark backdrops:

| Google Token | Hex Equivalent | Semantic Role in Interface |
|---|---|---|
| `--g-blue` (`oklch(0.60 0.19 259)`) | `#4285F4` | Primary brand actions, focus rings, lead highlights |
| `--g-red` (`oklch(0.60 0.21 27)`) | `#EA4335` | Accents, tag badges, secondary card variants |
| `--g-yellow` (`oklch(0.83 0.17 85)`) | `#FBBC04` | Event highlights, warm ambient glows, domain tags |
| `--g-green` (`oklch(0.62 0.15 150)`) | `#34A853` | Live indicators, success states, domain lead tags |

Text rendered on top of colored badges and cards is contrast-checked (white text on dark tones, dark text on bright tones) to satisfy WCAG AA/AAA guidelines.

### Typography
- **Display & Headings:** `Poppins` & `Google Sans` — warm, geometric, friendly, and authoritative.
- **Body & Controls:** System-optimized Sans-Serif (`Google Sans`, `Product Sans`, `Inter`, `system-ui`) for maximum legibility and zero font flash.
- **Accents & Code:** Monospace typography (`font-mono`) for tech chips, timestamps, terminal-inspired tags, and event countdowns.

---

## 3. Page Architecture & Design Effort

### Page 1: Home (`/`)
- **First Impression & Hero:** Tactile layered wordmark (`HeroTitle`), Google Developer Groups on Campus badge with live radar ping, primary CTAs ("Join us", "See events", "Meet the team"), and responsive metric stats.
- **Signature Feature (Dino Autopilot Runner):** A custom canvas implementation of the iconic Chrome Dino game running autonomously with smooth jumps and obstacle avoidance.
- **Featured Upcoming Event:** Prominent hero card with live countdown timer, venue tag, and direct registration action.
- **Our Domains Bento Grid:** Showcasing Machine Learning, Open-Source, CP, Research, Cloud, and Cybersecurity with numbered badges.
- **Recaps & Community Links:** Visual grid of recent events and direct links to Chapter portal, Instagram, LinkedIn, and Email.

### Page 2: Events (`/events`)
- **Search & Filter Suite:** Live search bar + pill-based multi-filter by Category (Workshop, Tech Talk, Showcase, Open Source) and Status (All, Upcoming, Past).
- **Featured Upcoming Card:** High-contrast gradient banner with dynamic countdown timer and full event meta.
- **Interactive Event Detail Modal (`EventDialog`):** Clicking any event opens an accessible dialog with date, time, venue, description, and direct registration link.
- **Empty State:** Friendly fallback when filters yield no matches with a 1-click "Clear filters" action.

### Page 3: Team (`/team`)
- **Category Filter Tabs:** Toggle between "All", "Organizers", and "Leads".
- **Dynamic Profile Cards:** Circular portraits with hover zoom, clear roles, descriptive bios, and direct LinkedIn & GitHub profile links.
- **Color Accent Rotation:** Algorithmic assignment of the four Google colours across member cards.

---

## 4. Adherence to GDG Brand Guidelines & Ground Rules

1. **Brand Identity:** Used the chapter name *"GDG on Campus RV College of Engineering"* consistently. The header uses the official geometric GDG bracket emblem with room to breathe.
2. **Community Spirit:** Expressly positioned as a student developer community site — footer includes the required disclaimer: *"A community site, not an official Google product."*
3. **Third-Party & Sample Content:** All names, bios, and portraits are mock sample data (using placeholder avatars and Picsum photography). No real personal information is exposed.
4. **No Tracking / Privacy-Respecting:** Zero tracking scripts, analytics cookies, or invasive trackers.
5. **Mobile-First & Responsive:** Responsive from 320px phone screens up to large desktop monitors.
6. **Accessibility & Reduced Motion:** Full `aria-label`, visible focus states (`:focus-visible`), semantic landmarks (`<main>`, `<header>`, `<footer>`), and `@media (prefers-reduced-motion: reduce)` overrides.
