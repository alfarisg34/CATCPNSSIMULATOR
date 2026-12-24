# Database Schema & Operations — CAT CPNS 2026

## 1. Engine & Konfigurasi
- **Database:** PostgreSQL (Neon Serverless)
- **ORM:** Prisma (`prisma/schema.prisma`)
- **Connection String:** `DATABASE_URL` pada `.env` (dan Environment Variables di Vercel)

---

## 2. Enum
- **`Role`**: `USER`, `ADMIN`
- **`SkdCategory`**: `TWK`, `TIU`, `TKP`, `PBJP`
- **`TrackProgram`**: `CPNS`, `PBJP`
- **`AttemptStatus`**: `IN_PROGRESS`, `COMPLETED`
- **`ReviewStatus`**: `UNREVIEWED`, `NEEDS_FIX`, `REVIEWED_OK`
- **`ActivityType`**: `LOGIN`, `SIMULATION_START`, `SIMULATION_SUBMIT`, `MODULE_COMPLETE`

---

## 3. Daftar Model & Relasi

### 3.1 `User`
Menyimpan akun peserta dan administrator.
- `id` (`String`, PK, `cuid()`)
- `username` (`String`, unique)
- `name` (`String`)
- `passwordHash` (`String`)
- `role` (`Role`, default `USER`)
- `hasCpnsAccess` (`Boolean`, default `true`) — mengatur apakah akun peserta dapat mengakses modul dan paket soal program `CPNS`
- `hasPbjpAccess` (`Boolean`, default `false`) — mengatur apakah akun peserta dapat mengakses modul dan paket soal program `PBJP`
- `activeSessionId` (`String?`) — menyimpan ID sesi aktif tunggal untuk mencegah multi-login bersamaan
- `lastLoginAt` (`DateTime?`) — waktu login berhasil terakhir
- `lastActiveAt` (`DateTime?`) — waktu aktivitas terakhir (diperbarui saat login, mengerjakan simulasi/modul, dan sesi aktif)
- `createdAt` (`DateTime`)
- Relasi: `attempts` (`SimulationAttempt[]`), `moduleProgresses` (`ModuleProgress[]`), `simulationAccesses` (`SimulationAccess[]`), `moduleAccesses` (`ModuleAccess[]`), `activityLogs` (`UserActivityLog[]`), `programAccesses` (`UserProgramAccess[]`)

### 3.1b `LoginAttemptGuard`
Menyimpan penghitung percobaan login gagal dan status penguncian (*brute-force protection*) berdasarkan IP (`ip:...`) dan username (`user:...`).
- `key` (`String`, PK)
- `attempts` (`Int`, default `0`, maksimal `5` percobaan dalam jendela 15 menit)
- `windowStart` (`DateTime`)
- `lockedUntil` (`DateTime?`, penguncian otomatis 15 menit setelah 5 kali gagal)
- `updatedAt` (`DateTime`)

### 3.2 `Module`
Menyimpan struktur kurikulum materi 3 tingkat (Bab → Sub-Bab → Sub-Sub-Bab, total `128` modul: `122` CPNS + `6` PBJP).
- `id` (`String`, PK, `cuid()`)
- `slug` (`String`, unique)
- `title` (`String`)
- `category` (`SkdCategory`)
- `level` (`Int`, default `1`: `1=Bab`, `2=Sub-Bab`, `3=Sub-Sub-Bab`)
- `parentId` (`String?`, self-relation `ModuleHierarchy`, `onDelete: Cascade`)
- `sourceRef` (`String?`)
- `materialPdfUrls` (`Json?`) — daftar URL PDF materi per modul (dapat merujuk `/materi-pdfs/...` maupun `/api/materi-files/[fileId]`)
- `description` (`String`)
- `content` (`String`, `@db.Text`)
- `order` (`Int`, default `0`)
- `program` (`TrackProgram`, default `CPNS`)
- `isRestricted` (`Boolean`, default `false`)
- `createdAt` (`DateTime`)
- Relasi: `parent`, `children`, `exampleQuestions` (`ExampleQuestion[]`), `progresses` (`ModuleProgress[]`), `allowedUsers` (`ModuleAccess[]`)
- Index: `@@index([parentId])`, `@@index([level, category, order])`

### 3.3 `ModuleProgress`
Mencatat status penyelesaian modul per pengguna.
- `id` (`String`, PK)
- `userId` (`String`, FK → `User`, `onDelete: Cascade`)
- `moduleId` (`String`, FK → `Module`, `onDelete: Cascade`)
- `completedAt` (`DateTime`)
- Unique constraint: `@@unique([userId, moduleId])`

### 3.4 `ExampleQuestion`
Bank soal latihan per modul (**1.095 butir soal** terverifikasi: **20 soal gabungan proporsional** di 19 modul induk Bab/`Aspek-Aspek TKP`, **5 soal unik** di 94 modul level terkecil termasuk 16 Aspek TKP, **10 soal** di 3 sub-bab TIU Numerikal 2026 baru, serta **20 soal** di 3 sub-bab Kisi-Kisi 2026 dan 6 modul PBJP).
- `id` (`String`, PK)
- `moduleId` (`String`, FK → `Module`, `onDelete: Cascade`)
- `subCategory` (`String?`), `subSubCategory` (`String?`)
- `questionText`, `optionA`..`optionE`, `explanation` (`@db.Text`)
- `imageUrl` (`String?`, mendukung path aset lokal `/soal-images/figural/*.svg`, `/soal-images/deret-aritmatika/*.svg`, maupun data URI SVG)
- `correctOption` (`String?`, `null` untuk TKP)
- `optionScores` (`Json?`, bobot `1–5` untuk TKP)
- `order` (`Int`)
- Index: `@@index([moduleId, order])`

### 3.5 `Simulation`
Paket ujian simulasi CAT.
- `id` (`String`, PK)
- `slug` (`String`, unique)
- `title`, `description`
- `durationMinutes` (`Int`, default `100`)
- `program` (`TrackProgram`, default `CPNS`)
- `isPublished` (`Boolean`, default `true`)
- `isOfficialFormat` (`Boolean`, default `false`)
- `isRestricted` (`Boolean`, default `false`)
- `passingGradeTwk` (`Int`, default `65`), `passingGradeTiu` (`Int`, default `80`), `passingGradeTkp` (`Int`, default `166`), `passingGradeTotal` (`Int?`, digunakan untuk program `PBJP`)
- `createdAt` (`DateTime`)
- Relasi: `questions` (`SimulationQuestion[]`), `attempts` (`SimulationAttempt[]`), `allowedUsers` (`SimulationAccess[]`)

### 3.6 `SimulationQuestion`
Butir soal di dalam sebuah paket `Simulation` (total **3.067 butir soal** pada **80 paket simulasi**, seluruh butir TWK/TIU/TKP termasuk 650 baris TKP telah diaudit kesesuaian kunci jawaban, bobot skor 1–5, dan pembahasannya).
- `id` (`String`, PK)
- `simulationId` (`String`, FK → `Simulation`, `onDelete: Cascade`)
- `category` (`SkdCategory`), `subtopic` (`String?`)
- `questionText`, `imageUrl?`, `optionA`..`optionE`, `correctOption?`, `optionScores?`, `explanation`, `order`
- Relasi: `answers` (`AttemptAnswer[]`)
- Index: `@@index([simulationId, order])`, `@@index([simulationId, category])`

### 3.7 `SimulationAttempt` & `AttemptAnswer`
Mencatat sesi pengerjaan simulasi oleh peserta dan jawaban per butir soal.
- `SimulationAttempt`: `userId`, `simulationId`, `status`, `startedAt`, `completedAt?`, `twkScore?`, `tiuScore?`, `tkpScore?`, `totalScore?`, `passed?` (Index: `@@index([userId, status, startedAt])`, `@@index([userId, simulationId, status])`).
- `AttemptAnswer`: `attemptId`, `questionId`, `selectedOption?`, `isCorrect?`, `scoreEarned` (unique `[attemptId, questionId]`).

### 3.8 `UploadedPdf`
Menyimpan file PDF materi belajar yang diunggah langsung melalui Admin Panel.
- `id` (`String`, PK, `cuid()`)
- `filename` (`String`), `mimeType` (`String`, default `"application/pdf"`), `data` (`Bytes`), `sizeBytes` (`Int`), `createdAt` (`DateTime`)
- Disajikan melalui `GET /api/materi-files/[fileId]`.

### 3.9 `PdfQuestionReview`
Menyimpan status penandaan (*flag*) dan keterangan teks reviu admin terhadap butir soal di Bank Soal PDF (`/admin/soal`) untuk pelacakan perbaikan soal.
- `questionId` (`String`, PK — merujuk ID butir soal pada `src/lib/pdf-question-bank.json`)
- `isFlagged` (`Boolean`, default `false`)
- `status` (`ReviewStatus`, default `UNREVIEWED`: `UNREVIEWED` | `NEEDS_FIX` | `REVIEWED_OK`)
- `note` (`String`, `@db.Text`, default `""`) — catatan teks perbaikan oleh admin
- `updatedBy` (`String?`) — username admin terakhir yang memperbarui reviu
- `updatedAt` (`DateTime`, `@updatedAt`)

### 3.10 `PdfQuestionOverride`
Menyimpan hasil penyuntingan langsung butir soal Bank Soal PDF dari `/admin/soal` agar persisten di PostgreSQL (termasuk pada deployment *serverless* Vercel).
- `questionId` (`String`, PK)
- `category` (`SkdCategory`), `questionText` (`@db.Text`), `optionA`..`optionE` (`@db.Text`)
- `correctOption` (`String?`), `optionScores` (`Json?`), `explanation` (`@db.Text`)
- `updatedBy` (`String?`), `updatedAt` (`DateTime`, `@updatedAt`)

### 3.11 `SimulationAccess` & `ModuleAccess`
Mengatur hak akses eksklusif per akun peserta (`User`) apabila `Simulation.isRestricted = true` atau `Module.isRestricted = true`.
- `SimulationAccess`: `id`, `simulationId` (FK → `Simulation`), `userId` (FK → `User`), `@@unique([simulationId, userId])`, `@@index([userId])`.
- `ModuleAccess`: `id`, `moduleId` (FK → `Module`), `userId` (FK → `User`), `@@unique([moduleId, userId])`, `@@index([userId])`.

### 3.12 `UserActivityLog`
Mencatat riwayat aktivitas pengguna untuk pemantauan di `/admin/log`.
- `id` (`String`, PK, `cuid()`)
- `userId` (`String`, FK → `User`, `onDelete: Cascade`)
- `type` (`ActivityType`: `LOGIN` | `SIMULATION_START` | `SIMULATION_SUBMIT` | `MODULE_COMPLETE`)
- `detail` (`String?`) — keterangan aktivitas (misalnya judul simulasi/modul atau status login)
- `ipAddress` (`String?`) — alamat IP saat login
- `createdAt` (`DateTime`)
- Index: `@@index([userId, createdAt])`, `@@index([createdAt])`

### 3.13 `Program` & `UserProgramAccess`
Menyimpan daftar program belajar yang dikelola melalui `/admin/program` (`CPNS`, `PBJP`, dan program tambahan lainnya).
- `Program`: `id`, `code` (`String`, unique), `name`, `description`, `isActive` (`Boolean`, default `true`), `isDefault` (`Boolean`, default `false`), `order` (`Int`), `createdAt`, `updatedAt`.
- `UserProgramAccess`: `id`, `userId` (FK → `User`), `programId` (FK → `Program`), `@@unique([userId, programId])`.

---

## 4. Perintah Database
- Sinkronisasi skema ke Neon: `npx prisma db push`
- Generate Prisma Client: `npx prisma generate`
- Menjalankan seeder: `npm run db:seed` (`tsx prisma/seed.ts`)
