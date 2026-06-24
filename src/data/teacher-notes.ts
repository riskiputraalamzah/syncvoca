import type { TeacherNote } from '@/types/teacher-note'

export const teacherNoteCategoryLabels: Record<TeacherNote['category'], string> = {
  strength: 'Kekuatan',
  support: 'Dukungan',
  risk: 'Perhatian',
  'next-step': 'Tindak lanjut',
}

export const teacherNotePriorityLabels: Record<TeacherNote['priority'], string> = {
  low: 'Rendah',
  medium: 'Sedang',
  high: 'Tinggi',
}

export const seedTeacherNotes: TeacherNote[] = [
  {
    id: 'seed-note-1',
    studentId: 'student-nadia',
    studentName: 'Nadia Putri',
    authorName: 'Bu Rina Wulandari',
    category: 'strength',
    priority: 'medium',
    observation:
      'Nadia mampu menyelesaikan pola Logic Quest dengan instruksi visual yang singkat.',
    recommendation:
      'Pertahankan instruksi bertahap dan gunakan contoh visual sebelum sesi dimulai.',
    nextAction: 'Lanjutkan simulasi data entry dengan format kode pendek.',
    visibility: 'internal',
    createdAt: '2026-06-22T10:20:00.000Z',
  },
  {
    id: 'seed-note-2',
    studentId: 'student-nadia',
    studentName: 'Nadia Putri',
    authorName: 'Bu Rina Wulandari',
    category: 'support',
    priority: 'medium',
    observation:
      'Konsentrasi lebih stabil ketika tugas dipisah menjadi beberapa langkah kecil.',
    recommendation:
      'Gunakan jeda pendek antar tugas dan hindari instruksi ganda dalam satu layar.',
    nextAction: 'Tambahkan checklist sederhana sebelum validasi portofolio.',
    visibility: 'internal',
    createdAt: '2026-06-23T09:15:00.000Z',
  },
]
