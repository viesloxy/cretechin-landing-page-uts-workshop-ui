# CreTechin Landing Page

<p align="left">
  <img src="./src/assets/images/Logo%20CreTechin%20With%20Teks.png" alt="CreTechin Logo" width="180">
</p>

Landing page for **CreTechin**, an EdTech platform bridging academic theory and industry needs through three pillars: **Creative**, **Technology**, and **Business**. Built with Next.js 14, TypeScript, and Tailwind CSS, with a focus on performance, responsiveness, and smooth micro-interactions.

### Preview

<p align="left">
  <img src="./web-preview.jpeg" alt="Web Preview" width="900">
</p>

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Design System](#design-system)
- [Project Structure](#project-structure)
- [Page Sections](#page-sections)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)

---

## Tech Stack

| Layer        | Tools                              |
| ------------ | ---------------------------------- |
| Framework    | Next.js 14 (App Router)            |
| Language     | TypeScript                         |
| Styling      | Tailwind CSS, PostCSS              |
| Animation    | Framer Motion                      |
| Font         | Inter (Google Fonts)               |
| Utilities    | `clsx`, `tailwind-merge`, CVA      |

## Design System

- **Color palette**: background `#000`, foreground white, accent yellow `#FFFF00`
- **Typography**: Inter font family (400 / 500 / 600 / 700)
- **Components**: reusable UI primitives (`Button`, `Avatar`, `Tag`, `FeatureCard`) with variant patterns via `class-variance-authority`
- **Motion**: enter/exit transitions on scroll using Framer Motion's `viewport` triggers

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── assets/
│   └── images/
├── components/
│   ├── Avatar.tsx
│   ├── Button.tsx
│   ├── FeatureCard.tsx
│   └── Tag.tsx
└── sections/
    ├── Beranda.tsx
    ├── CallToAction.tsx
    ├── Fitur.tsx
    ├── Footer.tsx
    ├── LogoTicker.tsx
    ├── Navbar.tsx
    ├── Testimoni.tsx
    ├── TentangLearningCenter.tsx
    └── TentangMarketplace.tsx
```

## Page Sections

| Section                    | Highlight                                                                  |
| -------------------------- | -------------------------------------------------------------------------- |
| `Navbar`                   | Responsive navigation with the CreTechin logo                              |
| `Beranda`                  | Hero, value proposition, browser mockup, draggable logo                    |
| `LogoTicker`               | Marquee of social platform logos (FB, X, IG, TikTok, Threads, YouTube)     |
| `TentangLearningCenter`    | On-demand video courses & bootcamps with browser mockup                    |
| `TentangMarketplace`       | Digital asset marketplace with benefits checklist                         |
| `Fitur`                    | Three feature cards (Program Belajar, Marketplace, Manajemen Acara)        |
| `Testimoni`                | User testimonials with avatars                                            |
| `CallToAction`             | Horizontally scrolling text with the tagline "Mulai Sekarang"              |
| `Footer`                   | Links and contributor information                                         |

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd cretechin-landing-page

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open <http://localhost:3000> in your browser.

## Available Scripts

| Command          | Purpose                          |
| ---------------- | -------------------------------- |
| `npm run dev`    | Start the development server     |
| `npm run build`  | Build for production             |
| `npm run start`  | Start the production server      |
| `npm run lint`   | Run ESLint                       |

---

© CreTechin. Frontend landing page built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.