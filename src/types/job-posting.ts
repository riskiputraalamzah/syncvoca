export type WorkMode = 'Remote' | 'Hybrid' | 'Onsite'

export type JobPostingStatus = 'active' | 'draft' | 'closed'

export type JobPosting = {
  id: string
  companyName: string
  title: string
  workMode: WorkMode
  location: string
  status: JobPostingStatus
  competencyNeeds: string[]
  supportTags: string[]
  description: string
  createdAt: string
}
