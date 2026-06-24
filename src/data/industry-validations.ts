import type { IndustryValidation } from '@/types/industry-validation'

export const seedIndustryValidations: IndustryValidation[] = [
  {
    id: 'seed-validation-1',
    studentId: 'student-nadia',
    studentName: 'Nadia Putri',
    companyName: 'TechCorp Indonesia',
    reviewerName: 'Tim Rekrutmen Inklusif',
    competencyFocus: 'Ketelitian dan logika administrasi',
    status: 'issued',
    notes:
      'Portofolio menunjukkan kesiapan awal untuk tugas data entry dengan instruksi bertahap.',
    readinessScore: 86,
    issuedAt: '2026-06-23T11:00:00.000Z',
  },
]
