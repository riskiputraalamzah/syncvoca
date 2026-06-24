export type TeacherNoteCategory =
  | 'strength'
  | 'support'
  | 'risk'
  | 'next-step'

export type TeacherNotePriority = 'low' | 'medium' | 'high'

export type TeacherNote = {
  id: string
  studentId: string
  studentName: string
  authorName: string
  category: TeacherNoteCategory
  priority: TeacherNotePriority
  observation: string
  recommendation: string
  nextAction: string
  visibility: 'internal'
  createdAt: string
}
