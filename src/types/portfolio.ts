export type PortfolioCompetency = {
  id: string
  label: string
  score: number
  level: 'Perlu latihan' | 'Berkembang' | 'Siap kerja'
  evidenceCount: number
}

export type PortfolioEvidence = {
  id: string
  title: string
  completedAt: string
  score: number
  summary: string
}

export type StudentPortfolio = {
  studentId: string
  studentName: string
  headline: string
  readinessScore: number
  readinessLevel: 'Perlu pendampingan' | 'Berkembang' | 'Siap validasi DUDI'
  lastUpdated: string
  competencies: PortfolioCompetency[]
  evidence: PortfolioEvidence[]
  publicSummary: string
  supportNeeds: string[]
  privacyNotes: string[]
}
