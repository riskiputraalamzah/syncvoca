import type { CompetencyId, GameQuestion, GameSession } from '@/types/game'

export const competencyLabels: Record<CompetencyId, string> = {
  accuracy: 'Ketelitian',
  logic: 'Logika',
  consistency: 'Konsistensi',
}

export const logicQuestQuestions: GameQuestion[] = [
  {
    id: 'logic-1',
    instruction: 'Pilih pola yang melanjutkan urutan kerja.',
    prompt: '2, 4, 6, 8, ...',
    options: ['9', '10', '12'],
    answer: '10',
    competencyId: 'logic',
  },
  {
    id: 'logic-2',
    instruction: 'Pilih data yang sama persis dengan instruksi.',
    prompt: 'Kode tugas: SV-2046-A',
    options: ['SV-2046-A', 'SV-2048-A', 'SV-2046-B'],
    answer: 'SV-2046-A',
    competencyId: 'accuracy',
  },
  {
    id: 'logic-3',
    instruction: 'Pilih langkah kerja yang paling teratur.',
    prompt: 'Urutan menyiapkan file laporan.',
    options: [
      'Buka folder, cek nama file, simpan sesuai format',
      'Simpan file, buka folder, cek nama file',
      'Cek nama file, kirim file, baru simpan',
    ],
    answer: 'Buka folder, cek nama file, simpan sesuai format',
    competencyId: 'consistency',
  },
  {
    id: 'logic-4',
    instruction: 'Pilih kategori yang paling sesuai.',
    prompt: 'Remote, Hybrid, Onsite termasuk kategori ...',
    options: ['Jenis kontrak', 'Mode kerja', 'Nama perusahaan'],
    answer: 'Mode kerja',
    competencyId: 'logic',
  },
  {
    id: 'logic-5',
    instruction: 'Pilih salinan angka yang benar.',
    prompt: 'Nomor referensi: 730-18-552',
    options: ['730-18-552', '730-81-552', '730-18-525'],
    answer: '730-18-552',
    competencyId: 'accuracy',
  },
]

export const seedGameSessions: GameSession[] = [
  {
    id: 'seed-session-1',
    gameId: 'logic-quest',
    gameTitle: 'Logic Quest',
    studentId: 'student-nadia',
    studentName: 'Nadia Putri',
    startedAt: '2026-06-20T08:00:00.000Z',
    completedAt: '2026-06-20T08:08:00.000Z',
    totalQuestions: 5,
    correctAnswers: 4,
    totalScore: 80,
    competencyScores: [
      { competencyId: 'accuracy', label: 'Ketelitian', value: 86 },
      { competencyId: 'logic', label: 'Logika', value: 78 },
      { competencyId: 'consistency', label: 'Konsistensi', value: 76 },
    ],
    answers: [],
  },
  {
    id: 'seed-session-2',
    gameId: 'logic-quest',
    gameTitle: 'Logic Quest',
    studentId: 'student-nadia',
    studentName: 'Nadia Putri',
    startedAt: '2026-06-22T09:30:00.000Z',
    completedAt: '2026-06-22T09:38:00.000Z',
    totalQuestions: 5,
    correctAnswers: 5,
    totalScore: 100,
    competencyScores: [
      { competencyId: 'accuracy', label: 'Ketelitian', value: 95 },
      { competencyId: 'logic', label: 'Logika', value: 92 },
      { competencyId: 'consistency', label: 'Konsistensi', value: 88 },
    ],
    answers: [],
  },
]
