<div align="center">

# 🏗️ Kang Solution

**Website Company Profile Perusahaan Konstruksi Profesional**

[![Next.js](https://img.shields.io/badge/Next.js-16.2.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Private-red?style=for-the-badge)](.)

> *"Membangun Masa Depan yang Kokoh"* — Mitra konstruksi profesional Anda sejak 2012

</div>

---

## 📋 Daftar Isi

- [Tentang Proyek](#-tentang-proyek)
- [Fitur Unggulan](#-fitur-unggulan)
- [Halaman & Struktur](#-halaman--struktur)
- [Tech Stack](#-tech-stack)
- [Struktur Proyek](#-struktur-proyek)
- [Panduan Instalasi](#-panduan-instalasi)
- [Menjalankan Aplikasi](#-menjalankan-aplikasi)
- [Desain System](#-desain-system)
- [Komponen](#-komponen)
- [Deployment](#-deployment)
- [Kontribusi](#-kontribusi)

---

## 🏢 Tentang Proyek

**Kang Solution** adalah website company profile modern untuk perusahaan konstruksi profesional yang telah berpengalaman lebih dari 12 tahun di industri konstruksi Indonesia. Website ini dibangun menggunakan teknologi terkini untuk memberikan pengalaman pengguna yang premium dan responsif.

### Highlight Perusahaan

| Statistik | Nilai |
|-----------|-------|
| 🏗️ Proyek Selesai | 150+ |
| 📅 Tahun Pengalaman | 12+ |
| 👥 Klien Puas | 80+ |
| 👷 Tenaga Ahli | 50+ |

---

## ✨ Fitur Unggulan

- 🎨 **Desain Premium** — Estetika modern dengan palet warna cokelat hangat (warm brown) dan aksen emas
- 📱 **Fully Responsive** — Tampilan sempurna di semua ukuran layar (mobile, tablet, desktop)
- ⚡ **Performa Tinggi** — Ditenagai Next.js 16 dengan React Compiler untuk optimasi otomatis
- 🎭 **Animasi Halus** — Micro-animation dan hover effect untuk pengalaman interaktif
- 🔍 **SEO Ready** — Meta tags, semantic HTML, dan struktur heading yang teroptimasi
- 🧭 **Navigasi Dinamis** — Navbar transparan yang berubah saat di-scroll dengan highlight halaman aktif
- 📂 **Galeri Proyek** — Showcase portofolio dengan filter kategori
- 💬 **Testimoni Klien** — Section khusus ulasan nyata dari klien

---

## 📄 Halaman & Struktur

### Halaman yang Tersedia

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| **Home** | `/` | Landing page dengan hero, layanan, keunggulan, dan CTA |
| **About** | `/about` | Sejarah perusahaan, nilai-nilai, timeline milestone, dan tim |
| **Gallery** | `/gallery` | Portofolio proyek dengan filter kategori |
| **Client** | `/client` | Daftar klien, mitra, dan testimoni |
| **Contact** | `/contact` | Form kontak dan informasi kontak |

### Layanan yang Ditampilkan

| Layanan | Deskripsi |
|---------|-----------|
| 🏗️ Konstruksi Bangunan | Gedung, rumah tinggal, dan fasilitas komersial |
| 🔨 Renovasi & Retrofit | Peremajaan bangunan lama |
| 🏠 Desain Interior | Konsep ruang estetis dan fungsional |
| 📋 Manajemen Proyek | End-to-end project management |
| 🔩 Konstruksi Baja | Gudang, pabrik, jembatan, bangunan bertingkat |
| 📐 Konsultasi Teknis | Analisis struktur dan perencanaan anggaran |

---

## 🛠️ Tech Stack

```
Frontend Framework  : Next.js 16.2.3
UI Library          : React 19.2.4
Styling             : Tailwind CSS 4.x + Custom CSS-in-JS
React Compiler      : babel-plugin-react-compiler
Linter              : ESLint 9 (eslint-config-next)
Package Manager     : npm
```

### Dependensi Utama

```json
{
  "dependencies": {
    "next": "16.2.3",
    "react": "19.2.4",
    "react-dom": "19.2.4"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "babel-plugin-react-compiler": "1.0.0",
    "eslint": "^9",
    "tailwindcss": "^4"
  }
}
```

---

## 📁 Struktur Proyek

```
kang-solution/
├── 📁 public/                    # Asset statis (gambar, favicon, dll.)
├── 📁 src/
│   ├── 📁 app/                   # Next.js App Router
│   │   ├── 📄 layout.js          # Root layout (Navbar + Footer)
│   │   ├── 📄 page.js            # Halaman Home (/)
│   │   ├── 📄 globals.css        # Global styles & animasi
│   │   ├── 📁 about/
│   │   │   └── 📄 page.js        # Halaman About (/about)
│   │   ├── 📁 gallery/
│   │   │   └── 📄 page.js        # Halaman Gallery (/gallery)
│   │   ├── 📁 client/
│   │   │   └── 📄 page.js        # Halaman Client (/client)
│   │   └── 📁 contact/
│   │       └── 📄 page.js        # Halaman Contact (/contact)
│   └── 📁 components/
│       ├── 📄 navbar.js          # Komponen navigasi bar
│       └── 📄 footer.js          # Komponen footer
├── 📄 next.config.mjs            # Konfigurasi Next.js
├── 📄 jsconfig.json              # Path alias (@/ → src/)
├── 📄 eslint.config.mjs          # Konfigurasi ESLint
├── 📄 postcss.config.mjs         # Konfigurasi PostCSS + Tailwind
└── 📄 package.json               # Dependensi & scripts
```

---

## 🚀 Panduan Instalasi

### Prasyarat

Pastikan perangkat Anda telah menginstal:

- **Node.js** versi `18.x` atau lebih baru → [Download](https://nodejs.org/)
- **npm** versi `9.x` atau lebih baru (biasanya sudah terpaket bersama Node.js)
- **Git** → [Download](https://git-scm.com/)

Cek versi yang terpasang:

```bash
node --version   # v18.x.x atau lebih baru
npm --version    # 9.x.x atau lebih baru
```

### Clone & Install

```bash
# 1. Clone repositori
git clone https://github.com/rey220/kang-solution.git

# 2. Masuk ke direktori proyek
cd kang-solution

# 3. Install semua dependensi
npm install
```

---

## ▶️ Menjalankan Aplikasi

### Mode Development

```bash
npm run dev
```

Buka browser dan kunjungi: **[http://localhost:3000](http://localhost:3000)**

### Mode Production

```bash
# Build aplikasi untuk production
npm run build

# Jalankan server production
npm start
```

### Perintah Lainnya

```bash
# Jalankan linter untuk cek kualitas kode
npm run lint
```

---

## 🎨 Desain System

Website ini menggunakan palet warna **Warm Brown & Gold** yang konsisten di seluruh halaman.

### Palet Warna

| Token | Hex | Penggunaan |
|-------|-----|------------|
| **Dark Brown** | `#1A0D07` | Background hero (sangat gelap) |
| **Medium Brown** | `#2C1810` | Navbar, section background |
| **Rich Brown** | `#4A2518` | Aksen dan elemen hover |
| **Gold** | `#C4956A` | CTA buttons, highlight, aksen utama |
| **Warm Beige** | `#FAF5EF` | Background section terang |
| **Light Gold** | `#D9B594` | Teks sekunder di background gelap |

### Tipografi

| Font | Jenis | Digunakan Untuk |
|------|-------|-----------------|
| **Playfair Display** | Serif | Heading (H1–H4), angka statistik |
| **Barlow** | Sans-serif | Body text, label, tombol, navigasi |

### Animasi Global

Didefinisikan di `globals.css`:

```css
/* Fade up dari bawah */
.animate-fade-up { animation: fadeUp 0.8s ease forwards; }

/* Slide dari kanan */
.animate-slide-right { animation: slideRight 0.8s ease forwards; }

/* Delay animasi bertahap */
.delay-200 { animation-delay: 200ms; }
```

---

## 🧩 Komponen

### `Navbar` (`src/components/navbar.js`)

Navigasi utama dengan fitur:
- **Sticky transparan** → menjadi solid saat di-scroll (threshold: 50px)
- **Active state** → highlight link sesuai halaman yang sedang aktif
- **Mobile responsive** → hamburger menu dengan animasi transisi
- **CTA button** → tombol "Konsultasi" selalu terlihat

**Props:** Tidak ada (menggunakan `usePathname()` untuk deteksi rute aktif)

### `Footer` (`src/components/footer.js`)

Footer halaman dengan:
- Logo dan deskripsi singkat perusahaan
- Link navigasi cepat
- Informasi kontak
- Copyright

### Halaman `Home` (`src/app/page.js`)

Terdiri dari 4 section utama:
1. **Hero** — Tagline + statistik perusahaan dalam grid 2 kolom
2. **Services** — 6 kartu layanan dengan hover animation
3. **Why Us** — Alasan memilih Kang Solution dengan numbering
4. **CTA** — Call-to-action dengan tombol WhatsApp terintegrasi

---

## 🌐 Deployment

### Vercel (Rekomendasi)

Cara termudah untuk deploy Next.js ke production:

1. Push kode ke GitHub
2. Buka [vercel.com](https://vercel.com) dan login
3. Klik **"New Project"** → Import repositori
4. Vercel akan otomatis mendeteksi Next.js dan melakukan build
5. Website langsung live! 🎉

### Self-hosted (VPS/Server)

```bash
# Build production bundle
npm run build

# Jalankan dengan PM2 (proses manager)
npm install -g pm2
pm2 start npm --name "kang-solution" -- start

# Gunakan Nginx sebagai reverse proxy ke port 3000
```

---

## 🤝 Kontribusi

Untuk berkontribusi pada proyek ini:

1. **Fork** repositori ini
2. **Buat branch** fitur baru: `git checkout -b feature/nama-fitur`
3. **Commit** perubahan: `git commit -m "feat: tambah fitur X"`
4. **Push** ke branch: `git push origin feature/nama-fitur`
5. **Buat Pull Request** dan jelaskan perubahan yang dibuat

### Konvensi Commit

```
feat:     Fitur baru
fix:      Perbaikan bug
style:    Perubahan tampilan/CSS
refactor: Refaktor kode tanpa fitur baru
docs:     Update dokumentasi
```

---

## 📞 Kontak

**Kang Solution Construction**

- 🌐 Website: [kangsolution.com](https://kangsolution.com)
- 📱 WhatsApp: [+62 812-3456-7890](https://wa.me/6281234567890)
- 📧 Email: info@kangsolution.com
- 📍 Lokasi: Bandung, Jawa Barat, Indonesia

---

<div align="center">

Dibuat dengan ❤️ menggunakan **Next.js** & **React**

© 2024 Kang Solution. All rights reserved.

</div>
