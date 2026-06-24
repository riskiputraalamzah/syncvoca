export type IndustryValidationStatus = 'issued' | 'needs-review'

export type IndustryValidation = {
  id: string
  studentId: string
  studentName: string
  companyName: string
  reviewerName: string
  competencyFocus: string
  status: IndustryValidationStatus
  notes: string
  readinessScore: number
  issuedAt: string
}
