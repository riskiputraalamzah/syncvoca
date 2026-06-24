# SyncVoca Journey UI/UX and Dashboard Design Guide

Dokumen ini menjadi pegangan styling, UI/UX, dan pilihan library React untuk implementasi SyncVoca Journey.

## Arah Desain

SyncVoca Journey harus terasa sebagai platform vokasi-inklusi yang:

- Terpercaya untuk sekolah dan DUDI.
- Ramah untuk siswa disabilitas.
- Jelas untuk guru dan orang tua.
- Profesional untuk dashboard monitoring dan talent pool.
- Tidak terasa seperti landing page marketing kosong.

Gaya visual:

- Bersih, terang, dan mudah dibaca.
- Modern tetapi tetap utilitarian.
- Dashboard padat tetapi tidak ramai.
- Fokus pada workflow, data kompetensi, progres siswa, dan aksi penting.
- Hindari UI yang terlalu dekoratif.

## Platform UI

Rekomendasi frontend:

- React + TypeScript.
- Vite untuk eksekusi cepat dan PWA.
- Tailwind CSS untuk styling.
- shadcn/ui untuk komponen dashboard.
- lucide-react untuk icon.
- TanStack Table untuk tabel/data grid.
- Recharts untuk grafik dashboard.
- React Hook Form + Zod untuk form dan validasi.
- TanStack Query untuk data fetching/server state.
- React Router untuk routing jika memakai Vite SPA.

Prinsip performa web:

- Gunakan route-level code splitting untuk halaman berat seperti dashboard yang memakai chart.
- Jangan memuat library chart atau tabel besar di landing page jika tidak dipakai.
- Pisahkan data mock besar dari komponen UI jika mulai membesar.
- Gunakan skeleton/loading state untuk route lazy.
- Hindari animasi berat dan background dekoratif yang tidak membantu workflow.
- Audit bundle setiap kali menambahkan library besar.
- Utamakan komponen sederhana dan data-driven sebelum menambahkan abstraction yang mahal.

Alasan memilih stack ini:

- shadcn/ui menyediakan komponen yang bisa dikustom dan contoh dashboard resmi.
- TanStack Table cocok untuk talent pool, daftar siswa, lowongan, dan tabel monitoring.
- Recharts cocok untuk grafik progres kompetensi.
- React Hook Form ringan untuk form kompleks seperti profil siswa, catatan guru, dan lowongan.
- Tailwind memudahkan konsistensi token warna, spacing, dan responsive layout.

Referensi resmi yang dicek pada 2026-06-24:

- shadcn/ui dashboard example: https://ui.shadcn.com/examples/dashboard
- shadcn/ui blocks: https://ui.shadcn.com/blocks
- TanStack Table React docs: https://tanstack.com/table/v8/docs/framework/react/react-table
- Recharts: https://recharts.org/
- React Hook Form docs: https://react-hook-form.com/docs

## Prinsip Aksesibilitas

Target minimal:

- Mengikuti prinsip WCAG 2.1 AA.
- Semua halaman bisa diakses keyboard.
- Fokus keyboard harus terlihat jelas.
- Warna teks harus kontras.
- Jangan mengandalkan warna saja untuk status.
- Button dan input harus punya label yang jelas.
- Icon-only button wajib punya tooltip atau aria-label.
- Hindari animasi berlebihan.
- Sediakan preferensi reduce motion.
- Teks utama minimal 14-16px.
- Area klik/tap minimal nyaman untuk tablet/HP.

Mode aksesibilitas yang disiapkan di UI:

- High contrast.
- Large text.
- Reduced motion.
- Audio/text mode untuk instruksi game.
- Simplified mode untuk layout yang lebih sederhana.

Untuk MVP, mode ini boleh dimulai sebagai preferensi UI dasar, tidak harus langsung sempurna di semua skenario.

## Layout Umum

Landing/public page:

- Navbar sederhana: logo, Workflow, Game, Monitoring, Lowongan, Login.
- Hero langsung menampilkan SyncVoca Journey sebagai produk utama.
- Tampilkan workflow 5 tahap.
- Tampilkan simulasi karier dan dashboard monitoring.
- Tampilkan lowongan inklusif.
- Jangan membuat landing page terlalu panjang tanpa fungsi.

Dashboard:

- Sidebar kiri untuk desktop.
- Bottom navigation atau collapsed menu untuk mobile.
- Topbar berisi judul halaman, pencarian, notifikasi, dan profil.
- Konten utama memakai grid responsif.
- Kartu dipakai untuk item berulang, statistik, atau panel ringkas.
- Jangan menaruh card di dalam card.
- Gunakan border radius maksimal 8px untuk kartu dan panel.
- Gunakan spacing yang konsisten.

## Role-Based Dashboard

### Dashboard Siswa

Fokus:

- Aktivitas hari ini.
- Simulasi yang bisa dimainkan.
- Progress ringkas.
- Badge/achievement.
- Portofolio.

Komponen utama:

- Progress summary.
- Game cards.
- Recent activity.
- Skill badges.
- CTA "Mulai Simulasi".

### Dashboard Guru

Fokus:

- Monitoring kelas/siswa.
- Data kompetensi.
- Catatan pendampingan.
- Siswa yang butuh perhatian.

Komponen utama:

- Student table.
- Progress chart.
- Competency matrix.
- Teacher notes.
- Alert siswa dengan progres turun atau belum aktif.

### Dashboard Orang Tua

Fokus:

- Ringkasan yang mudah dipahami.
- Perkembangan anak.
- Saran pendampingan.

Komponen utama:

- Child progress overview.
- Activity timeline.
- Strength and improvement areas.
- Teacher recommendations.

### Dashboard DUDI

Fokus:

- Talent pool.
- Portofolio kandidat.
- Lowongan.
- Validasi industri.

Komponen utama:

- Talent table/grid.
- Filter kompetensi.
- Job posting management.
- Candidate profile.
- Validation seal action.

### Dashboard Admin

Fokus:

- Kelola sistem.
- Kelola akun dan data master.
- Statistik penggunaan.

Komponen utama:

- User management table.
- School/company management.
- Game and competency indicator management.
- Platform metrics.

## Warna

Gunakan palet yang profesional tetapi tetap inklusif. Hindari tampilan yang terlalu didominasi satu warna biru gelap.

Rekomendasi token:

- Background utama: #F7FAFC atau #F8FAFC
- Surface/card: #FFFFFF
- Text utama: #0F172A
- Text sekunder: #475569
- Border: #E2E8F0
- Primary: #2563EB
- Secondary/teal: #0D9488
- Success: #16A34A
- Warning: #D97706
- Danger: #DC2626
- Purple accent: #7C3AED
- Soft info background: #EFF6FF
- Soft success background: #ECFDF5
- Soft warning background: #FFFBEB

Penggunaan:

- Primary biru untuk aksi utama.
- Teal untuk aksesibilitas/inklusi.
- Green untuk validasi/sukses.
- Amber untuk rekomendasi/peringatan ringan.
- Purple hanya sebagai aksen badge atau kategori.

Jangan gunakan gradient berat sebagai identitas utama dashboard.

## Tipografi

Rekomendasi:

- Font utama: Inter, Plus Jakarta Sans, atau system font.
- Heading dashboard tidak perlu terlalu besar.
- Gunakan hirarki jelas:
  - Page title: 24-30px.
  - Section title: 18-20px.
  - Card title: 14-16px.
  - Body: 14-16px.
  - Caption/meta: 12-13px.

Aturan:

- Letter spacing 0.
- Jangan scale font berdasarkan viewport width.
- Pastikan teks button tidak terpotong.
- Label form harus jelas.

## Komponen Standar

Gunakan komponen berikut sebagai standar:

- Button
- Icon button
- Input
- Select
- Checkbox
- Switch
- Tabs
- Dialog
- Drawer/Sheet
- Tooltip
- Badge
- Card
- Table
- Pagination
- Breadcrumb
- Sidebar
- Toast
- Progress
- Skeleton
- Chart container

Preferensi icon:

- Pakai lucide-react.
- Gunakan icon umum seperti User, Users, Briefcase, GraduationCap, Building2, Gamepad2, ChartNoAxesCombined, ShieldCheck, Bell, Search, Settings, LogOut.
- Icon-only button wajib diberi tooltip/aria-label.

## Tabel dan Data

Pakai TanStack Table untuk:

- Daftar siswa.
- Talent pool.
- Lowongan.
- Riwayat game session.
- Manajemen user/admin.

Fitur tabel yang perlu disiapkan:

- Search.
- Filter.
- Sorting.
- Pagination.
- Empty state.
- Loading skeleton.
- Row action menu.
- Responsive view.

Untuk mobile, tabel besar bisa berubah menjadi card list.

## Grafik dan Monitoring

Pakai Recharts untuk:

- Line chart progres siswa.
- Bar chart kompetensi.
- Radar chart kompetensi jika dibutuhkan.
- Pie/donut chart status lowongan atau validasi.

Prinsip:

- Grafik harus punya label yang jelas.
- Jangan hanya mengandalkan warna.
- Tooltip harus mudah dibaca.
- Sertakan summary angka di luar grafik.

## Form

Pakai React Hook Form + Zod untuk:

- Form profil siswa.
- Preferensi aksesibilitas.
- Catatan guru.
- Lowongan DUDI.
- Validasi industri.
- Manajemen user.

Prinsip form:

- Field wajib diberi tanda `*`.
- Field tanpa `*` berarti opsional.
- Form panjang harus dibagi stepper/wizard.
- Error message dekat field.
- Submit button jelas.
- Gunakan drawer/sheet untuk create/edit item kecil.
- Gunakan page khusus untuk form besar.

## Game/Simulasi UI

Game MVP harus:

- Mudah dimulai.
- Instruksi pendek dan jelas.
- Bisa memakai keyboard.
- Tidak bergantung pada refleks cepat.
- Menampilkan progress dan feedback.
- Menyimpan hasil session.

Elemen UI game:

- Start screen.
- Instruction panel.
- Main play area.
- Timer jika diperlukan.
- Score/progress.
- Result screen.
- Accessibility settings.

Untuk MVP, game tidak perlu 3D/Unity. Game web sederhana lebih baik selama data kompetensinya jelas.

## Status dan Empty State

Setiap modul harus punya:

- Loading state.
- Empty state.
- Error state.
- Success feedback.
- Disabled state.

Contoh empty state:

- Belum ada siswa.
- Belum ada hasil simulasi.
- Belum ada lowongan.
- Belum ada validasi industri.

Empty state harus memberi aksi berikutnya, misalnya "Tambah Siswa" atau "Buat Lowongan".

## Responsive Behavior

Desktop:

- Sidebar permanen.
- Grid 12 kolom.
- Tabel penuh.

Tablet:

- Sidebar bisa collapse.
- Konten 2 kolom.
- Card lebih ringkas.

Mobile:

- Sidebar jadi drawer.
- Tabel besar jadi card list.
- CTA utama tetap mudah dijangkau.
- Hindari horizontal overflow.

## Nada Bahasa UI

Gunakan bahasa Indonesia yang jelas dan formal-ringan.

Contoh label:

- Mulai Simulasi
- Lihat Portofolio
- Pantau Progres
- Tambah Catatan
- Buat Lowongan
- Validasi Kompetensi
- Buka Dashboard

Hindari istilah teknis berlebihan untuk siswa dan orang tua.

Untuk DUDI dan admin, istilah teknis boleh lebih spesifik.

## Jangan Dilakukan

- Jangan membuat dashboard terlalu mirip landing page marketing.
- Jangan memakai kartu dekoratif berlebihan.
- Jangan membuat UI hanya biru gelap semua.
- Jangan memakai chart tanpa konteks angka.
- Jangan menampilkan data sensitif siswa ke DUDI.
- Jangan membuat game terlalu kompleks sebelum alur skor dan portofolio selesai.
- Jangan membuat Android native sebelum PWA stabil.

## Default Keputusan Jika Belum Ada Arahan Lain

Jika nanti mulai implementasi tanpa instruksi tambahan, gunakan default ini:

- React + TypeScript + Vite.
- Tailwind CSS.
- shadcn/ui.
- lucide-react.
- TanStack Query.
- TanStack Table.
- Recharts.
- React Hook Form + Zod.
- PWA-first.
- Satu aplikasi dengan role-based dashboard.
