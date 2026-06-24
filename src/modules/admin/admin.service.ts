import { prisma } from '../../db/prisma.js'
import { HttpError } from '../../utils/http-error.js'
import type {
  CreateCompanyInput,
  CreateGameInput,
  CreateIndicatorInput,
  CreateSchoolInput,
  CreateUserInput,
  UpdateCompanyInput,
  UpdateGameInput,
  UpdateIndicatorInput,
  UpdateSchoolInput,
  UpdateUserInput,
} from './admin.validation.js'

const userSelect = {
  id: true,
  email: true,
  name: true,
  status: true,
  schoolId: true,
  companyId: true,
  createdAt: true,
  roles: {
    select: {
      role: {
        select: {
          code: true,
          label: true,
        },
      },
    },
  },
}

const schoolSelect = {
  id: true,
  name: true,
  type: true,
  location: true,
  status: true,
  summary: true,
  createdAt: true,
}

const companySelect = {
  id: true,
  name: true,
  industry: true,
  location: true,
  status: true,
  summary: true,
  createdAt: true,
}

const gameSelect = {
  id: true,
  code: true,
  title: true,
  category: true,
  status: true,
  summary: true,
  createdAt: true,
  indicators: {
    select: {
          indicator: {
            select: {
              id: true,
              code: true,
              label: true,
            },
          },
    },
  },
}

const indicatorSelect = {
  id: true,
  code: true,
  label: true,
  domain: true,
  status: true,
  description: true,
  createdAt: true,
}

function toNullableId(value: string | null | undefined) {
  return value === undefined ? undefined : value
}

async function assertRolesExist(roleCodes: string[]) {
  const roles = await prisma.role.findMany({
    where: { code: { in: roleCodes } },
    select: { id: true, code: true },
  })

  if (roles.length !== roleCodes.length) {
    throw new HttpError(400, 'ROLE_NOT_FOUND', 'Role tidak ditemukan.')
  }

  return roles
}

async function assertIndicatorsExist(indicatorIds: string[]) {
  if (indicatorIds.length === 0) {
    return []
  }

  const indicators = await prisma.competencyIndicator.findMany({
    where: { id: { in: indicatorIds } },
    select: { id: true },
  })

  if (indicators.length !== indicatorIds.length) {
    throw new HttpError(400, 'INDICATOR_NOT_FOUND', 'Indikator tidak ditemukan.')
  }

  return indicators
}

export async function getAdminMasterSummary() {
  const [
    users,
    schools,
    companies,
    games,
    indicators,
    students,
    jobPostings,
    industryValidations,
  ] = await prisma.$transaction([
    prisma.user.count(),
    prisma.school.count(),
    prisma.company.count(),
    prisma.game.count(),
    prisma.competencyIndicator.count(),
    prisma.studentProfile.count(),
    prisma.jobPosting.count(),
    prisma.industryValidation.count(),
  ])

  return {
    users,
    schools,
    companies,
    games,
    indicators,
    students,
    jobPostings,
    industryValidations,
    totalMasterRecords:
      users +
      schools +
      companies +
      games +
      indicators +
      students +
      jobPostings +
      industryValidations,
  }
}

export async function getAdminDataMaster() {
  const [users, schools, companies, games, indicators] = await prisma.$transaction([
    prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        name: true,
        status: true,
        schoolId: true,
        companyId: true,
        createdAt: true,
        roles: userSelect.roles,
      },
    }),
    prisma.school.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        ...schoolSelect,
      },
    }),
    prisma.company.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        ...companySelect,
      },
    }),
    prisma.game.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        ...gameSelect,
      },
    }),
    prisma.competencyIndicator.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        ...indicatorSelect,
      },
    }),
  ])

  return {
    users,
    schools,
    companies,
    games,
    indicators,
  }
}

export async function createAdminUser(input: CreateUserInput) {
  const roles = await assertRolesExist(input.roleCodes)

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        email: input.email,
        name: input.name,
        status: input.status,
        schoolId: input.schoolId ?? null,
        companyId: input.companyId ?? null,
        roles: {
          create: roles.map((role) => ({
            roleId: role.id,
          })),
        },
      },
      select: userSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.user.create',
        entity: 'User',
        entityId: user.id,
        summary: `Admin membuat user ${user.email}.`,
      },
    })

    return user
  })
}

export async function updateAdminUser(id: string, input: UpdateUserInput) {
  const roles = input.roleCodes
    ? await assertRolesExist(input.roleCodes)
    : undefined

  return prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id },
      data: {
        email: input.email,
        name: input.name,
        status: input.status,
        schoolId: toNullableId(input.schoolId),
        companyId: toNullableId(input.companyId),
      },
      select: { id: true },
    })

    if (roles) {
      await tx.userRole.deleteMany({ where: { userId: id } })
      await tx.userRole.createMany({
        data: roles.map((role) => ({
          userId: id,
          roleId: role.id,
        })),
      })
    }

    const user = await tx.user.findUniqueOrThrow({
      where: { id },
      select: userSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.user.update',
        entity: 'User',
        entityId: user.id,
        summary: `Admin mengubah user ${user.email}.`,
      },
    })

    return user
  })
}

export async function archiveAdminUser(id: string) {
  return updateAdminUser(id, { status: 'archived' })
}

export async function createSchool(input: CreateSchoolInput) {
  return prisma.$transaction(async (tx) => {
    const school = await tx.school.create({
      data: input,
      select: schoolSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.school.create',
        entity: 'School',
        entityId: school.id,
        summary: `Admin membuat sekolah ${school.name}.`,
      },
    })

    return school
  })
}

export async function updateSchool(id: string, input: UpdateSchoolInput) {
  return prisma.$transaction(async (tx) => {
    const school = await tx.school.update({
      where: { id },
      data: input,
      select: schoolSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.school.update',
        entity: 'School',
        entityId: school.id,
        summary: `Admin mengubah sekolah ${school.name}.`,
      },
    })

    return school
  })
}

export async function archiveSchool(id: string) {
  return updateSchool(id, { status: 'archived' })
}

export async function createCompany(input: CreateCompanyInput) {
  return prisma.$transaction(async (tx) => {
    const company = await tx.company.create({
      data: input,
      select: companySelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.company.create',
        entity: 'Company',
        entityId: company.id,
        summary: `Admin membuat DUDI ${company.name}.`,
      },
    })

    return company
  })
}

export async function updateCompany(id: string, input: UpdateCompanyInput) {
  return prisma.$transaction(async (tx) => {
    const company = await tx.company.update({
      where: { id },
      data: input,
      select: companySelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.company.update',
        entity: 'Company',
        entityId: company.id,
        summary: `Admin mengubah DUDI ${company.name}.`,
      },
    })

    return company
  })
}

export async function archiveCompany(id: string) {
  return updateCompany(id, { status: 'archived' })
}

export async function createGame(input: CreateGameInput) {
  await assertIndicatorsExist(input.indicatorIds)

  return prisma.$transaction(async (tx) => {
    const game = await tx.game.create({
      data: {
        code: input.code,
        title: input.title,
        category: input.category,
        status: input.status,
        summary: input.summary,
        indicators: {
          create: input.indicatorIds.map((indicatorId) => ({
            indicatorId,
          })),
        },
      },
      select: gameSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.game.create',
        entity: 'Game',
        entityId: game.id,
        summary: `Admin membuat game ${game.title}.`,
      },
    })

    return game
  })
}

export async function updateGame(id: string, input: UpdateGameInput) {
  if (input.indicatorIds) {
    await assertIndicatorsExist(input.indicatorIds)
  }

  return prisma.$transaction(async (tx) => {
    await tx.game.update({
      where: { id },
      data: {
        code: input.code,
        title: input.title,
        category: input.category,
        status: input.status,
        summary: input.summary,
      },
      select: { id: true },
    })

    if (input.indicatorIds) {
      await tx.gameIndicator.deleteMany({ where: { gameId: id } })

      if (input.indicatorIds.length > 0) {
        await tx.gameIndicator.createMany({
          data: input.indicatorIds.map((indicatorId) => ({
            gameId: id,
            indicatorId,
          })),
        })
      }
    }

    const game = await tx.game.findUniqueOrThrow({
      where: { id },
      select: gameSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.game.update',
        entity: 'Game',
        entityId: game.id,
        summary: `Admin mengubah game ${game.title}.`,
      },
    })

    return game
  })
}

export async function archiveGame(id: string) {
  return updateGame(id, { status: 'archived' })
}

export async function createIndicator(input: CreateIndicatorInput) {
  return prisma.$transaction(async (tx) => {
    const indicator = await tx.competencyIndicator.create({
      data: input,
      select: indicatorSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.indicator.create',
        entity: 'CompetencyIndicator',
        entityId: indicator.id,
        summary: `Admin membuat indikator ${indicator.label}.`,
      },
    })

    return indicator
  })
}

export async function updateIndicator(
  id: string,
  input: UpdateIndicatorInput,
) {
  return prisma.$transaction(async (tx) => {
    const indicator = await tx.competencyIndicator.update({
      where: { id },
      data: input,
      select: indicatorSelect,
    })

    await tx.auditLog.create({
      data: {
        action: 'admin.indicator.update',
        entity: 'CompetencyIndicator',
        entityId: indicator.id,
        summary: `Admin mengubah indikator ${indicator.label}.`,
      },
    })

    return indicator
  })
}

export async function archiveIndicator(id: string) {
  return updateIndicator(id, { status: 'archived' })
}
