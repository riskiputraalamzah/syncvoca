import { prisma } from '../../db/prisma.js'
import type { AuthContext } from '../auth/auth.middleware.js'
import { HttpError } from '../../utils/http-error.js'

type PortfolioCompetencyLevel = 'Perlu latihan' | 'Berkembang' | 'Siap kerja'
type PortfolioReadinessLevel =
  | 'Perlu pendampingan'
  | 'Berkembang'
  | 'Siap validasi DUDI'

function hasRole(auth: AuthContext, role: string) {
  return auth.roles.includes(role)
}

function getCompetencyLevel(score: number): PortfolioCompetencyLevel {
  if (score >= 80) {
    return 'Siap kerja'
  }

  if (score >= 65) {
    return 'Berkembang'
  }

  return 'Perlu latihan'
}

function getReadinessLevel(score: number): PortfolioReadinessLevel {
  if (score >= 80) {
    return 'Siap validasi DUDI'
  }

  if (score >= 65) {
    return 'Berkembang'
  }

  return 'Perlu pendampingan'
}

async function assertCanReadPortfolio(
  auth: AuthContext,
  studentProfileId: string,
) {
  const studentProfile = await prisma.studentProfile.findUnique({
    where: { id: studentProfileId },
    select: {
      id: true,
      userId: true,
      schoolId: true,
      status: true,
      portfolios: {
        where: {
          status: 'published',
        },
        select: {
          id: true,
        },
        take: 1,
      },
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
    throw new HttpError(404, 'PORTFOLIO_NOT_FOUND', 'Portofolio tidak ditemukan.')
  }

  if (hasRole(auth, 'admin')) {
    return
  }

  if (hasRole(auth, 'siswa') && studentProfile.userId === auth.userId) {
    return
  }

  if (
    hasRole(auth, 'guru') &&
    auth.schoolId !== null &&
    studentProfile.schoolId === auth.schoolId
  ) {
    return
  }

  if (hasRole(auth, 'orang-tua') && studentProfile.parentLinks.length > 0) {
    return
  }

  if (hasRole(auth, 'dudi') && studentProfile.portfolios.length > 0) {
    return
  }

  throw new HttpError(
    403,
    'FORBIDDEN',
    'Akun tidak memiliki akses ke portofolio siswa ini.',
  )
}

export async function getPortfolioReadModel(
  auth: AuthContext,
  studentProfileId: string,
) {
  await assertCanReadPortfolio(auth, studentProfileId)

  const studentProfile = await prisma.studentProfile.findUniqueOrThrow({
    where: { id: studentProfileId },
    select: {
      id: true,
      displayName: true,
      portfolioHeadline: true,
      portfolios: {
        where: {
          status: 'published',
        },
        orderBy: {
          updatedAt: 'desc',
        },
        take: 1,
        select: {
          readinessScore: true,
          readinessLevel: true,
          publicSummary: true,
          supportSummary: true,
          updatedAt: true,
          createdAt: true,
        },
      },
      gameSessions: {
        orderBy: {
          completedAt: 'desc',
        },
        take: 12,
        select: {
          id: true,
          completedAt: true,
          totalQuestions: true,
          correctAnswers: true,
          totalScore: true,
          game: {
            select: {
              title: true,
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
        },
      },
    },
  })

  const publishedPortfolio = studentProfile.portfolios[0]
  const sessions = studentProfile.gameSessions
  const readinessScore =
    sessions.length > 0
      ? Math.round(
          sessions.reduce((total, session) => total + session.totalScore, 0) /
            sessions.length,
        )
      : (publishedPortfolio?.readinessScore ?? 0)
  const competencyMap = new Map<
    string,
    { label: string; total: number; count: number; evidenceCount: number }
  >()

  for (const session of sessions) {
    for (const score of session.scores) {
      const current = competencyMap.get(score.indicator.code) ?? {
        label: score.indicator.label,
        total: 0,
        count: 0,
        evidenceCount: 0,
      }

      competencyMap.set(score.indicator.code, {
        label: score.indicator.label,
        total: current.total + score.value,
        count: current.count + 1,
        evidenceCount: current.evidenceCount + 1,
      })
    }
  }

  const competencies = Array.from(competencyMap.entries()).map(([id, item]) => {
    const score = Math.round(item.total / item.count)

    return {
      id,
      label: item.label,
      score,
      level: getCompetencyLevel(score),
      evidenceCount: item.evidenceCount,
    }
  })
  const lastUpdated =
    sessions[0]?.completedAt ??
    publishedPortfolio?.updatedAt ??
    publishedPortfolio?.createdAt ??
    new Date()

  return {
    studentId: studentProfile.id,
    studentName: studentProfile.displayName,
    headline: studentProfile.portfolioHeadline,
    readinessScore,
    readinessLevel: getReadinessLevel(readinessScore),
    lastUpdated: lastUpdated.toISOString(),
    competencies,
    evidence: sessions.slice(0, 6).map((session) => ({
      id: session.id,
      title: session.game.title,
      completedAt: session.completedAt.toISOString(),
      score: session.totalScore,
      summary: `${session.correctAnswers}/${session.totalQuestions} jawaban benar dari simulasi ${session.game.title}.`,
    })),
    publicSummary:
      publishedPortfolio?.publicSummary ??
      'Portofolio ini menampilkan data kompetensi dari simulasi karier. Informasi sensitif tidak dibagikan ke DUDI.',
    supportNeeds: [
      publishedPortfolio?.supportSummary ??
        'Instruksi tugas dibuat jelas dan bertahap.',
      'Mode kerja remote atau hybrid lebih disarankan untuk validasi awal.',
      'Lingkungan kerja dengan target harian terukur membantu konsistensi.',
    ],
    privacyNotes: [
      'Tidak menampilkan detail medis atau diagnosis.',
      'Tidak menampilkan catatan internal guru.',
      'Tidak menampilkan data keluarga atau relasi orang tua.',
      'Hanya menampilkan kompetensi, bukti simulasi, dan dukungan kerja relevan.',
    ],
  }
}
