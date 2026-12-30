# GEMINI.md — Design System Lock (`portfolio-fitri`)

Dokumen ini adalah **sumber kebenaran tunggal (*single source of truth*)** untuk sistem warna, tipografi, dan aturan visual pada project **portfolio-fitri**.

> **Status: LOCKED.** Jangan mengganti, menambah, atau mengimprovisasi warna/font di luar token di dokumen ini tanpa persetujuan eksplisit pemilik project.

---

## 1. Identitas Visual

- **Arah estetika**: *Warm earthy pastel* — tenang, editorial, hangat, rapi, dan mudah dibaca.
- **Mode warna**: **Light mode only.** Tidak menggunakan auto dark mode (`prefers-color-scheme: dark`) agar palet tetap konsisten di semua perangkat.
- **Stack UI**: Next.js 16 (App Router) + Tailwind CSS v4 (`@theme inline`) + TypeScript + `lucide-react`.

---

## 2. Color System (LOCKED)

### 2.1 Palet Utama (Sumber: `pllate-warna.png`, kiri → kanan)

| Urutan | Token | Hex | CSS Variable | Peran Semantik |
|---|---|---|---|---|
| 1 | `sage` | `#CCD5AE` | `--sage` / `--color-sage` | Aksen sekunder, border aktif, tag/badge, highlight kecil |
| 2 | ~~`olive`~~ | ~~`#E9EDC9`~~ | *Dihapus atas permintaan pemilik project* | Tidak dipakai untuk background (bg cukup 2 warna: `cream` & `sand`) |
| 3 | `cream` | `#FEFAE0` | `--cream` / `--color-cream` | **Background utama** halaman (`--background`) |
| 4 | `sand` | `#FAEDCD` | `--sand` / `--color-sand` | **Background selang-seling / surface utama** (card, panel, navbar, input) |
| 5 | `tan` | `#D4A373` | `--tan` / `--color-tan` | **Aksen primer** (CTA, highlight, active indicator) |

> *Catatan: warna `#CD9D6F` pada tepi gambar `pllate-warna.png` hanyalah garis bingkai preview swatch, bukan bagian dari 5 warna palet utama.*

### 2.2 Token Ink Turunan (Khusus Aksesibilitas WCAG AA)

Seluruh 5 warna utama tergolong terang–menengah sehingga tidak cukup kontras untuk teks isi. Gunakan token *warm earthy ink* berikut (**bukan** hitam/abu dingin murni):

| Token | Hex | CSS Variable | Fungsi | Rasio Kontras Teruji |
|---|---|---|---|---|
| `ink` | `#3A3226` | `--ink` / `--color-ink` | Teks utama & heading | 12.00:1 (`cream`), 10.85:1 (`sand`), 8.23:1 (`sage`), 5.58:1 (`tan`) |
| `ink-strong` | `#2F2A21` | `--ink-strong` / `--color-ink-strong` | Teks di atas tombol/elemen `tan` | 6.30:1 di `#D4A373` |
| `ink-muted` | `#5C5242` | `--ink-muted` / `--color-ink-muted` | Subjudul, metadata, caption | 7.28:1 (`cream`), 6.59:1 (`sand`) |
| `tan-deep` | `#8C5E32` | `--tan-deep` / `--color-tan-deep` | Link & teks aksen di latar terang | 5.31:1 di `#FEFAE0` |
| `sage-deep` | `#6B7752` | `--sage-deep` / `--color-sage-deep` | Label/teks aksen sage di latar terang | 4.55:1 di `#FEFAE0` |

### 2.3 Aturan Kontras & Opacity

- **Dilarang** memakai teks `#FFFFFF` atau `#FEFAE0` di atas `#D4A373` (`tan`) — kontrasnya hanya ~2.15–2.26:1 (gagal WCAG AA). Selalu gunakan `text-accent-foreground` (`#2F2A21`) atau `text-ink` (`#3A3226`).
- Untuk border, divider, atau bayangan tipis, gunakan opacity dari token yang sudah ada (mis. `border-ink/10`, `border-ink/15`, `border-sage/70`, `shadow-ink/5`) — **jangan** menciptakan kode hex abu baru.

### 2.4 Semantic Token Mapping

| Semantic Class (Tailwind) | Merujuk ke | Kapan Dipakai |
|---|---|---|
| `bg-background` | `cream` (`#FEFAE0`) | Latar utama halaman & section ganjil |
| `bg-surface` | `sand` (`#FAEDCD`) | Section selang-seling, card utama, panel, form input |
| `bg-accent` | `tan` (`#D4A373`) | Tombol CTA primer, indikator aktif |
| `text-accent-foreground` | `ink-strong` (`#2F2A21`) | Teks/ikon di atas `bg-accent` |
| `bg-accent-soft` | `sage` (`#CCD5AE`) | Badge, tag, pill, highlight lembut |
| `text-foreground` | `ink` (`#3A3226`) | Heading & body copy utama |
| `text-muted` | `ink-muted` (`#5C5242`) | Deskripsi sekunder, tanggal, caption |
| `text-tan-deep` | `tan-deep` (`#8C5E32`) | Tautan/link teks, aksen teks hangat |
| `text-sage-deep` | `sage-deep` (`#6B7752`) | Label kategori, teks aksen sage |

---

## 3. Typography System (LOCKED)

Sumber font: `font.txt` (`Lato` & `Roboto Condensed`), dimuat via `next/font/google` di `app/layout.tsx` (**bukan** tag `<link>` CDN manual).

| Peran | Font Family | Tailwind Class | Tipe & Weight | CSS Variable |
|---|---|---|---|---|
| **Display / Heading** | `Roboto Condensed` | `font-display` | Variable (`100..900`), `normal` & `italic` | `--font-roboto-condensed` |
| **Body / UI** | `Lato` | `font-sans` | Non-variable (`300`, `400`, `700`, `900`), `normal` & `italic` *(tambahkan `"100"` jika dibutuhkan)* | `--font-lato` |

### Skala & Aturan Pemakaian

- **Heading (`h1`–`h6`)**: otomatis memakai `font-display` (`Roboto Condensed`) lewat `@layer base` di `app/globals.css`.
  - Hero `h1`: `font-bold` / `font-extrabold`, `tracking-tight`, `leading-[1.05]`–`leading-[1.1]`.
  - Section `h2`: `font-bold`, `leading-tight`.
  - Card title `h3`: `font-semibold` / `font-bold`, `leading-snug`.
  - Label ringkas / eyebrow / nav item: boleh memakai `font-display` uppercase dengan `tracking-wider` atau `Lato` `font-bold`.
- **Body & UI (`p`, `li`, `input`, `button`)**: memakai `font-sans` (`Lato`).
  - Paragraf utama: `font-normal` (`400`), `leading-relaxed` (`1.6`–`1.7`), maksimal ~65–72 karakter per baris (`max-w-prose` / `max-w-2xl`).
  - Subteks ringan: `font-light` (`300`) hanya untuk ukuran besar (≥18px) agar tetap tajam.
  - Penekanan / tombol: `font-bold` (`700`).

---

## 4. Aturan Implementasi Next.js 16 & Tailwind v4

1. **Wajib token semantik**: gunakan kelas Tailwind berbasis `@theme inline` (`bg-cream`, `bg-surface`, `text-foreground`, `font-display`, dll.).
2. **Dilarang hardcode hex di komponen**: hindari `bg-[#...]`, `text-[#...]`, atau inline `style={{ color: ... }}` untuk warna/font.
3. **Dilarang memakai `next/font` lain atau `<link>` Google Fonts manual** di `layout.tsx` / `<head>`.
4. **Ikon**: gunakan `lucide-react` dengan ukuran & ketebalan stroke konsisten (`strokeWidth={1.75}` atau `2`) dan warna mengikuti token teks (`text-foreground`, `text-tan-deep`, `text-sage-deep`).
5. **Pengelolaan `AGENTS.md`**: biarkan `AGENTS.md` apa adanya (dikelola otomatis oleh `next dev`).

---

## 5. Do / Don't Guardrails

### Do
- Gunakan `cream` dan `sand` sebagai 2 warna background section secara selang-seling, lalu pakai `sage` dan `tan` khusus untuk aksen.
- Pasangkan `Roboto Condensed` untuk struktur/judul yang tegas dengan `Lato` yang nyaman dibaca untuk isi.
- Pastikan setiap kombinasi background + teks memenuhi kontras minimal WCAG AA (4.5:1 untuk teks normal, 3:1 untuk teks besar).
- Gunakan `border-ink/10` atau `border-sage` alih-alih shadow hitam pekat.

### Don't
- Jangan pakai `bg-white`, `bg-black`, `text-white`, `text-black`, `gray-*`, `slate-*`, `zinc-*`, `blue-*`, `indigo-*`, `purple-*`, `violet-*`, atau `emerald-*` bawaan Tailwind.
- Jangan menambahkan `@media (prefers-color-scheme: dark)` hitam/putih di `app/globals.css`.
- Jangan menaruh teks putih/cream di atas `#D4A373` (`tan`).
- Jangan mencampur font ketiga (mis. `Inter`, `Geist`, `Arial`, `Poppins`) tanpa mengubah dokumen ini terlebih dahulu.

---

## 6. Referensi File

- Palet warna sumber: [`pllate-warna.png`](./pllate-warna.png)
- Sumber font Google Fonts: [`font.txt`](./font.txt)
- Konfigurasi font root: [`app/layout.tsx`](./app/layout.tsx)
- Token warna & tipografi Tailwind v4: [`app/globals.css`](./app/globals.css)
