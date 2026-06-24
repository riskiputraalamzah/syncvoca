import { z } from 'zod'

const scoreSchema = z
  .object({
    competencyId: z.string().trim().min(1).max(80),
    value: z.number().int().min(0).max(100),
  })
  .strict()

export const listGameSessionsQuerySchema = z
  .object({
    studentProfileId: z.string().trim().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(50).default(12),
  })
  .strict()

export const createGameSessionSchema = z
  .object({
    id: z.string().trim().min(1).max(120).optional(),
    gameCode: z.string().trim().min(1).max(80),
    studentProfileId: z.string().trim().min(1).max(120),
    startedAt: z.iso.datetime(),
    completedAt: z.iso.datetime(),
    totalQuestions: z.number().int().min(1).max(100),
    correctAnswers: z.number().int().min(0).max(100),
    totalScore: z.number().int().min(0).max(100),
    competencyScores: z.array(scoreSchema).min(1).max(20),
  })
  .strict()
  .refine((value) => value.correctAnswers <= value.totalQuestions, {
    message: 'Jumlah jawaban benar tidak boleh melebihi total pertanyaan.',
    path: ['correctAnswers'],
  })
  .refine((value) => new Date(value.completedAt) >= new Date(value.startedAt), {
    message: 'Waktu selesai harus setelah waktu mulai.',
    path: ['completedAt'],
  })

export type ListGameSessionsQuery = z.infer<typeof listGameSessionsQuerySchema>
export type CreateGameSessionInput = z.infer<typeof createGameSessionSchema>
