import { z } from 'zod'

const optionalIdSchema = z
  .string()
  .trim()
  .min(1)
  .nullable()
  .optional()

const baseTextSchema = z.string().trim().min(1)
const statusSchema = z
  .string()
  .trim()
  .min(1)
  .max(32)
  .optional()

const updatePayload = <T extends z.ZodRawShape>(shape: T) =>
  z.object(shape).partial().strict().refine(
    (value) => Object.keys(value).length > 0,
    'Minimal satu field harus dikirim.',
  )

export const idParamsSchema = z.object({
  id: z.string().trim().min(1),
})

export const createUserSchema = z
  .object({
    email: z.email().trim().toLowerCase(),
    name: baseTextSchema.max(120),
    status: statusSchema.default('active'),
    schoolId: optionalIdSchema,
    companyId: optionalIdSchema,
    roleCodes: z
      .array(z.enum(['siswa', 'guru', 'orang-tua', 'dudi', 'admin']))
      .min(1)
      .max(5)
      .transform((roleCodes) => [...new Set(roleCodes)]),
  })
  .strict()

export const updateUserSchema = updatePayload({
  email: z.email().trim().toLowerCase(),
  name: baseTextSchema.max(120),
  status: statusSchema,
  schoolId: optionalIdSchema,
  companyId: optionalIdSchema,
  roleCodes: z
    .array(z.enum(['siswa', 'guru', 'orang-tua', 'dudi', 'admin']))
    .min(1)
    .max(5)
    .transform((roleCodes) => [...new Set(roleCodes)]),
})

export const createSchoolSchema = z
  .object({
    name: baseTextSchema.max(160),
    type: baseTextSchema.max(80),
    location: baseTextSchema.max(160),
    status: statusSchema.default('active'),
    summary: baseTextSchema.max(500),
  })
  .strict()

export const updateSchoolSchema = updatePayload({
  name: baseTextSchema.max(160),
  type: baseTextSchema.max(80),
  location: baseTextSchema.max(160),
  status: statusSchema,
  summary: baseTextSchema.max(500),
})

export const createCompanySchema = z
  .object({
    name: baseTextSchema.max(160),
    industry: baseTextSchema.max(120),
    location: baseTextSchema.max(160),
    status: statusSchema.default('active'),
    summary: baseTextSchema.max(500),
  })
  .strict()

export const updateCompanySchema = updatePayload({
  name: baseTextSchema.max(160),
  industry: baseTextSchema.max(120),
  location: baseTextSchema.max(160),
  status: statusSchema,
  summary: baseTextSchema.max(500),
})

export const createGameSchema = z
  .object({
    code: baseTextSchema.max(80),
    title: baseTextSchema.max(160),
    category: baseTextSchema.max(120),
    status: statusSchema.default('draft'),
    summary: baseTextSchema.max(500),
    indicatorIds: z
      .array(z.string().trim().min(1))
      .max(20)
      .default([])
      .transform((ids) => [...new Set(ids)]),
  })
  .strict()

export const updateGameSchema = updatePayload({
  code: baseTextSchema.max(80),
  title: baseTextSchema.max(160),
  category: baseTextSchema.max(120),
  status: statusSchema,
  summary: baseTextSchema.max(500),
  indicatorIds: z
    .array(z.string().trim().min(1))
    .max(20)
    .transform((ids) => [...new Set(ids)]),
})

export const createIndicatorSchema = z
  .object({
    code: baseTextSchema.max(80),
    label: baseTextSchema.max(120),
    domain: baseTextSchema.max(120),
    description: baseTextSchema.max(500),
    status: statusSchema.default('active'),
  })
  .strict()

export const updateIndicatorSchema = updatePayload({
  code: baseTextSchema.max(80),
  label: baseTextSchema.max(120),
  domain: baseTextSchema.max(120),
  description: baseTextSchema.max(500),
  status: statusSchema,
})

export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type CreateSchoolInput = z.infer<typeof createSchoolSchema>
export type UpdateSchoolInput = z.infer<typeof updateSchoolSchema>
export type CreateCompanyInput = z.infer<typeof createCompanySchema>
export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>
export type CreateGameInput = z.infer<typeof createGameSchema>
export type UpdateGameInput = z.infer<typeof updateGameSchema>
export type CreateIndicatorInput = z.infer<typeof createIndicatorSchema>
export type UpdateIndicatorInput = z.infer<typeof updateIndicatorSchema>
