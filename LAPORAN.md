# Laporan CreTechin Landing Page

## Identitas

| Field | Keterangan |
|-------|------------|
| **Nama** | Vito Aditya |
| **NIM** | - |
| **Mata Kuliah** | Workshop Desain UI |
| **Dosen** | Alifian Sukma, S.Kom., M.Kom |
| **Deadline** | 25 April 2026, 13.00 WIB |

---

## Link Repository

**GitHub:** https://github.com/viesloxy/cretechin-landing-page-uts-workshop-ui

---

## Deskripsi Proyek

CreTechin Landing Page adalah website landing page responsif untuk platform EdTech bernama CreTechin. Platform ini menjembatani kesenjangan antara teori akademik dan kebutuhan industri dengan fokus pada 3 pilar: Creative, Technology, dan Business.

---

## Teknologi yang Digunakan

###Mapping dengan Ketentuan Tugas

| Ketentuan Tugas | Teknologi Réalisasi | Penjelasan |
|----------------|---------------------|-------------|
| **HTML** | Next.js / React | Setiap file `.tsx` menghasilkan struktur HTML saat di-render. Komponen React seperti `<section>`, `<div>`, `<h1>`, `<p>` menghasilkan tag HTML standar. |
| **CSS** | Tailwind CSS | Framework CSS berbasis utility-first. Class seperti `flex`, `grid`, `py-24`, `text-center` dikompilasi menjadi CSS tradisional. Mendukung custom styling dengan `@apply`. |
| **JavaScript** | TypeScript + Framer Motion | TypeScript adalah superset JavaScript yang dikompilasi menjadi JS. Framer Motion adalah library JavaScript untuk animasi. Interaktivitas drag, scroll animation, dan hover effects menggunakan JavaScript. |

### Teknologi Pendukung

| Teknologi | Fungsi |
|-----------|--------|
| **Next.js 14** | Framework React dengan App Router untuk routing dan rendering |
| **TypeScript** | Type-safe JavaScript untuk maintenance kode yang lebih baik |
| **Tailwind CSS** | Utility-first CSS framework untuk styling cepat |
| **Framer Motion** | Library animasi untuk efek visual interaktif |
| **Inter Font** | Font keluarga dari Google Fonts untuk typography |

---

## Fitur Responsive Design

Landing page ini menggunakan beberapa teknik untuk mencapai desain responsif:

### 1. Tailwind CSS Breakpoints

```css
/* Mobile First Approach */
- Default:    Mobile (375px+)
- md:         Tablet (768px+)
- lg:         Desktop (1024px+)
- xl:         Large Desktop (1280px+)
```

### 2. Grid System

```tsx
// Contoh penggunaan grid responsif
<div className="grid lg:grid-cols-2 gap-12 items-center">
  {/* 1 kolom di mobile, 2 kolom di desktop */}
</div>
```

### 3. Flexbox Layout

```tsx
// Contoh flexbox responsif
<div className="flex flex-col md:flex-row gap-4">
  {/* Stack vertical di mobile, horizontal di tablet+ */}
</div>
```

### 4. Text Sizing Responsif

```tsx
// Ukuran font berubah berdasarkan breakpoint
<h1 className="text-4xl md:text-5xl lg:text-6xl">
  {/* Mobile: 4xl, Tablet: 5xl, Desktop: 6xl */}
</h1>
```

### 5. Conditional Rendering

```tsx
// Sembunyikan elemen di mobile, tampilkan di desktop
<div className="hidden lg:block">
  {/* Hanya terlihat di desktop */}
</div>
```

### 6. Container Max-Width

```tsx
// Batasi lebar konten dengan container
<div className="container max-w-5xl">
  {/* Maksimum lebar 1024px, rata kiri-kanan di desktop */}
</div>
```

---

## Struktur Halaman

| Section | Deskripsi |
|---------|-----------|
| **Navbar** | Navigasi fixed dengan logo, menu, dan tombol aksi |
| **Beranda (Hero)** | Headline utama dengan browser mockup dan logo draggable |
| **CallToAction** | Teks berjalan animasi "Mulai Sekarang" |
| **LogoTicker** | Logo platform sosial media berjalan |
| **Tentang Learning Center** | Fitur pembelajaran dengan screenshot browser |
| **Tentang Marketplace** | Fitur marketplace dengan benefits list |
| **Testimoni** | Testimonial pengguna dengan avatar |
| **Fitur** | 3 feature cards (Program Belajar, Marketplace, Acara) |
| **Footer** | Link dan copyright |

---

## Screenshot

### Desktop (1920x1080)

![Desktop Screenshot](./screenshot-desktop.png)

---

### Mobile (375x667)

![Mobile Screenshot](./screenshot-mobile.png)

---

## Komponen Reusable

| Komponen | Fungsi |
|----------|--------|
| `Tag.tsx` | Badge/tag dengan border kuning |
| `Button.tsx` | Tombol primary dan secondary |
| `Avatar.tsx` | Avatar pengguna dengan border |
| `FeatureCard.tsx` | Card untuk feature items |

---

## Kesimpulan

Proyek ini berhasil memenuhi seluruh ketentuan tugas:

1. ✅ **Wireframe Interpretation** - Landing page dibuat berdasarkan wireframe yang diberikan
2. ✅ **HTML, CSS, JavaScript** - Diimplementasikan menggunakan Next.js, Tailwind CSS, dan Framer Motion
3. ✅ **Responsive Design** - Fully responsive untuk desktop dan mobile
4. ✅ **Content Integration** - Konten lengkap dengan teks, gambar, dan animasi
5. ✅ **Styling & Design** - Warna, typography, spacing sesuai wireframe

---

**Tanggal:** 19 April 2026

**Tanda Tangan:**

_____________________
Vito Aditya
