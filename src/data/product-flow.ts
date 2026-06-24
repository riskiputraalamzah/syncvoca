export const workflowSteps = [
  {
    title: 'Inisiasi',
    summary: 'Profil siswa, kebutuhan aksesibilitas, dan mode belajar dicatat.',
  },
  {
    title: 'Evaluasi',
    summary: 'Simulasi karier menghasilkan skor kompetensi yang terukur.',
  },
  {
    title: 'Sinkronisasi',
    summary: 'Guru dan orang tua memantau progres dalam dashboard yang sama.',
  },
  {
    title: 'Validasi',
    summary: 'DUDI meninjau portofolio dan memberi Industry Validation Seal.',
  },
  {
    title: 'Outcome',
    summary: 'Siswa memiliki portofolio kerja dan jalur lowongan inklusif.',
  },
] as const

export const roleSummaries = [
  {
    role: 'Siswa',
    focus: 'Simulasi karier, progres, badge, dan portofolio pribadi.',
    metric: '3 simulasi',
  },
  {
    role: 'Guru',
    focus: 'Monitoring kelas, indikator kompetensi, dan catatan pendampingan.',
    metric: '24 siswa',
  },
  {
    role: 'Orang tua',
    focus: 'Ringkasan perkembangan anak dan rekomendasi pendampingan.',
    metric: '1 ringkasan',
  },
  {
    role: 'DUDI',
    focus: 'Talent pool, lowongan inklusif, dan validasi kompetensi.',
    metric: '8 kandidat',
  },
  {
    role: 'Admin',
    focus: 'Kelola user, sekolah, DUDI, indikator, dan lowongan.',
    metric: '5 modul',
  },
] as const

export const foundationChecks = [
  'React + TypeScript + Vite',
  'Tailwind CSS dan token desain',
  'shadcn/ui-compatible components',
  'React Router dan TanStack Query',
  'PWA manifest',
  'Portal role-based',
  'Dashboard per role',
  'Route-level code splitting',
] as const
