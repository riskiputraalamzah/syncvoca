import type { RoleId, RoleProfile } from '@/types/roles'

export const roleProfiles: RoleProfile[] = [
  {
    id: 'siswa',
    label: 'Siswa',
    accountName: 'Nadia Putri',
    organization: 'SMK Inklusi Pilot',
    portalDescription:
      'Masuk ke simulasi karier, lihat progres, badge, dan portofolio.',
    dashboardTitle: 'Dashboard Siswa',
    dashboardSubtitle:
      'Fokus pada simulasi hari ini, progres kompetensi, dan portofolio kerja.',
    primaryAction: 'Mulai Simulasi',
    activeModule: 'Simulasi Karier',
    stats: [
      { label: 'Simulasi selesai', value: '7', helper: '2 sesi minggu ini' },
      { label: 'Skor rata-rata', value: '81', helper: 'Naik 8 poin' },
      { label: 'Badge aktif', value: '4', helper: 'Ketelitian unggul' },
      { label: 'Portofolio', value: '68%', helper: 'Siap dilengkapi' },
    ],
    focusItems: [
      {
        title: 'Logic Quest',
        summary: 'Latihan logika dan konsistensi kerja.',
        status: 'Siap dimainkan',
      },
      {
        title: 'Data Entry Simulation',
        summary: 'Latihan akurasi input data dan ritme kerja.',
        status: 'Fase lanjut',
      },
      {
        title: 'Portofolio Digital',
        summary: 'Ringkasan kompetensi untuk guru dan DUDI.',
        status: 'Draft',
      },
    ],
    table: {
      title: 'Riwayat Simulasi',
      description: 'Data ini nanti berasal dari game session yang tersimpan.',
      columns: ['Simulasi', 'Skor', 'Indikator', 'Status'],
      rows: [
        ['Logic Quest', '84', 'Ketelitian', 'Tersimpan'],
        ['Logic Quest', '79', 'Konsistensi', 'Tersimpan'],
        ['Graphic Sorting', '74', 'Adaptasi', 'Draft'],
      ],
    },
    nextSteps: [
      'Buka Logic Quest sebagai game MVP pertama.',
      'Lengkapi preferensi aksesibilitas.',
      'Tinjau portofolio sebelum dibagikan ke DUDI.',
    ],
    progress: [
      { label: 'Ketelitian', value: 84 },
      { label: 'Konsistensi', value: 79 },
      { label: 'Adaptasi', value: 72 },
    ],
  },
  {
    id: 'guru',
    label: 'Guru',
    accountName: 'Bu Rina Wulandari',
    organization: 'Guru Pendamping Vokasi',
    portalDescription:
      'Pantau siswa, indikator kompetensi, dan catatan pendampingan.',
    dashboardTitle: 'Dashboard Guru',
    dashboardSubtitle:
      'Monitoring kelas, perkembangan siswa, dan rekomendasi pendampingan.',
    primaryAction: 'Tambah Catatan',
    activeModule: 'Monitoring Siswa',
    stats: [
      { label: 'Siswa aktif', value: '24', helper: '3 kelas vokasi' },
      { label: 'Perlu perhatian', value: '5', helper: 'Aktivitas menurun' },
      { label: 'Catatan minggu ini', value: '18', helper: '12 sudah ditinjau' },
      { label: 'Rata-rata skor', value: '76', helper: 'Stabil' },
    ],
    focusItems: [
      {
        title: 'Kelas Data Entry',
        summary: 'Rata-rata ketelitian siswa naik dalam 4 minggu terakhir.',
        status: 'Aktif',
      },
      {
        title: 'Catatan Pendampingan',
        summary: 'Pisahkan catatan internal guru dari portofolio untuk DUDI.',
        status: 'Perlu backend',
      },
      {
        title: 'Sinkronisasi Orang Tua',
        summary: 'Ringkasan progres anak disiapkan dalam bahasa sederhana.',
        status: 'Aktif',
      },
    ],
    table: {
      title: 'Monitoring Siswa',
      description: 'Tabel awal sebelum TanStack Table penuh dengan filter.',
      columns: ['Siswa', 'Kompetensi', 'Skor', 'Status'],
      rows: [
        ['Nadia Putri', 'Ketelitian', '84', 'Naik'],
        ['Raka Pratama', 'Logika', '78', 'Stabil'],
        ['Salsa Aulia', 'Adaptasi', '72', 'Butuh catatan'],
      ],
    },
    nextSteps: [
      'Buka detail siswa dan riwayat game session.',
      'Tambahkan catatan pendampingan terstruktur.',
      'Kirim ringkasan progres ke portal orang tua.',
    ],
    progress: [
      { label: 'Ketelitian kelas', value: 78 },
      { label: 'Konsistensi kelas', value: 74 },
      { label: 'Aktivitas mingguan', value: 69 },
    ],
  },
  {
    id: 'orang-tua',
    label: 'Orang Tua',
    accountName: 'Bapak Ahmad',
    organization: 'Wali Siswa Nadia Putri',
    portalDescription:
      'Lihat ringkasan perkembangan anak dan rekomendasi pendampingan.',
    dashboardTitle: 'Dashboard Orang Tua',
    dashboardSubtitle:
      'Ringkasan perkembangan anak yang mudah dipahami dan tidak terlalu teknis.',
    primaryAction: 'Lihat Rekomendasi',
    activeModule: 'Ringkasan Anak',
    stats: [
      { label: 'Aktivitas anak', value: '5', helper: 'Sesi bulan ini' },
      { label: 'Kekuatan utama', value: '84', helper: 'Ketelitian' },
      { label: 'Area latihan', value: '72', helper: 'Adaptasi tugas' },
      { label: 'Catatan guru', value: '3', helper: 'Baru minggu ini' },
    ],
    focusItems: [
      {
        title: 'Perkembangan Stabil',
        summary: 'Ketelitian anak meningkat saat instruksi dibuat visual.',
        status: 'Baik',
      },
      {
        title: 'Latihan Rumah',
        summary: 'Latihan tugas berurutan 10 menit dengan jeda pendek.',
        status: 'Disarankan',
      },
      {
        title: 'Portofolio',
        summary: 'Bagian kompetensi kerja mulai terisi dari hasil simulasi.',
        status: 'Berjalan',
      },
    ],
    table: {
      title: 'Aktivitas Terakhir',
      description: 'Ringkasan tanpa data sensitif berlebihan.',
      columns: ['Tanggal', 'Aktivitas', 'Hasil', 'Catatan'],
      rows: [
        ['Minggu 1', 'Logic Quest', 'Baik', 'Fokus meningkat'],
        ['Minggu 2', 'Logic Quest', 'Baik', 'Perlu jeda visual'],
        ['Minggu 3', 'Graphic Sorting', 'Cukup', 'Latihan lanjut'],
      ],
    },
    nextSteps: [
      'Baca rekomendasi guru.',
      'Bantu anak latihan dengan jadwal pendek.',
      'Pantau portofolio tanpa mengubah data kompetensi.',
    ],
    progress: [
      { label: 'Kemandirian latihan', value: 76 },
      { label: 'Fokus tugas', value: 81 },
      { label: 'Adaptasi instruksi', value: 70 },
    ],
  },
  {
    id: 'dudi',
    label: 'DUDI',
    accountName: 'TechCorp Indonesia',
    organization: 'Mitra Industri',
    portalDescription:
      'Kelola lowongan inklusif, talent pool, dan validasi kompetensi.',
    dashboardTitle: 'Dashboard DUDI',
    dashboardSubtitle:
      'Akses kandidat berbasis portofolio, bukan data medis atau label disabilitas.',
    primaryAction: 'Buat Lowongan',
    activeModule: 'Talent Pool',
    stats: [
      { label: 'Kandidat cocok', value: '8', helper: 'Data entry dan desain' },
      { label: 'Lowongan aktif', value: '3', helper: 'Remote/hybrid' },
      { label: 'Validasi pending', value: '4', helper: 'Menunggu review' },
      { label: 'Seal terbit', value: '12', helper: 'Kompetensi tervalidasi' },
    ],
    focusItems: [
      {
        title: 'Talent Pool',
        summary: 'Kandidat difilter dari portofolio dan indikator kompetensi.',
        status: 'Preview',
      },
      {
        title: 'Lowongan Inklusif',
        summary: 'Lowongan menyertakan dukungan kerja dan mode remote/hybrid.',
        status: 'Sprint 4',
      },
      {
        title: 'Industry Validation Seal',
        summary: 'Validasi kompetensi tanpa membuka data sensitif siswa.',
        status: 'Draft',
      },
    ],
    table: {
      title: 'Talent Pool',
      description: 'DUDI hanya melihat data kompetensi dan dukungan kerja.',
      columns: ['Kandidat', 'Kompetensi', 'Skor', 'Status'],
      rows: [
        ['Nadia Putri', 'Data Entry Admin', '84', 'Siap portofolio'],
        ['Raka Pratama', 'Logic Quest', '78', 'Butuh validasi'],
        ['Salsa Aulia', 'Graphic Sorting', '74', 'Latihan lanjut'],
      ],
    },
    nextSteps: [
      'Buat lowongan inklusif pertama.',
      'Tinjau portofolio kandidat tanpa data sensitif.',
      'Validasi kompetensi yang sesuai SOP perusahaan.',
    ],
    progress: [
      { label: 'Kandidat siap', value: 72 },
      { label: 'Lowongan lengkap', value: 62 },
      { label: 'Validasi selesai', value: 58 },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    accountName: 'Admin SyncVoca',
    organization: 'Platform Operations',
    portalDescription:
      'Kelola user, sekolah, DUDI, indikator, game, dan lowongan.',
    dashboardTitle: 'Dashboard Admin',
    dashboardSubtitle:
      'Kontrol data master dan guardrail akses sebelum backend produksi masuk.',
    primaryAction: 'Kelola Data Master',
    activeModule: 'Operasional Platform',
    stats: [
      { label: 'User demo', value: '38', helper: '5 role aktif' },
      { label: 'Sekolah', value: '2', helper: 'Pilot internal' },
      { label: 'DUDI', value: '3', helper: 'Mitra awal' },
      { label: 'Indikator', value: '9', helper: 'Kompetensi vokasi' },
    ],
    focusItems: [
      {
        title: 'Role-Based Access',
        summary: 'Setiap role memiliki batas akses data yang berbeda.',
        status: 'Wajib',
      },
      {
        title: 'Normalisasi RDBMS',
        summary: 'User, role, profil siswa, sesi game, skor, dan validasi dipisah.',
        status: 'Backend',
      },
      {
        title: 'Performance Budget',
        summary: 'Route dashboard berat harus tetap code-split.',
        status: 'Aktif',
      },
    ],
    table: {
      title: 'Data Master Prioritas',
      description: 'Disiapkan agar Sprint backend nanti tidak campur aduk.',
      columns: ['Entitas', 'Tujuan', 'Relasi', 'Status'],
      rows: [
        ['User', 'Akun login', 'Role/Profile', 'Prioritas'],
        ['StudentProfile', 'Profil siswa', 'School/User', 'Prioritas'],
        ['GameSession', 'Riwayat simulasi', 'Game/Score', 'Sprint 2'],
      ],
    },
    nextSteps: [
      'Tentukan schema RDBMS normalisasi saat backend dimulai.',
      'Pisahkan data sensitif dari portofolio DUDI.',
      'Audit route dan bundle setiap fitur besar masuk.',
    ],
    progress: [
      { label: 'Fondasi UI', value: 85 },
      { label: 'Guardrail data', value: 60 },
      { label: 'Kesiapan backend', value: 45 },
    ],
  },
]

export function getRoleProfile(roleId: string | undefined) {
  return roleProfiles.find((role) => role.id === roleId)
}

export function isRoleId(roleId: string | undefined): roleId is RoleId {
  return roleProfiles.some((role) => role.id === roleId)
}
