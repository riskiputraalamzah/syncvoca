import type { JobPosting } from '@/types/job-posting'

export const jobPostingStatusLabels: Record<JobPosting['status'], string> = {
  active: 'Aktif',
  draft: 'Draft',
  closed: 'Ditutup',
}

export const seedJobPostings: JobPosting[] = [
  {
    id: 'job-data-entry-admin',
    companyName: 'TechCorp Indonesia',
    title: 'Data Entry Admin',
    workMode: 'Remote',
    location: 'Sidoarjo / Remote',
    status: 'active',
    competencyNeeds: ['Ketelitian', 'Konsistensi', 'Logika'],
    supportTags: ['Instruksi bertahap', 'Target harian terukur'],
    description:
      'Membantu input data sederhana, pengecekan kode, dan validasi dokumen internal dengan alur kerja bertahap.',
    createdAt: '2026-06-22T08:00:00.000Z',
  },
  {
    id: 'job-graphic-sorting',
    companyName: 'Creative Access Studio',
    title: 'Graphic Sorting Assistant',
    workMode: 'Hybrid',
    location: 'Surabaya',
    status: 'active',
    competencyNeeds: ['Adaptasi', 'Ketelitian'],
    supportTags: ['Kontras tinggi', 'Checklist visual'],
    description:
      'Mengelompokkan aset visual dan membantu QA sederhana pada file desain dengan checklist visual.',
    createdAt: '2026-06-23T09:30:00.000Z',
  },
  {
    id: 'job-logic-qa',
    companyName: 'Global Logistic',
    title: 'Logic QA Assistant',
    workMode: 'Remote',
    location: 'Remote',
    status: 'draft',
    competencyNeeds: ['Logika', 'Konsistensi'],
    supportTags: ['Mode fokus sederhana', 'Jeda pendek'],
    description:
      'Menguji alur data sederhana dan mencatat anomali dengan format laporan pendek.',
    createdAt: '2026-06-24T07:45:00.000Z',
  },
]
