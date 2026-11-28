# 🌐 GDG RVCE — Official Community Website

[![Interface Unlocked](https://img.shields.io/badge/Interface%20Unlocked-UI%20Design%20Challenge-4285F4?style=for-the-badge&logo=google)](https://gdg.community.dev/gdg-on-campus-rv-college-of-engineering-bengaluru-india/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)

> Submission for the **Interface Unlocked – UI Design Challenge**  
> **Chapter:** Google Developer Groups on Campus · RV College of Engineering, Bengaluru  
> **Live Deployed Website:** *[Deploy link instructions below or see deployed preview]*  
> **Repository:** [https://github.com/rasam729/GDG-RVCE-Website](https://github.com/rasam729/GDG-RVCE-Website)  
> **Design Note:** See [`DESIGN_NOTE.md`](./DESIGN_NOTE.md) for full design rationale and brand compliance.

---

## 📱 Three Key Pages Designed

### 1. 🏠 Home Page (`/`)
- **Hero & First Impression:** Layered Google-colored wordmark with interactive hover physics, radar status badge, and quick stats.
- **Dino Autopilot Runner:** Signature canvas mini-game running the iconic Chrome Dino with auto-jump obstacle avoidance.
- **Featured Event:** Spotlight card with live countdown timer and direct chapter RSVP.
- **Our Domains:** Bento-grid breakdown of ML, Open-Source, CP, Research, Cloud, and Cybersecurity.
- **Recaps & Community Links:** Visual archive of recent club milestones, photo moments, and quick social links.

### 2. 📅 Events Page (`/events`)
- **Search & Category Filters:** Live fuzzy search across titles, tags, and blurbs; filter pills by topic (Workshop, Tech Talk, Showcase, Open Source) and status (Upcoming vs Past).
- **Interactive Event Detail Modal:** Accessible modal view with complete schedule, venue/online details, countdown, and registration links.
- **Zero-State Fallback:** Friendly empty-state UI with one-click filter reset.

### 3. 👥 Team Page (`/team`)
- **Organizers & Leads Breakdown:** Interactive category tabs to filter across leadership and technical leads.
- **Profile Cards:** Interactive cards featuring profile pictures, role tags, bios, and direct GitHub/LinkedIn channels.
- **Google Color Rotation:** Harmonious distribution of brand colors across all member cards.

---

## 🎨 GDG Brand Compliance & Quality Checklist

- [x] **Four Google Colours:** Strict use of Google Blue (`#4285F4`), Red (`#EA4335`), Yellow (`#FBBC04`), and Green (`#34A853`) in `oklch` color tokens with AAA/AA contrast.
- [x] **Official GDG Logo:** Embedded geometric GDG logo emblem with ample breathing room.
- [x] **Community Tone:** Friendly, open, developer-focused; explicit disclaimer included: *"A community site, not an official Google product."*
- [x] **Sample Mock Data:** Zero personal phone numbers or private data exposed; all speaker/team bios use placeholder avatars and mock copy.
- [x] **Zero Tracking:** Strictly privacy-respecting (no third-party tracking scripts, cookies, or analytics).
- [x] **Mobile-Responsive:** Optimized for all screen sizes from 320px mobile phones to widescreen monitors.
- [x] **Dark / Light Mode:** Persistent theme toggle with seamless background and typography contrast transition.
- [x] **Accessible:** ARIA timer attributes, skip-to-content anchor, visible focus rings, and `prefers-reduced-motion` support.

---

## 🚀 How to Deploy in 2 Minutes (Live Website Link)

You can deploy this repository to **Vercel** or **Cloudflare Pages** or **Netlify** with zero configuration:

### Option A: Deploy to Vercel (Recommended & Easiest)
1. Go to [https://vercel.com/new](https://vercel.com/new) and log in with your GitHub account.
2. Select **Import Git Repository** and choose `rasam729/GDG-RVCE-Website`.
3. Framework Preset: **Vite** or **Other** (Vercel automatically detects the project).
4. Click **Deploy**.
5. Your live URL will be ready in under 60 seconds (e.g. `https://gdg-rvce-website.vercel.app`)!

### Option B: Deploy to Cloudflare Pages
1. Go to the [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
2. Select `rasam729/GDG-RVCE-Website`.
3. Build command: `npm run build`
4. Output directory: `.output/public` or `dist`
5. Click **Save and Deploy**.

### Option C: Deploy to Netlify
1. Go to [https://app.netlify.com/start](https://app.netlify.com/start) and connect GitHub.
2. Pick `rasam729/GDG-RVCE-Website`.
3. Build command: `npm run build`
4. Click **Deploy Site**.

---

## 💻 Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/rasam729/GDG-RVCE-Website.git
cd GDG-RVCE-Website

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Open in browser
# http://localhost:3000 (or the port indicated in your terminal)
```

---

## 🛠️ Tech Stack & Credits

- **Framework:** React 19, TypeScript
- **Routing:** TanStack Router & Start
- **Styling:** Tailwind CSS v4 with custom OKLCH color design system
- **Icons:** Lucide React
- **Animation:** CSS keyframes & micro-interaction utilities with reduced-motion support
- **Credits:**
  - Avatars: Pravatar placeholders
  - Event Imagery: Unsplash / Picsum
  - Fonts: Poppins & Google Sans / system fonts
