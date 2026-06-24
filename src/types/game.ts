export type CompetencyId = 'accuracy' | 'logic' | 'consistency'

export type CompetencyScore = {
  competencyId: CompetencyId
  label: string
  value: number
}

export type GameQuestion = {
  id: string
  instruction: string
  prompt: string
  options: string[]
  answer: string
  competencyId: CompetencyId
}

export type GameAnswer = {
  questionId: string
  selectedAnswer: string
  correctAnswer: string
  isCorrect: boolean
  competencyId: CompetencyId
}

export type GameSession = {
  id: string
  gameId: 'logic-quest'
  gameTitle: string
  studentId: string
  studentName: string
  startedAt: string
  completedAt: string
  totalQuestions: number
  correctAnswers: number
  totalScore: number
  competencyScores: CompetencyScore[]
  answers: GameAnswer[]
}
