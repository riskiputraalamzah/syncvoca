# SyncVoca Journey QA Checklist

Dokumen ini menjadi pegangan QA manual untuk MVP SyncVoca Journey.

## Setup QA Lokal

Terminal 1:

```bash
cd "D:\SCHOOL\LOMBA\SYNC VOCA\web-apps\syncvoca-api"
corepack pnpm db:generate:sqlite
corepack pnpm db:init:sqlite
corepack pnpm db:seed:sqlite
$env:CORS_ORIGIN="http://localhost:5173,http://localhost:5174"
corepack pnpm start
```

Terminal 2:

```bash
cd "D:\SCHOOL\LOMBA\SYNC VOCA\web-apps\syncvoca-journey"
corepack pnpm dev -- --host 127.0.0.1
```

Jika Vite memilih port selain `5173`, buka URL yang tampil di terminal.

## Smoke Test API

- `GET /healthz` harus `200`.
- `GET /readyz` harus `200` dan `databaseProvider=sqlite`.
- `GET /api/v1/admin/master-summary` tanpa header harus `401`.
- `GET /api/v1/admin/master-summary` dengan `x-syncvoca-user-id=user-student-nadia` harus `403`.
- `GET /api/v1/admin/master-summary` dengan `x-syncvoca-user-id=user-platform-admin` harus `200`.
- `GET /api/v1/game-sessions?studentProfileId=student-nadia` dengan `x-syncvoca-user-id=user-student-nadia` harus `200`.
- `GET /api/v1/game-sessions?studentProfileId=student-nadia` dengan `x-syncvoca-user-id=user-dudi-techcorp` harus `403`.
- `GET /api/v1/portfolios/student-nadia` dengan `x-syncvoca-user-id=user-dudi-techcorp` harus `200`.

## QA Flow Utama

1. Buka `/portal`.
2. Masuk sebagai siswa.
3. Buka Logic Quest.
4. Selesaikan semua pertanyaan.
5. Pastikan hasil menampilkan `SyncVoca API` saat backend hidup.
6. Buka dashboard siswa.
7. Pastikan skor/session terbaru terbaca.
8. Buka `/history/student-nadia`.
9. Pastikan riwayat session muncul, bisa dicari, disortir, dan difilter.
10. Buka `/portfolio/student-nadia`.
11. Pastikan badge `Portfolio API` tampil saat backend hidup.
12. Pastikan portofolio menampilkan readiness, kompetensi, bukti simulasi, dukungan kerja, dan guardrail privasi.
13. Buka `/talent-pool`.
14. Pastikan Nadia tampil sebagai kandidat dan badge `Portfolio API` terlihat.
15. Buka `/admin/data-master`.
16. Pastikan badge `API aktif` tampil saat backend hidup.
17. Tambah satu data indikator atau sekolah.
18. Refresh halaman dan pastikan data tetap muncul jika backend masih hidup.

## Guardrail Privasi

Saat QA halaman DUDI atau talent pool, pastikan tidak ada:

- Detail medis atau diagnosis.
- Catatan internal guru.
- Data keluarga atau relasi orang tua.
- Raw game session detail selain bukti performa yang diringkas.

## Known MVP Constraint

- Auth masih demo header, belum Supabase Auth/JWT.
- Jawaban per soal Logic Quest belum disimpan sebagai tabel terpisah; yang dipersist adalah session, skor total, jawaban benar, dan skor per indikator.
- Teacher notes, job postings, dan industry validations masih sebagian memakai localStorage.
- Browser automation Codex sempat crash saat membuka Vite, tetapi route frontend merespons `200` via HTTP dan build production lolos.
