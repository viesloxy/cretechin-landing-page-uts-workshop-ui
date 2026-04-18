# CreTechin Landing Page

![CreTechin Logo](./src/assets/images/Logo%20CreTechin%20With%20Teks.png)

CreTechin adalah platform EdTech terintegrasi yang menjembatani kesenjangan antara teori akademik dan kebutuhan industri. Landing page responsif untuk platform pembelajaran digital yang fokus pada 3 pilar: Creative, Technology, dan Business.

## Fitur

- **Desain Modern**: Tema gelap profesional dengan aksen kuning
- **Responsif**: Desain yang sepenuhnya responsif untuk semua perangkat
- **Animasi Smooth**: Animasi interaktif menggunakan Framer Motion
- **Komponen Modular**: Arsitektur komponen yang mudah dipelihara
- **TypeScript**: Dukungan TypeScript penuh
- **Tailwind CSS**: Framework CSS untuk styling cepat

## Sistem Desain

- **Palet Warna**:
  - Background: Hitam (`#000`)
  - Teks: Putih
  - Aksen: Kuning (`#FFFF00`)
- **Tipografi**: Font keluarga Inter
- **Komponen**: Komponen UI yang dapat digunakan ulang dengan styling konsisten

## Struktur Proyek

```
src/
├── app/                    # Direktori app Next.js
│   ├── globals.css        # Styles global
│   ├── layout.tsx         # Komponen layout utama
│   └── page.tsx           # Halaman utama
├── assets/
│   └── images/            # Gambar dan SVG statis
├── components/            # Komponen UI yang dapat digunakan ulang
│   ├── Avatar.tsx
│   ├── Button.tsx
│   ├── FeatureCard.tsx
│   └── Tag.tsx
└── sections/              # Section halaman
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

## Teknologi

- **Framework**: Next.js 14 (App Router)
- **Bahasa**: TypeScript
- **Styling**: Tailwind CSS
- **Animasi**: Framer Motion
- **Icons**: Custom SVG icons
- **Font**: Inter (Google Fonts)

## Memulai

### Prasyarat

- Node.js 18+
- npm, yarn, pnpm, atau bun

### Instalasi

1. **Clone repository**

   ```bash
   git clone <repository-url>
   cd cretechin-landing-page
   ```

2. **Install dependencies**

   ```bash
   npm install
   # atau
   yarn install
   # atau
   pnpm install
   ```

3. **Jalankan development server**

   ```bash
   npm run dev
   # atau
   yarn dev
   # atau
   pnpm dev
   ```

4. **Buka browser**
   Kunjungi [http://localhost:3000](http://localhost:3000) untuk melihat aplikasi.

## Script yang Tersedia

- `npm run dev` - Start development server
- `npm run build` - Build untuk production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Section Utama

### Beranda

- Headline dan value proposition
- Tombol call-to-action
- Elemen browser mockup dengan screenshot aplikasi
- Logo draggable interaktif

### CallToAction

- Teks berjalan dengan animasi scroll
- Tagline "Mulai Sekarang"

### LogoTicker

- Logo platform sosial media berjalan
- Integrasi dengan Facebook, X, Instagram, TikTok, Threads, YouTube

### Tentang Learning Center

- Fitur learning center dengan browser mockup
- Deskripsi kursus video on-demand dan bootcamp

### Tentang Marketplace

- Fitur marketplace aset digital
- Benefits list dengan checklist

### Testimoni

- Testimonial pengguna dengan avatar
- Quote dari pengguna

### Fitur

- 3 feature cards: Program Belajar, Marketplace, Manajemen Acara
- Grid responsif dengan animasi

---

Dibuat dengan ❤️ menggunakan Next.js, TypeScript, Tailwind CSS, dan Framer Motion.
