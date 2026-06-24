# SyncVoca Journey Backend Notes

Dokumen ini menjadi pegangan backend SyncVoca Journey supaya sprint berikutnya tetap konsisten.

## Keputusan Stack

- Folder backend: `syncvoca-api`.
- Runtime: Node.js + TypeScript + Express.
- ORM: Prisma.
- Development database: SQLite.
- Production database: Supabase PostgreSQL.
- Deployment target: Google Cloud Run.
- API base target: `/api/v1`.

Alasan:

- SQLite mempercepat dev lokal dan demo tanpa provisioning database.
- PostgreSQL cocok untuk production karena relasi data SyncVoca cukup kuat, butuh integrity constraint, dan akan tumbuh ke reporting.
- Supabase memberi managed PostgreSQL, backup, connection string, dan opsi auth/storage/RLS untuk fase lanjutan.
- Cloud Run cocok untuk container API stateless yang scale on demand.

## Pola Prisma

Backend memakai dua schema Prisma:

- `prisma/schema.sqlite.prisma` untuk local development.
- `prisma/schema.postgres.prisma` untuk production/Supabase.

Provider database di Prisma tidak ideal diganti via env, jadi schema dipisah agar explicit dan aman.

Command lokal:

```bash
corepack pnpm install
Copy-Item .env.example .env
corepack pnpm db:generate:sqlite
corepack pnpm db:init:sqlite
corepack pnpm db:seed:sqlite
corepack pnpm dev
```

Command production build:

```bash
corepack pnpm db:generate:postgres
corepack pnpm build
```

Catatan Windows:

- `db:init:sqlite` sengaja menjadi jalur utama lokal karena `prisma db push` sempat terkena schema-engine error di environment ini.
- `db:init:sqlite` membuat SQL dari schema diff lalu mengeksekusinya ke SQLite.

## Normalisasi Database

Model awal sengaja dipisah agar tidak ada satu tabel besar untuk semua data.

Entitas inti:

- `users`
- `roles`
- `user_roles`
- `schools`
- `companies`
- `student_profiles`
- `accessibility_preferences`
- `disability_profiles`
- `parent_student_links`
- `games`
- `competency_indicators`
- `game_indicators`
- `game_sessions`
- `competency_scores`
- `teacher_notes`
- `portfolios`
- `job_postings`
- `job_competency_needs`
- `job_support_tags`
- `industry_validations`
- `audit_logs`

Relasi many-to-many wajib memakai join table:

- User dan role: `user_roles`.
- Game dan indikator: `game_indicators`.
- Lowongan dan kebutuhan kompetensi: `job_competency_needs`.
- Lowongan dan support tags: `job_support_tags`.
- Orang tua dan siswa: `parent_student_links`.

Aturan data sensitif:

- Detail disabilitas siswa berada di `disability_profiles`.
- Portofolio DUDI tidak boleh membaca data medis/detail disabilitas secara bebas.
- Catatan guru tetap internal di `teacher_notes`.
- DUDI hanya butuh kompetensi, bukti simulasi, readiness, support kerja yang relevan, dan validasi.

## Endpoint Awal

Endpoint yang sudah disiapkan:

- `GET /healthz`
- `GET /readyz`
- `GET /api/v1/meta`
- `GET /api/v1/me`
- `GET /api/v1/game-sessions?studentProfileId=student-nadia`
- `POST /api/v1/game-sessions`
- `GET /api/v1/portfolios/student-nadia`
- `GET /api/v1/admin/master-summary`
- `GET /api/v1/admin/data-master`

Auth/RBAC MVP:

- Admin routes dilindungi middleware `authenticateRequest` dan `requireRole('admin')`.
- Mode auth saat ini adalah `AUTH_MODE=demo`.
- Demo auth membaca header `x-syncvoca-user-id`.
- `user-platform-admin` bisa mengakses admin route.
- User non-admin seperti `user-student-nadia` mendapat `403`.
- Request tanpa header mendapat `401`.
- Ini belum final production auth; sebelum public deploy, ganti header demo dengan Supabase Auth/JWT verification.

Game session endpoint:

- `POST /api/v1/game-sessions` menyimpan hasil Logic Quest ke `game_sessions` dan `competency_scores`.
- Payload menerima `gameCode`, `studentProfileId`, waktu mulai/selesai, skor total, jumlah jawaban benar, dan skor per indikator.
- Jawaban per soal belum dipersist sebagai tabel terpisah; jika diperlukan untuk audit detail, tambahkan tabel normalized seperti `game_session_answers`.
- Siswa hanya boleh membuat session untuk profilnya sendiri.
- Guru/orang tua/admin bisa membaca session sesuai relasi dasar.
- DUDI tidak boleh membaca raw session; DUDI membaca bukti kompetensi melalui portofolio/talent pool.

Portfolio read model:

- `GET /api/v1/portfolios/:studentProfileId` mengembalikan readiness, kompetensi, bukti simulasi, support kerja, dan privacy notes.
- Endpoint ini tidak memilih `disability_profiles`, `teacher_notes`, atau data keluarga.
- DUDI boleh membaca portofolio yang sudah `published`.
- Readiness dan kompetensi dihitung dari `game_sessions` dan `competency_scores`.

Admin data-master endpoint sudah tersedia untuk read model dan mutation dasar:

- User: create, update, soft-archive.
- Sekolah: create, update, soft-archive.
- DUDI/company: create, update, soft-archive.
- Game: create, update, soft-archive, termasuk relasi indikator lewat join table.
- Indikator kompetensi: create, update, soft-archive.

`DELETE` sengaja tidak hard delete karena data master dapat punya relasi historis ke session, skor, portofolio, lowongan, dan audit log.

## Cloud Run dan Supabase

Environment production minimal:

- `NODE_ENV=production`
- `PORT=8080`
- `DATABASE_PROVIDER=postgresql`
- `DATABASE_URL=<Supabase PostgreSQL connection string>`
- `CORS_ORIGIN=<frontend production origin>`

Dockerfile backend sudah memakai schema PostgreSQL saat build.

Catatan production:

- Jalankan migration deploy saat rollout backend production.
- Simpan secret di Google Secret Manager atau secret environment Cloud Run, bukan di repo.
- Pertimbangkan Supabase connection pooling saat traffic mulai naik.
- Audit akses data sebelum membuka talent pool ke DUDI production.

## Next Backend Steps

Urutan eksekusi berikutnya yang paling masuk akal:

1. Buat endpoint portfolio read model dengan filter data sensitif.
2. Buat endpoint teacher notes internal.
3. Buat endpoint job posting dan industry validation.
4. Tambahkan migration production PostgreSQL dan jalur deploy Cloud Run.
5. Ganti demo auth header dengan Supabase Auth/JWT verification.
6. Tambahkan test untuk service penting dan akses role sensitif.

Step yang sudah selesai setelah fondasi API:

- Admin data-master frontend sudah membaca API melalui TanStack Query.
- Form tambah data admin sudah mengirim create request ke backend saat API aktif.
- Fallback localStorage tetap tersedia agar demo frontend tidak mati saat API belum dijalankan.
- Auth skeleton dan RBAC admin sudah aktif dengan header demo `x-syncvoca-user-id`.
- Logic Quest sudah menyimpan game session ke API saat backend aktif, dengan fallback localStorage untuk demo offline.
- Portfolio read model sudah aktif dan dipakai frontend portfolio/talent pool/validasi.

## Guardrail Developer

- Jangan ubah schema menjadi denormalized JSON besar kecuali ada alasan kuat.
- Jangan expose `disability_profiles` ke route DUDI.
- Jangan membuat migration production dari SQLite file.
- Generate Prisma client sesuai target database sebelum build/run.
- API harus tetap stateless agar cocok di Cloud Run.
