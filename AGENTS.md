# Panduan Agen & Aturan Pengembangan — CAT CPNS 2026

## 1. Aturan Changelog & Git Push (WAJIB)
1. **Lokasi Data Changelog:**
   Seluruh catatan rilis disimpan di `src/lib/changelog.ts` (`CHANGELOG_RELEASES`) dan ditampilkan pada menu **Changelog** (`/changelog`).

2. **Penomoran Versi Semantic Versioning (`X.Y.Z`):**
   - **`X` (MAJOR)**: Perubahan arsitektur besar, peluncuran ulang, atau perubahan yang tidak kompatibel dengan versi sebelumnya (`type: "MAJOR"`).
   - **`Y` (MINOR)**: Penambahan fitur baru, halaman baru, atau peningkatan alur kerja yang kompatibel ke belakang (`type: "MINOR"`).
   - **`Z` (PATCH)**: Perbaikan bug (`FIX`), penyesuaian tampilan minor (`UX`), pembaruan keamanan (`SECURITY`), atau pembaruan konten/data (`CONTENT`) (`type: "PATCH"`).
   - Urutan rilis di `CHANGELOG_RELEASES` **wajib** diurutkan dari versi terbaru di indeks `0` ke versi terlama, dengan format tanggal `YYYY-MM-DD`.
   - Setiap rilis wajib memiliki `title` ringkas dan minimal 1 item dengan `tag` (`FEAT` | `UX` | `SECURITY` | `FIX` | `INFRA` | `CONTENT`), `title`, dan `description` berbahasa Indonesia yang jelas.

3. **Aturan Wajib Sebelum `git push`:**
   - **WAJIB** memastikan `src/lib/changelog.ts` sudah diperbarui dengan versi `X.Y.Z` terbaru dan catatan perubahan yang sesuai sebelum menjalankan `git push` setiap kali ada perubahan kode di `src/` atau `prisma/`.
   - Git `pre-push` hook (`.git/hooks/pre-push` -> `scripts/check-changelog-before-push.mjs`) akan memvalidasi format SemVer, tanggal, dan memastikan `src/lib/changelog.ts` ikut ter-commit sebelum push diizinkan.

---

## 2. Konvensi Pengembangan Proyek
- **Rute & Keamanan:**
  - Seluruh API admin berada di `src/app/api/admin/*` dan wajib memverifikasi `session.role === "ADMIN"`.
  - Autentikasi menggunakan `getSessionUser()` di `src/lib/auth.ts` yang memvalidasi JWT **dan** kesesuaian `activeSessionId` di PostgreSQL.
- **Perintah Verifikasi:**
  - Type check: `npx tsc --noEmit`
  - Production build: `npm run build`
  - Sinkronisasi skema DB: `npx prisma db push`
- **Dokumentasi Terkait:**
  - [PRD.md](./PRD.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [DESIGN.md](./DESIGN.md), [DATABASE.md](./DATABASE.md).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
