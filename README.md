# TEAMUP Frontend (React + Vite + TypeScript)

Antarmuka web untuk **TEAMUP (Campus Talent & Competition Matching Platform)** — Proyek Akhir Mata Kuliah **Pengembangan Aplikasi Web II (SI5C, Universitas MDP)** yang terhubung ke REST API Backend di `TEAMUP/BE`.

---

## 1. Tech Stack

- **Core:** React 19, Vite 7, TypeScript (strict mode)
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`), shadcn/ui (Radix UI primitives), `lucide-react`, `framer-motion`, `sonner`
- **Routing & State:** React Router v7 (`BrowserRouter`), Context API (`AuthProvider`, `ThemeProvider`), custom hooks terpusat
- **HTTP Client:** `src/lib/api-client.ts` (Bearer JWT otomatis, timeout & abort guard, handling `401` terpusat)

---

## 2. Fitur Utama

- **Landing Page Editorial (`/`):** Hero interaktif, marquee, showcase talenta & arena dengan tombol *Scroll to Top*, serta navigasi CTA yang mengarahkan ke halaman autentikasi.
- **Autentikasi & Proteksi Rute (`/login`, `/register`):** Login/register mahasiswa, show/hide password + indikator kekuatan sandi, serta `<ProtectedRoute>` untuk seluruh workspace dan halaman khusus `admin`.
- **Workspace Dashboard (`/dashboard`):** Ringkasan progres, daftar tugas/lowongan pilihan, jadwal kompetisi, navigasi sidebar collapsible (`Ctrl+B`), Command Palette (`Ctrl+K`), mode **Light / Dark**, dan header/bottom-nav responsif mobile (termasuk tombol keluar).
- **Modul Lengkap:**
  - **Kompetisi (`/kompetisi`, `/kompetisi/:id`):** Eksplorasi, filter, simpan/bookmark, serta manajemen CRUD untuk admin.
  - **Rekrutmen (`/rekrutmen`, `/rekrutmen/:id`):** Bursa lowongan tim, buat rekrutmen + tim awal, lamar peran, dan terima/tolak pelamar.
  - **Talenta & Kecocokan (`/talenta`, `/kecocokan`):** Pencarian mahasiswa berdasarkan skor kecocokan dinamis, dukungan keahlian (*endorsement*), dan undangan bergabung tim.
  - **Ruang Kerja Tim (`/tim`, `/tim/:id`):** Roster anggota tim dan papan tugas (*task board*).
  - **Pesan & Notifikasi (`/pesan`, `/notifikasi`):** Obrolan pribadi (DM) dan grup tim dengan auto-polling + paginasi halaman terbaru, serta pusat notifikasi.
  - **Profil & Panel Admin (`/profil`, `/admin`):** Edit profil/keahlian/portofolio + statistik platform dan manajemen peran pengguna.
- **Ketahanan Runtime:** Root `<ErrorBoundary>` dan null-guard untuk referensi data yang terpopulasi.

---

## 3. Struktur Folder

```text
FE/
├── src/
│   ├── pages/
│   │   ├── home/          # LandingPage
│   │   ├── auth/          # LoginPage, RegisterPage
│   │   └── dashboard/     # Dashboard, Kompetisi, Rekrutmen, Talenta, Kecocokan, Tim, Pesan, Notifikasi, Profil, Admin
│   ├── container/
│   │   └── home/          # Section modular landing page (hero/, energy/, talents/, showcase/)
│   ├── components/
│   │   ├── home/          # LandingNavbar, LandingFooter, ScrollToTopButton
│   │   ├── layout/        # AppLayout, SidebarNav, TopBar, MobileNav, ProtectedRoute
│   │   ├── feedback/      # ErrorBoundary, StateBlock
│   │   ├── reactbits/     # CommandPalette, SpotlightCard, DotMatrixMark, CategoryArtwork, dll.
│   │   └── ui/            # Komponen dasar shadcn/ui
│   ├── features/          # Komponen UI per domain (auth, dashboard, kompetisi, rekrutmen, tim, pesan, dll.)
│   ├── hooks/             # Custom hooks (useAuth, useTheme, useAsyncQuery, home/, auth/, dashboard/)
│   ├── services/          # Layer pemanggilan REST API per modul
│   ├── constants/         # Konfigurasi & konstanta (config.ts, home/, dashboard/)
│   ├── types/             # Definisi tipe TypeScript (api.ts, auth.ts, theme.ts, home/, dashboard/)
│   ├── contexts/          # AuthProvider & ThemeProvider
│   └── lib/               # api-client.ts, auth-storage.ts, formatters.ts, utils.ts
├── vercel.json            # SPA rewrite rules agar React Router tidak 404 di Vercel
├── .env.example
└── package.json
```

---

## 4. Konfigurasi & Menjalankan Lokal

1. Salin `.env.example` menjadi `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api
   ```
2. Install dependensi dan jalankan development server (port `5173`, sesuai `CLIENT_URL` backend):
   ```bash
   npm install
   npm run dev
   ```

---

## 5. Perintah Verifikasi

- `npm run typecheck` — Pemeriksaan tipe TypeScript (`tsc -b --noEmit`)
- `npm run lint` — Pemeriksaan ESLint (`eslint .`)
- `npm run build` — Build produksi (`tsc -b && vite build`)
- `npm run preview` — Pratinjau hasil build produksi secara lokal

---

## 6. Deployment ke Vercel

1. Pastikan file `vercel.json` sudah ada di root `FE/` (mengarahkan seluruh rute SPA ke `/index.html`).
2. Import repository `FE` ke Vercel sebagai project terpisah dengan preset **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Atur **Environment Variable** di Dashboard Vercel:
   ```env
   VITE_API_BASE_URL=https://<domain-backend-anda>.vercel.app/api
   ```
   *(Pastikan berakhiran `/api` tanpa trailing slash.)*
4. Setelah domain FE aktif, tambahkan URL domain FE tersebut ke variabel `CLIENT_URL` pada project Backend di Vercel agar tidak diblokir kebijakan CORS.
