import type { Prisma } from '@prisma/client'

import { prisma } from '../../db/prisma.js'
import type { AuthContext } from '../auth/auth.middleware.js'
import { HttpError } from '../../utils/http-error.js'
import type {
  CreateGameSessionInput,
  ListGameSessionsQuery,
} from './game-sessions.validation.js'

const sessionSelect = {
  id: true,
  startedAt: true,
  completedAt: true,
  totalQuestions: true,
  correctAnswers: true,
  totalScore: true,
  game: {
    select: {
      code: true,
      title: true,
    },
  },
  studentProfile: {
    select: {
      id: true,
      displayName: true,
    },
  },
  scores: {
    select: {
      value: true,
      indicator: {
        select: {
          code: true,
          label: true,
        },
      },
    },
  },
} satisfies Prisma.GameSessionSelect

type GameSessionWithRelations = Prisma.GameSessionGetPayload<{
  select: typeof sessionSelect
}>

function hasRole(auth: AuthContext, role: string) {
  return auth.roles.includes(role)
}

async function canAccessStudentProfile(
  auth: AuthContext,
  studentProfileId: string,
) {
  if (hasRole(auth, 'admin')) {
    return true
  }

  const studentProfile = await prisma.studentProfile.findUnique({
    where: { id: studentProfileId },
    select: {
      id: true,
      userId: true,
      schoolId: true,
      parentLinks: {
        where: {
          parentUserId: auth.userId,
          status: 'active',
        },
        select: {
          parentUserId: true,
        },
      },
    },
  })

  if (!studentProfile) {
    throw new HttpError(404, 'STUDENT_NOT_FOUND', 'Profil siswa tidak ditemukan.')
  }

  if (hasRole(auth, 'siswa') && studentProfile.userId === auth.userId) {
    return true
  }

  if (
    hasRole(auth, 'guru') &&
    auth.schoolId !== null &&
    studentProfile.schoolId === auth.schoolId
  ) {
    return true
  }

  if (hasRole(auth, 'orang-tua') && studentProfile.parentLinks.length > 0) {
    return true
  }

  return false
}

async function assertCanReadSessions(
  auth: AuthContext,
  studentProfileId?: string,
) {
  if (hasRole(auth, 'dudi')) {
    throw new HttpError(
      403,
      'FORBIDDEN',
      'DUDI membaca kompetensi melalui portofolio, bukan raw game session.',
    )
  }

  if (!studentProfileId) {
    if (hasRole(auth, 'admin')) {
      return
    }

    throw new HttpError(
      400,
      'STUDENT_FILTER_REQUIRED',
      'Filter studentProfileId wajib untuk role non-admin.',
    )
  }

  const allowed = await canAccessStudentProfile(auth, studentProfileId)

  if (!allowed) {
    throw new HttpError(
      403,
      'FORBIDDEN',
      'Akun tidak memiliki akses ke session siswa ini.',
    )
  }
}

async function assertCanCreateSession(
  auth: AuthContext,
  studentProfileId: string,
) {
  if (!hasRole(auth, 'siswa')) {
    throw new HttpError(
      403,
      'FORBIDDEN',
      'Hanya siswa yang dapat menyimpan hasil simulasi miliknya.',
    )
  }

  const allowed = await canAccessStudentProfile(auth, studentProfileId)

  if (!allowed) {
    throw new HttpError(
      403,
      'FORBIDDEN',
      'Siswa hanya dapat menyimpan session untuk profilnya sendiri.',
    )
  }
}

function mapSession(session: GameSessionWithRelations) {
  return {
    id: session.id,
    gameId: session.game.code,
    gameTitle: session.game.title,
    studentId: session.studentProfile.id,
    studentName: session.studentProfile.displayName,
    startedAt: session.startedAt.toISOString(),
    completedAt: session.completedAt.toISOString(),
    totalQuestions: session.totalQuestions,
    correctAnswers: session.correctAnswers,
    totalScore: session.totalScore,
    competencyScores: session.scores.map((score) => ({
      competencyId: score.indicator.code,
      label: score.indicator.label,
      value: score.value,
    })),
    answers: [],
  }
}

export async function listGameSessions(
  auth: AuthContext,
  query: ListGameSessionsQuery,
) {
  await assertCanReadSessions(auth, query.studentProfileId)

  const sessions = await prisma.gameSession.findMany({
    where: {
      studentProfileId: query.studentProfileId,
    },
    orderBy: {
      completedAt: 'desc',
    },
    take: query.limit,
    select: sessionSelect,
  })

  return sessions.map(mapSession)
}

export async function createGameSession(
  auth: AuthContext,
  input: CreateGameSessionInput,
) {
  await assertCanCreateSession(auth, input.studentProfileId)

  const game = await prisma.game.findUnique({
    where: { code: input.gameCode },
    select: { id: true },
  })

  if (!game) {
    throw new HttpError(400, 'GAME_NOT_FOUND', 'Game tidak ditemukan.')
  }

  const indicatorCodes = input.competencyScores.map(
    (score) => score.competencyId,
  )
  const indicators = await prisma.competencyIndicator.findMany({
    where: {
      code: {
        in: indicatorCodes,
      },
    },
    select: {
      id: true,
      code: true,
    },
  })

  if (indicators.length !== new Set(indicatorCodes).size) {
    throw new HttpError(
      400,
      'INDICATOR_NOT_FOUND',
      'Satu atau lebih indikator kompetensi tidak ditemukan.',
    )
  }

  const indicatorIdByCode = new Map(
    indicators.map((indicator) => [indicator.code, indicator.id]),
  )

  const session = await prisma.$transaction(async (tx) => {
    const created = await tx.gameSession.create({
      data: {
        id: input.id,
        gameId: game.id,
        studentProfileId: input.studentProfileId,
        startedAt: new Date(input.startedAt),
        completedAt: new Date(input.completedAt),
        totalQuestions: input.totalQuestions,
        correctAnswers: input.correctAnswers,
        totalScore: input.totalScore,
        scores: {
          create: input.competencyScores.map((score) => ({
            indicatorId: indicatorIdByCode.get(score.competencyId) ?? '',
            value: score.value,
          })),
        },
      },
      select: sessionSelect,
    })

    await tx.auditLog.create({
      data: {
        actorId: auth.userId,
        action: 'game-session.create',
        entity: 'GameSession',
        entityId: created.id,
        summary: `Siswa menyelesaikan ${created.game.title} dengan skor ${created.totalScore}.`,
      },
    })

    return created
  })

  return mapSession(session)
}
