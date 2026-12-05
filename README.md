# TEAMUP Frontend (React + Vite + TypeScript)

Antarmuka web untuk **TEAMUP (Campus Talent & Competition Matching Platform)** yang terhubung langsung ke REST API Backend di `TEAMUP/BE`.

## Stack
- React 19 + Vite 7 + TypeScript (strict)
- Tailwind CSS v4 (`@tailwindcss/vite`) + shadcn/ui (Radix UI primitives)
- React Router v7
- HTTP Client terpusat (`src/lib/api-client.ts`) dengan autentikasi `Authorization: Bearer <token>`

## Konfigurasi & Menjalankan Lokal
1. Salin `.env.example` menjadi `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api
   ```
2. Install dependensi dan jalankan development server (port `5173`, sesuai `CLIENT_URL` backend):
   ```bash
   npm install
   npm run dev
   ```

## Perintah Verifikasi
- `npm run typecheck` — Pemeriksaan tipe TypeScript (`tsc -b --noEmit`)
- `npm run lint` — Pemeriksaan ESLint (`eslint .`)
- `npm run build` — Build produksi (`tsc -b && vite build`)
