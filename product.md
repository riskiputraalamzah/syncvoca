# SyncVoca Journey Product Scope

Dokumen ini menyimpan konteks produk SyncVoca Journey agar implementasi berikutnya tetap konsisten dengan proposal, SWOT, BMC, dan RAB.

## Ringkasan Besar

SyncVoca Journey adalah platform digital untuk membantu transisi siswa disabilitas dari sekolah menuju dunia kerja. Produk ini bukan sekadar game pembelajaran, tetapi ekosistem vokasi-inklusi yang menghubungkan 4 pilar:

- Siswa disabilitas
- Guru atau pendamping sekolah
- Orang tua
- Dunia Usaha dan Dunia Industri (DUDI)

Masalah utama yang diselesaikan:

- Rendahnya kepercayaan industri terhadap produktivitas kandidat disabilitas.
- Skill mismatch antara pelatihan sekolah dan kebutuhan kerja.
- Belum adanya portofolio kompetensi yang objektif, terukur, dan mudah divalidasi industri.
- Monitoring perkembangan siswa masih terpisah antara sekolah, orang tua, dan industri.
- Proses rekrutmen konvensional sering bias dan tidak aksesibel.

Nilai utama SyncVoca Journey:

- Mengubah aktivitas simulasi karier menjadi data kompetensi.
- Membuat portofolio digital siswa yang lebih objektif.
- Memberi bukti ke industri melalui Industry Validation Seal.
- Menyatukan siswa, guru, orang tua, dan DUDI dalam satu alur kerja.
- Menggunakan prinsip Universal Design for Learning (UDL) dan aksesibilitas WCAG 2.1.

## Keputusan Platform

Untuk eksekusi produk awal, jangan membuat banyak aplikasi terpisah.

Keputusan MVP:

- Buat 1 web app utama berbasis PWA.
- Buat 1 backend/API + database.
- Semua role masuk melalui platform yang sama dengan dashboard berbeda berdasarkan role.

Alasan:

- Lebih cepat dibuat dan diuji untuk lomba.
- Lebih mudah demo karena semua alur ada dalam satu produk.
- Bisa dibuka dari laptop, tablet, dan HP.
- Bisa dipasang seperti aplikasi Android melalui PWA.
- Cocok untuk sekolah dan DUDI yang biasanya memakai laptop/dashboard.
- Mengurangi biaya dibanding langsung membuat web, Android native, dan game engine terpisah.

Android native masuk fase lanjutan, bukan MVP. Android baru dipertimbangkan jika produk sudah tervalidasi dan butuh integrasi sensor/input khusus.

## Bentuk Produk Awal

Secara produk, SyncVoca Journey dihitung sebagai 1 aplikasi/platform.

Secara teknis, minimal ada 2 bagian:

- Frontend web/PWA
- Backend API + database

Struktur role dalam satu platform:

- Siswa
- Guru
- Orang tua
- DUDI/Industri
- Admin

Jangan membuat 4 aplikasi terpisah untuk siswa, guru, orang tua, dan DUDI pada tahap awal.

## Alur Utama Produk

Alur besar berdasarkan workflow proposal:

1. Inisiasi
   - Siswa registrasi.
   - Profil disabilitas dan kebutuhan aksesibilitas dicatat.
   - Sistem menyesuaikan mode akses seperti teks besar, audio mode, kontras tinggi, atau input sederhana.

2. Evaluasi
   - Siswa menjalankan simulasi karier berbasis game.
   - Aktivitas game menghasilkan skor dan indikator kompetensi.
   - Data dipetakan ke aspek kognitif, motorik, ketelitian, ketahanan kerja, atau indikator vokasi lain.

3. Sinkronisasi
   - Guru melihat dashboard perkembangan.
   - Orang tua melihat ringkasan progres anak.
   - Sistem membantu menyelaraskan pendampingan sekolah dan rumah.

4. Validasi
   - DUDI melihat talent pool dan portofolio siswa.
   - DUDI dapat memberi validasi pada kompetensi atau modul simulasi tertentu.
   - Validasi ditampilkan sebagai Industry Validation Seal.

5. Outcome
   - Siswa memiliki portofolio digital.
   - DUDI menemukan kandidat yang lebih siap.
   - Sekolah memiliki data evaluasi vokasi yang lebih objektif.
   - Orang tua mendapat transparansi perkembangan.

## Role dan Kebutuhan

### Siswa

Kebutuhan:

- Masuk ke platform dengan pengalaman sederhana.
- Memilih atau menjalankan simulasi karier.
- Melihat progres, badge, skor, dan portofolio.
- Menggunakan mode aksesibilitas sesuai kebutuhan.

Fitur MVP:

- Dashboard siswa.
- Daftar simulasi/game.
- Halaman game sederhana.
- Hasil skor dan progres.
- Portofolio digital pribadi.

### Guru

Kebutuhan:

- Memantau progres siswa.
- Melihat data kompetensi berdasarkan game/simulasi.
- Memberi catatan pendampingan.
- Membantu validasi awal dari sisi sekolah.

Fitur MVP:

- Dashboard guru.
- Daftar siswa.
- Detail progres siswa.
- Catatan pendampingan.
- Ringkasan indikator kompetensi.

### Orang Tua

Kebutuhan:

- Melihat perkembangan anak dalam bahasa yang mudah dipahami.
- Mengetahui kekuatan, area latihan, dan rekomendasi pendampingan.

Fitur MVP:

- Dashboard orang tua.
- Ringkasan progres anak.
- Riwayat aktivitas.
- Rekomendasi sederhana dari guru/sistem.

### DUDI/Industri

Kebutuhan:

- Melihat talent pool siswa yang sudah memiliki portofolio.
- Melihat kompetensi yang relevan dengan lowongan.
- Membuka lowongan inklusif.
- Memberi validasi kompetensi atau modul simulasi.

Fitur MVP:

- Dashboard DUDI.
- Talent pool.
- Detail portofolio siswa.
- Manajemen lowongan inklusif.
- Validasi kompetensi versi sederhana.

### Admin

Kebutuhan:

- Mengelola akun dan data master.
- Mengelola sekolah, siswa, DUDI, game, indikator, dan lowongan.
- Melihat statistik sistem.

Fitur MVP:

- Dashboard admin.
- Manajemen user.
- Manajemen sekolah.
- Manajemen indikator kompetensi.
- Manajemen lowongan.

## Modul MVP

Modul yang perlu ada untuk demo produk awal:

1. Landing page
   - Menjelaskan SyncVoca Journey.
   - Menampilkan workflow 5 tahap.
   - Menampilkan CTA login/portal.

2. Authentication dan role-based access
   - Login.
   - Role siswa, guru, orang tua, DUDI, admin.
   - Redirect dashboard sesuai role.

3. Dashboard siswa
   - Ringkasan progres.
   - Daftar simulasi.
   - Portofolio.

4. Game/simulasi karier sederhana
   - Minimal 1 sampai 3 game web.
   - Contoh awal: Logic Quest, Data Entry Simulation, Circuit Master.
   - Skor game harus disimpan.

5. Dashboard guru
   - Data siswa.
   - Detail progres.
   - Catatan dan rekomendasi.

6. Dashboard orang tua
   - Ringkasan progres anak.
   - Riwayat aktivitas.

7. Dashboard DUDI
   - Talent pool.
   - Lowongan inklusif.
   - Industry Validation Seal sederhana.

8. Portofolio digital
   - Profil siswa.
   - Kompetensi.
   - Hasil simulasi.
   - Badge/sertifikat internal.

9. Lowongan karier inklusif
   - Daftar lowongan.
   - Filter kategori disabilitas atau kebutuhan dukungan.
   - Status remote/hybrid/onsite.

## Modul Fase Lanjutan

Fitur berikut jangan dipaksakan di MVP kecuali memang ada waktu:

- Android native.
- Unity/game engine penuh.
- Eye tracking.
- Voice command kompleks.
- AI rekomendasi karier.
- Offline sync penuh.
- Sertifikasi keamanan formal.
- Integrasi pemerintah/kementerian.
- Sistem job placement fee produksi.
- Multi-tenant SaaS sekolah skala besar.

Fitur tersebut tetap penting, tetapi masuk fase 2 atau fase 3 setelah alur MVP terbukti.

## Prinsip Data

Data inti yang perlu disiapkan:

- User
- Role
- School
- StudentProfile
- AccessibilityPreference
- DisabilityProfile
- Game
- GameSession
- CompetencyIndicator
- CompetencyScore
- Portfolio
- TeacherNote
- ParentAccess
- Company
- JobPosting
- IndustryValidation

Prinsip penting:

- Data disabilitas dan kondisi anak adalah data sensitif.
- Jangan tampilkan detail medis secara bebas ke DUDI.
- DUDI cukup melihat kompetensi, dukungan kerja yang dibutuhkan, portofolio, dan kesiapan kerja.
- Guru/admin memiliki akses lebih luas dibanding DUDI.
- Harus ada kontrol akses berdasarkan role.

## Prinsip Database RDBMS

Jika backend memakai RDBMS, schema wajib dirancang dengan normalisasi yang jelas. Jangan menyimpan semua data siswa, role, skor, catatan, lowongan, dan validasi dalam satu tabel besar.

Entitas awal yang perlu dipisahkan:

- `users` untuk akun login.
- `roles` atau enum role untuk siswa, guru, orang tua, DUDI, dan admin.
- `schools` untuk institusi pendidikan.
- `student_profiles` untuk data profil siswa.
- `accessibility_preferences` untuk preferensi aksesibilitas siswa.
- `disability_profiles` untuk data kebutuhan khusus yang benar-benar diperlukan.
- `companies` untuk DUDI.
- `games` untuk master simulasi.
- `competency_indicators` untuk indikator vokasi.
- `game_sessions` untuk riwayat sesi simulasi.
- `competency_scores` untuk skor per indikator.
- `teacher_notes` untuk catatan internal pendampingan.
- `parent_links` untuk hubungan orang tua dan siswa.
- `portfolios` untuk ringkasan portofolio yang boleh dibagikan.
- `job_postings` untuk lowongan inklusif.
- `industry_validations` untuk validasi DUDI.

Aturan akses:

- DUDI tidak boleh membaca data medis/detail disabilitas yang tidak relevan.
- DUDI hanya melihat portofolio, kompetensi, dukungan kerja yang diperlukan, status kesiapan, dan validasi.
- Catatan internal guru tidak otomatis menjadi data publik.
- Data sensitif harus dipisah dari data yang dipakai untuk talent pool.
- Relasi many-to-many harus memakai join table, bukan array string mentah.

Normalisasi minimal:

- Hindari duplikasi data user di tabel siswa/guru/orang tua/DUDI.
- Simpan skor sebagai fakta per sesi dan indikator.
- Simpan master indikator secara terpisah agar game baru bisa memakai indikator yang sama.
- Simpan validasi industri terpisah dari skor internal sekolah.
- Simpan lowongan dan kebutuhan dukungan kerja dalam struktur yang bisa difilter.

## Model Bisnis

Berdasarkan BMC dan proposal:

- Freemium untuk siswa.
- Gratis/subsidi untuk SLB negeri.
- SaaS berbayar untuk sekolah inklusi swasta atau institusi premium.
- B2B subscription untuk DUDI yang ingin mengakses talent pool dan laporan kuota disabilitas.
- Industry Validation Seal sebagai layanan validasi modul/kompetensi.
- Job placement fee sebagai potensi pendapatan saat penempatan kerja berhasil.
- Grant, CSR, atau B2G untuk dukungan pendanaan.

Untuk MVP, model bisnis tidak perlu langsung diproses pembayaran online. Cukup siapkan struktur produk yang bisa menjelaskan:

- Siapa pengguna gratis.
- Siapa pelanggan berbayar.
- Apa value untuk sekolah.
- Apa value untuk industri.

## Risiko dan Mitigasi

### Kompleksitas fitur aksesibilitas

Risiko:

- Terlalu banyak target disabilitas sekaligus membuat MVP lambat selesai.

Mitigasi:

- Mulai dari aksesibilitas web dasar: keyboard navigation, kontras jelas, teks terbaca, mode audio sederhana, layout responsif.
- Game pertama dibuat sederhana tetapi data kompetensinya jelas.

### Ketergantungan internet

Risiko:

- SLB daerah mungkin tidak selalu memiliki internet stabil.

Mitigasi:

- MVP tetap online dulu.
- Rancang data game session agar nanti mudah dibuat offline queue/sync.

### Keamanan data sensitif

Risiko:

- Data anak dan data disabilitas sensitif.

Mitigasi:

- Role-based access sejak awal.
- Jangan simpan data medis detail yang tidak diperlukan.
- Pisahkan portofolio publik/industri dari catatan internal guru.

### Stigma industri

Risiko:

- Industri belum percaya pada hasil game.

Mitigasi:

- Tampilkan indikator kompetensi yang konkret, bukan hanya skor game.
- Buat portofolio siswa dengan riwayat aktivitas dan bukti performa.
- Industry Validation Seal disajikan sebagai bukti validasi mitra.

## Prioritas Eksekusi

Urutan yang disarankan:

1. Setup project web/PWA dan backend.
2. Buat design system dasar.
3. Buat auth dan role.
4. Buat landing page dan portal login.
5. Buat dashboard layout umum.
6. Buat dashboard siswa.
7. Buat game/simulasi pertama.
8. Simpan hasil game menjadi skor kompetensi.
9. Buat dashboard guru untuk monitoring.
10. Buat portofolio digital siswa.
11. Buat dashboard DUDI dan lowongan.
12. Buat dashboard orang tua.
13. Tambah admin panel.
14. Rapikan aksesibilitas, responsif, dan demo flow.

## Checkpoint Implementasi

### Sprint 0 - Foundation

Status: selesai.

- Project React + TypeScript + Vite dibuat di `syncvoca-journey`.
- Tailwind CSS, struktur shadcn/ui-compatible, React Router, TanStack Query, dan PWA manifest sudah terpasang.
- Landing page dan dashboard shell awal dibuat.
- Route dashboard berat dibuat lazy untuk menjaga performa landing.

### Sprint 1 - Portal Role-Based

Status: selesai.

- `/portal` menjadi jalur masuk demo.
- Role siswa, guru, orang tua, DUDI, dan admin sudah tersedia.
- `/dashboard/:roleId` menampilkan dashboard berbeda berdasarkan role.
- Data role dipusatkan agar nanti backend lebih mudah masuk.

### Sprint 2 - Logic Quest MVP

Status: berjalan, fase game, portofolio, catatan guru, ringkasan orang tua, validasi DUDI, talent pool, lowongan DUDI, dan admin data master awal selesai.

- `/game/logic-quest` sudah dibuat sebagai simulasi karier pertama.
- Game tidak memakai timer agar ramah aksesibilitas.
- Hasil game awalnya memakai localStorage, dan sekarang sudah punya jalur API `game_sessions` saat backend hidup.
- Skor kompetensi dipisah per indikator: ketelitian, logika, dan konsistensi.
- Dashboard siswa dan guru membaca hasil session terbaru.
- `/portfolio/student-nadia` sudah dibuat sebagai portofolio siswa berbasis hasil simulasi.
- Portofolio hanya menampilkan data kompetensi, bukti simulasi, readiness score, dan dukungan kerja relevan.
- Portofolio menegaskan guardrail privasi: detail medis, catatan internal guru, dan data keluarga tidak dibagikan ke DUDI.
- `/teacher-notes/student-nadia` sudah dibuat untuk catatan pendampingan guru yang terstruktur.
- Catatan guru disimpan sebagai data internal dan tidak otomatis masuk ke portofolio DUDI.
- `/validation/student-nadia` sudah dibuat untuk validasi DUDI dan Industry Validation Seal.
- Validasi DUDI disimpan terpisah dari skor internal sekolah dan hanya memakai snapshot portofolio yang boleh dibagikan.
- `/history/student-nadia` sudah dibuat untuk riwayat simulasi dengan search, filter, sorting, pagination, dan timeline portofolio.
- `/talent-pool` sudah dibuat untuk DUDI dengan search/filter kandidat berbasis kompetensi dan guardrail data sensitif.
- `/jobs` sudah dibuat untuk manajemen lowongan inklusif DUDI dengan status aktif, draft, dan ditutup.
- Dashboard DUDI membaca ringkasan lowongan dari storage mock, bukan angka statis.
- Talent pool sudah menampilkan konteks lowongan aktif agar workflow DUDI lebih nyambung.
- `/parent/student-nadia` sudah dibuat untuk ringkasan orang tua yang aman: progres anak, aktivitas terakhir, rencana pendampingan rumah, dan guardrail privasi keluarga.
- Dashboard orang tua membaca ringkasan session simulasi, bukan angka statis.
- `/admin/data-master` sudah dibuat untuk mengelola master user, sekolah, DUDI, game, dan indikator kompetensi.
- Dashboard admin membaca ringkasan data master dari storage mock, bukan angka statis.
- Data master admin sengaja dipisah per entitas agar mudah dipindah ke tabel RDBMS: `users`, `schools`, `companies`, `games`, dan `competency_indicators`.
- Tabel prioritas mulai memakai TanStack Table agar workflow dashboard lebih proper dan siap bertambah data.
- Bentuk data sengaja dipisah agar mudah dipindah ke schema RDBMS normal.

### Sprint 3 - Backend Foundation

Status: berjalan, fondasi API dan database sudah disiapkan.

- Backend dipisah ke folder `syncvoca-api`.
- Stack backend memakai Node.js, TypeScript, Express, Prisma, SQLite untuk dev, dan PostgreSQL Supabase untuk production.
- Target deploy backend adalah Cloud Run dengan Dockerfile stateless.
- Prisma schema dipisah menjadi `schema.sqlite.prisma` dan `schema.postgres.prisma` agar provider database explicit.
- Struktur tabel awal sudah dinormalisasi untuk user, role, sekolah, DUDI, profil siswa, preferensi aksesibilitas, profil disabilitas, game, indikator, session, skor kompetensi, catatan guru, portofolio, lowongan, validasi industri, dan audit log.
- Relasi many-to-many memakai join table seperti `user_roles`, `game_indicators`, `job_competency_needs`, `job_support_tags`, dan `parent_student_links`.
- Data sensitif siswa tetap dipisah dari portofolio/talent pool yang akan dibaca DUDI.
- Endpoint awal tersedia untuk health check, readiness, meta API, dan admin data-master read model.
- Admin data-master backend sudah punya create, update, dan soft-archive untuk user, sekolah, DUDI, game, dan indikator.
- Mutation admin memakai validasi Zod dan transaksi Prisma agar relasi role serta game-indicator tetap masuk lewat tabel normalisasi.
- Frontend `/admin/data-master` sudah membaca backend API via TanStack Query saat `syncvoca-api` hidup.
- Form tambah data master admin sudah mengirim create request ke API; fallback localStorage tetap ada untuk demo offline.
- Auth skeleton dan RBAC admin sudah aktif di backend: admin route butuh header demo `x-syncvoca-user-id` dan role `admin`.
- Guardrail auth saat ini masih demo-only; sebelum production publik harus diganti Supabase Auth/JWT verification.
- Endpoint `GET/POST /api/v1/game-sessions` sudah dibuat agar Logic Quest menyimpan session dan skor kompetensi ke RDBMS.
- Frontend Logic Quest sudah memakai API game session saat backend hidup, dengan fallback localStorage untuk demo offline.
- Raw game session tidak dibuka ke DUDI; DUDI tetap diarahkan ke portofolio/talent pool sebagai read model aman.
- Endpoint `GET /api/v1/portfolios/:studentProfileId` sudah dibuat sebagai read model portofolio aman untuk DUDI.
- Halaman Portofolio, Talent Pool, dan Validasi DUDI sudah memakai portfolio API saat backend hidup, dengan fallback lokal untuk demo offline.
- Checklist QA manual disimpan di `.agent/qa.md`.
- Catatan backend detail disimpan di `.agent/backend.md`.

Untuk demo lomba, alur minimal yang harus bisa ditunjukkan:

- Siswa login.
- Siswa main simulasi.
- Skor tersimpan.
- Guru melihat progres.
- Orang tua melihat ringkasan progres dan rekomendasi pendampingan rumah.
- Portofolio siswa terbentuk.
- DUDI melihat talent pool/portofolio.
- DUDI memberi validasi sederhana.
- Admin melihat dan menambah data master inti untuk user, sekolah, DUDI, game, dan indikator.

## Batasan Penting

- Jangan mulai dengan banyak aplikasi.
- Jangan mulai dari Android native.
- Jangan membuat dashboard yang hanya statis tanpa alur data.
- Jangan membuat game terlalu kompleks jika skor dan portofolio belum jalan.
- Jangan tampilkan data sensitif siswa ke DUDI tanpa filter.
- Jangan menyebut produk hanya sebagai game edukasi; posisikan sebagai ekosistem vokasi-inklusi.

## Definisi Selesai untuk MVP

MVP dianggap cukup untuk tahap awal jika:

- Ada 1 web app/PWA yang bisa dibuka di desktop dan mobile.
- Ada role siswa, guru, orang tua, DUDI, dan admin.
- Ada minimal 1 simulasi/game yang menghasilkan skor.
- Skor masuk ke dashboard dan portofolio.
- Guru bisa memantau siswa.
- Orang tua bisa melihat ringkasan.
- DUDI bisa melihat talent pool dan lowongan.
- Ada konsep Industry Validation Seal sederhana.
- UI sudah aksesibel secara dasar dan nyaman dipakai.
