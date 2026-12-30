# plan.md — Rencana Pembangunan Portofolio (`portfolio-fitri`)

Dokumen ini menjadi rencana kerja sebelum implementasi UI portofolio untuk **perempuan pekerja produksi & operasional** (berpengalaman di lingkungan **MBG** dan **pabrik jahit baju / konveksi Universitas Pamulang**), dengan mengacu pada aturan terkunci di [`GEMINI.md`](./GEMINI.md) dan prinsip dari folder [`skills/`](./skills/) (`antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-layoutmobile`, `impeccable`, `taste-skill`).

> **Catatan data:** Tempat kerja **MBG** dan **Pabrik Jahit Baju Universitas Pamulang** berasal dari cerita pemilik project. Detail yang belum disebutkan (nama lengkap, periode/tahun, nama unit/perusahaan resmi, bagian tugas spesifik, sertifikat, domisili pasti, dan kontak) tetap menggunakan **mock data / placeholder terpusat** di `data/portfolio.ts` dengan penanda `[MOCK]` agar mudah diganti fakta asli tanpa mengubah komponen UI.

---

## 1. Tujuan & Arah Desain

- **Audiens utama**: HRD / rekruter pabrik & supervisor lini yang memindai profil secara cepat (sering kali lewat HP).
- **Karakter visual**: Hangat, rapi, jujur, editorial ringan (*warm earthy pastel* dari [`GEMINI.md`](./GEMINI.md)).
- **Mode warna**: **Light mode only** — tanpa auto dark mode.
- **Palet terkunci** (bg section dibatasi **2 warna**: `cream` & `sand`):
  - `cream` (`#FEFAE0`) — latar utama & section selang-seling (`bg-background`)
  - `sand` (`#FAEDCD`) — latar selang-seling & surface utama (`bg-surface`)
  - `sage` (`#CCD5AE`) — badge / tag / border lembut (`bg-accent-soft`)
  - `tan` (`#D4A373`) — CTA primer & penanda aktif (`bg-accent`) dengan teks wajib `ink-strong` (`#2F2A21`)
  - ~~`olive` (`#E9EDC9`)~~ — dihapus dari background atas permintaan pemilik project
  - Token ink: `ink` (`#3A3226`), `ink-strong` (`#2F2A21`), `ink-muted` (`#5C5242`), `tan-deep` (`#8C5E32`), `sage-deep` (`#6B7752`)
- **Tipografi terkunci**:
  - Heading / judul / eyebrow / nav label: `Roboto Condensed` (`font-display`)
  - Body / tombol / metadata / daftar: `Lato` (`font-sans`)
- **Ikon**: `lucide-react` (`^1.97.0`), `strokeWidth={1.75}` konsisten.
- **Animasi**: `motion` (`^15.0.4`, diimpor dari `motion/react`), dibungkus `<MotionConfig reducedMotion="user">` agar ramah aksesibilitas.
- **Aturan anti-slop**:
  - Tidak memakai gradient biru/ungu, neon, glow, glassmorphism berlebihan, atau background grid.
  - Variasi ritme & komposisi antar-section (tidak membuat semua section berupa grid kartu seragam).
  - Tidak ada angka pencapaian atau testimoni palsu yang disamarkan seolah data asli; semua placeholder diberi label/komentar jelas.
  - Copy berbahasa Indonesia yang lugas, hangat, tidak memakai buzzword AI (*seamless, elevate, cutting-edge, passion-driven*, dll.).

---

## 2. Struktur Section (5 Section Utama + Header & Footer)

`Journey` dan `Experience` digabung menjadi **satu timeline kronologis terstruktur** agar tidak tumpang tindih dan tetap fokus ke detail kerja nyata di tiap pabrik.

| No | Section | Latar | Tujuan & Isi Utama |
|---|---|---|---|
| 0 | **Header / Navbar** | `bg-cream/95` + `border-b border-ink/10` | Nama brand (`Fitri`), 4 tautan jangkar (`Tentang`, `Pengalaman`, `Sertifikat`, `Kontak`), 1 tombol ringkas `Hubungi`, dan menu drawer/collapse rapi di mobile (`tap target ≥ 44px`). |
| 1 | **Home (Hero)** | `bg-background` (`cream`) | Layout 2 kolom di desktop (stack rapi di mobile): kiri berisi eyebrow posisi, `<h1>` nama lengkap (`font-display`), ringkasan singkat 1–2 kalimat tentang fokus kerja produksi & operasional, **strip info praktis** (domisili, kesiapan shift), serta 2 tombol (**Hubungi** → `bg-accent text-accent-foreground` & **Unduh CV (PDF)** → outline `border-ink/20`). Kanan berisi frame foto profil rasio `4:5` menggunakan **link foto publik** sementara (ditandai ilustrasi/mock di `data/portfolio.ts`, siap diganti foto asli). |
| 2 | **About (+ Pendidikan & Skills)** | `bg-surface` (`sand`) | Terbagi 2 area dengan hierarki jelas: (a) **Profil & Etos Kerja** — paragraf ringkas (max `max-w-prose`) + blok **Pendidikan** singkat 1–2 baris (mis. SMK/SMA, jurusan, tahun lulus `[MOCK]`); (b) **Keahlian & Standar Kerja (Skills)** — dikelompokkan sesuai bidang nyata (*MBG & garmen/konveksi*): *Kebersihan, K3 & Kerapian (K3 dasar, 5R/5S, higienitas area kerja)*, *Produksi & Pengerjaan (SOP, pengemasan/packing, pekerjaan jahit/finishing)*, *Kualitas (pemeriksaan kerapian/QC, cek jumlah & kemasan)*, dan *Kedisiplinan Kerja (kerja shift/target harian, kerja tim)*. *(Poin spesifik disesuaikan lagi setelah konfirmasi peran asli.)* |
| 3 | **Experience & Journey** | `bg-background` (`cream`) | **Satu alur timeline vertikal** dari awal perjalanan (pendidikan/awal masuk kerja) hingga posisi terbaru, dengan fokus pada detail kerja nyata di dua pengalaman yang sudah diketahui: **(1) MBG** *(divisi/periode/tugas masih `[MOCK]` — mis. persiapan, pengolahan, pemorsian, atau pengemasan sesuai SOP higienitas)* dan **(2) Pabrik Jahit Baju Universitas Pamulang** *(divisi/periode/tugas masih `[MOCK]` — mis. proses jahit, finishing, QC kerapian, atau packing seragam/baju)*. Tanpa card identik — gunakan garis timeline vertikal `border-sage-deep/40` dengan marker `tan`/`sage`. |
| 4 | **Sertifikat** | `bg-surface` (`sand`) | Daftar/grid bersih **sertifikat & pelatihan kerja** (seluruh item masih `[MOCK]`, disesuaikan dengan konteks seperti K3 Dasar, 5R/5S, Higienitas Area Kerja, atau Pelatihan Dasar Jahit/QC). Menampilkan judul, penyelenggara, tahun, dan tombol **Lihat Detail** yang membuka modal pratinjau ringan (dengan **link foto publik** sementara / ilustrasi & keterangan *contoh data*). |
| 5 | **Contact (+ Ketersediaan & Footer)** | `bg-background` (`cream`) | Panel kontak yang fokus dan praktis bagi rekruter: **status ketersediaan kerja**, **domisili/area industri**, **kesiapan sistem shift (Shift 1/2/3 & lembur)**, tautan **Email**, **WhatsApp** (*mock*), **LinkedIn** (opsional/mock), dan tombol **Unduh CV (PDF)** (mock action/alert halus atau file contoh). Diakhiri footer 1 baris sederhana (`© [Tahun] [Nama] — Portofolio Kerja` + catatan kecil bahwa data sementara bersifat contoh) di atas `bg-surface` (`sand`). |

> *Catatan fleksibilitas:* Jika nanti data cerita karier makin banyak dan ingin dipisah, `Journey` (cerita perjalanan) dapat dipisahkan kembali dari `Experience` (detail pekerjaan) langsung dari data di `data/portfolio.ts`.

---

## 3. Rencana Struktur File & Arsitektur Komponen

```text
portfolio-fitri/
├── app/
│   ├── layout.tsx          # (sudah terkunci) Lato + Roboto Condensed, lang="id"
│   ├── globals.css         # (sudah terkunci) token warna & font Tailwind v4
│   └── page.tsx            # Merangkai seluruh section portofolio
├── components/
│   ├── MotionReveal.tsx    # Wrapper animasi ringan berbasis motion/react (Client Component)
│   ├── Navbar.tsx          # Navigasi sticky + menu mobile AnimatePresence (Client Component)
│   ├── HeroSection.tsx     # Section Home: headline, info praktis, CTA, frame foto
│   ├── AboutSection.tsx    # Profil, etos kerja, pendidikan ringkas, Skills
│   ├── ExperienceSection.tsx # Timeline Experience & Journey terpadu
│   ├── CertificatesSection.tsx # Daftar sertifikat + modal AnimatePresence (Client Component)
│   ├── ContactSection.tsx  # Ketersediaan shift, kontak, Unduh CV, footer
│   └── CvDownloadButton.tsx # Tombol Unduh CV mock yang jujur & jelas (Client Component)
├── data/
│   └── portfolio.ts        # Single source of truth untuk seluruh mock data & tipe TypeScript
├── next.config.ts          # Tambahkan images.remotePatterns untuk domain foto publik sementara
├── public/
│   └── (opsional: untuk foto profil & sertifikat asli saat sudah lokal)
├── GEMINI.md               # (sudah terkunci) Design System Lock
└── plan.md                 # Dokumen rencana ini
```

---

## 4. Rencana Skema Data (`data/portfolio.ts`)

Seluruh tipe didefinisikan ketat dengan TypeScript agar aman dan mudah diedit:

- `profile`: nama `[MOCK]`, panggilan, peran utama, ringkasan singkat, domisili `[MOCK]`, kesiapan shift, status ketersediaan, flag `isMock: true`, `photoUrl` (memakai **link foto publik** berlisensi bebas sementara + `photoAlt` & kredit sumber di footer bila memakai foto stok eksternal; mudah diganti path lokal `/...` nanti).
- `about`: paragraf etos kerja + `education[]` (jenjang, sekolah `[MOCK]`, jurusan, tahun).
- `skillGroups[]`: kategori (`K3, 5R & Higienitas`, `Produksi, Jahit & Packing`, `Quality Control`, `Kerja Shift & Tim`) + daftar tag keterampilan + penjelasan singkat.
- `experiences[]`: tipe (`education` / `work`), posisi `[MOCK]`, perusahaan/unit (menggunakan konteks nyata **MBG** dan **Pabrik Jahit Baju Universitas Pamulang**, dengan detail nama unit/periode tetap `[MOCK]`), divisi/lini, periode `[MOCK]`, lokasi `[MOCK]`, `dailyTasks[]`, `standards[]`.
- `certificates[]`: id, judul, penyelenggara `[MOCK]`, tahun, nomor/kategori singkat, deskripsi ringkas, `imageUrl` (opsional).
- `contact`: email `[MOCK]`, whatsapp `[MOCK]`, area kerja, jadwal/shift, catatan CV (`cvUrl` opsional; jika kosong, tampilkan pemberitahuan sopan bahwa file CV belum diunggah).

---

## 5. Strategi Responsif & Aksesibilitas

1. **Mobile-first reflow (3 tahap)**:
   - **Mobile (`~390px`)**: 1 kolom penuh, padding vertikal nyaman (`py-14`), ukuran judul fluid (`clamp()`), tombol full-width atau sejajar lega, menu navigasi drawer/collapse.
   - **Tablet (`~768px`)**: 2 kolom untuk Skills & Sertifikat, hero tetap proporsional tanpa ruang kosong berlebih.
   - **Desktop (`1024px–1440px`)**: max-width terpusat (`max-w-5xl` / `max-w-6xl`), tepi kiri–kanan konsisten di semua section, rasio whitespace lega (`py-20`–`py-24`).
2. **Tap target**: semua link, tombol, dan tombol tutup modal minimal `44×44px`.
3. **Zero horizontal overflow**: cek gambar (`max-w-full`), teks panjang (`break-words`), dan grid (`min-w-0`).
4. **Kontras WCAG AA**: patuhi tabel di [`GEMINI.md`](./GEMINI.md) (terutama teks di atas `bg-accent`/`#D4A373` wajib `text-accent-foreground`/`#2F2A21`).
5. **Strategi animasi (`motion` / `motion/react`)**:
   - **Aksesibilitas**: wajib `<MotionConfig reducedMotion="user">` agar pengguna dengan *prefers-reduced-motion* tetap nyaman.
   - **Hanya properti ringan (GPU-friendly)**: `transform` (`x`, `y`, `scale`) dan `opacity` — hindari animasi `width`, `height`, atau `margin`.
   - **Hero entrance**: fade + geser naik tipis (`12–16px`, durasi ~`0.45–0.55s`, satu kali saat halaman dimuat).
   - **Scroll reveal**: `whileInView` dengan `viewport={{ once: true, amount: "some" }}` lewat wrapper `MotionReveal.tsx` + stagger tipis (`0.06s`) untuk item timeline/sertifikat.
   - **Interaksi**: transisi buka/tutup menu mobile & modal pratinjau `Sertifikat` menggunakan `AnimatePresence`; hover halus (`y: -2`) pada kartu sertifikat & tap press ringan (`scale: 0.985`) pada tombol utama.
   - **Batas anti-slop**: tidak memakai animasi melayang/berdenyut terus-menerus, parallax berat, atau scroll-jacking agar karakter portofolio tetap tenang dan cepat dibuka di HP.
   - **Next.js 16 boundary**: komponen yang memanggil `motion/react` memakai `"use client"` (tetap diisolasi seminimal mungkin agar Server Component tetap ringan).
6. **Semantik HTML & keyboard**: `<header>`, `<nav>`, `<main>`, `<section id="...">`, `<footer>`, urutan heading `h1` → `h2` → `h3` benar, `focus-visible` jelas, modal sertifikat bisa ditutup dengan `Escape`.

---

## 6. Tahapan Eksekusi

1. **Konfirmasi akhir sebelum coding**:
   - Konfirmasi isi `plan.md` (5 section di atas).
   - Pilih mode **`antislop`**: `1 (DURING)` atau `2 (AFTER)`.
2. **Buat `data/portfolio.ts`** berisi tipe TypeScript & mock data lengkap yang jelas berlabel contoh.
3. **Bangun komponen modular** di `components/` mengikuti token `GEMINI.md` dan ikon `lucide-react`.
4. **Rakit `app/page.tsx`** dan perbarui metadata SEO (`title` & `description`) di `app/layout.tsx` (tanpa mengubah font).
5. **Verifikasi kualitas**:
   - Cek tidak ada warna hex hardcoded atau kelas Tailwind terlarang (`bg-white`, `text-white`, `slate-*`, `gray-*`, `blue-*`, dll.).
   - Jalankan `npm run lint` (target: 0 error, 0 warning).
   - Jalankan `npm run build` (target: sukses produksi).
   - Cek tampilan responsif (desktop `1440px`, tablet `768px`, mobile `390px`) lewat browser/inspeksi visual.
   - Jalankan **Delivery Gate** sesuai mode `antislop` yang dipilih.
6. **Commit & push** ke GitHub setelah disetujui.

---

## 7. Keputusan yang Perlu Dikonfirmasi

- [ ] **Struktur 5 section** (`Home`, `About + Pendidikan & Skills`, `Experience & Journey`, `Sertifikat`, `Contact`) sudah sesuai?
- [ ] **Mode `antislop`**: pilih **1 (DURING)** atau **2 (AFTER)**?
- [ ] **Label data mock**: setuju menampilkan penanda kecil yang sopan (mis. badge *"Contoh data — akan diperbarui"*) selama masih memakai mock data?
- [ ] **Sumber foto publik**: pakai foto stok berlisensi bebas (mis. Unsplash/Pexels) yang dicari & dicek langsung saat eksekusi, atau kamu sudah punya link foto publik sendiri yang mau dipasang?
