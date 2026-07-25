# CreTechin — Landing Page

<p align="left">
  <img src="./src/assets/images/Logo%20CreTechin%20With%20Teks.png" alt="CreTechin Logo" width="180">
</p>

Landing page untuk **CreTechin**, platform EdTech yang menjembatani teori akademik dengan kebutuhan industri lewat tiga pilar: **Creative**, **Technology**, dan **Business**. Dibangun dengan Next.js 14, TypeScript, dan Tailwind CSS, dengan fokus pada performa, responsivitas, dan micro-interactions yang halus.

### Preview

<p align="left">
  <img src="./web-preview.jpeg" alt="Web Preview" width="900">
</p>

---

## Daftar Isi

- [Tumpukan Teknologi](#tumpukan-teknologi)
- [Sistem Desain](#sistem-desain)
- [Struktur Proyek](#struktur-proyek)
- [Section Halaman](#section-halaman)
- [Memulai](#memulai)
- [Script](#script)

---

## Tumpukan Teknologi

| Layer        | Tools                          |
| ------------ | ------------------------------ |
| Framework    | Next.js 14 (App Router)        |
| Bahasa       | TypeScript                     |
| Styling      | Tailwind CSS + PostCSS         |
| Animasi      | Framer Motion                  |
| Font         | Inter (Google Fonts)           |
| Utilitas     | `clsx`, `tailwind-merge`, CVA  |

## Sistem Desain

- **Palet warna**: latar `#000`, teks putih, aksen kuning `#FFFF00`
- **Tipografi**: keluarga font Inter (400 / 500 / 600 / 700)
- **Komponen**: primitif UI reusable (`Button`, `Avatar`, `Tag`, `FeatureCard`) dengan variant pattern lewat `class-variance-authority`
- **Animasi**: transisi masuk/keluar section via Framer Motion dengan `viewport` triggers

## Struktur Proyek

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

## Section Halaman

| Section                    | Highlight                                                                  |
| -------------------------- | -------------------------------------------------------------------------- |
| `Navbar`                   | Navigasi responsif dengan logo CreTechin                                   |
| `Beranda`                  | Hero, value proposition, browser mockup, logo draggable                    |
| `LogoTicker`               | Marquee logo platform sosial (FB, X, IG, TikTok, Threads, YouTube)         |
| `TentangLearningCenter`    | Kursus video on-demand & bootcamp dengan mockup browser                    |
| `TentangMarketplace`       | Marketplace aset digital + checklist benefits                              |
| `Fitur`                    | 3 feature cards (Program Belajar, Marketplace, Manajemen Acara)            |
| `Testimoni`                | Kutipan pengguna dengan avatar                                             |
| `CallToAction`             | Teks berjalan horizontal dengan tagline "Mulai Sekarang"                   |
| `Footer`                   | Tautan dan informasi kontributor                                           |

## Memulai

### Prasyarat

- Node.js ≥ 18
- npm / yarn / pnpm / bun

### Instalasi

```bash
# 1. Clone
git clone <repository-url>
cd cretechin-landing-page

# 2. Install dependencies
npm install

# 3. Jalankan dev server
npm run dev
```

Buka <http://localhost:3000> di browser.

## Script

| Perintah         | Fungsi                          |
| ---------------- | ------------------------------- |
| `npm run dev`    | Menjalankan development server  |
| `npm run build`  | Build production                |
| `npm run start`  | Menjalankan production server   |
| `npm run lint`   | Menjalankan ESLint              |

---

© CreTechin. Front-end landing page, Next.js, TypeScript, Tailwind CSS, Framer Motion.
