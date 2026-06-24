import type { GameSession } from '@/types/game'
import type { PortfolioCompetency, StudentPortfolio } from '@/types/portfolio'

function getCompetencyLevel(score: number): PortfolioCompetency['level'] {
  if (score >= 80) {
    return 'Siap kerja'
  }

  if (score >= 65) {
    return 'Berkembang'
  }

  return 'Perlu latihan'
}

function getReadinessLevel(
  score: number,
): StudentPortfolio['readinessLevel'] {
  if (score >= 80) {
    return 'Siap validasi DUDI'
  }

  if (score >= 65) {
    return 'Berkembang'
  }

  return 'Perlu pendampingan'
}

export function buildStudentPortfolio(sessions: GameSession[]): StudentPortfolio {
  const sortedSessions = [...sessions].sort(
    (a, b) =>
      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
  )
  const latestSession = sortedSessions[0]
  const studentName = latestSession?.studentName ?? 'Nadia Putri'
  const studentId = latestSession?.studentId ?? 'student-nadia'
  const averageScore =
    sortedSessions.length === 0
      ? 0
      : Math.round(
          sortedSessions.reduce((total, session) => total + session.totalScore, 0) /
            sortedSessions.length,
        )
  const competencyMap = new Map<
    string,
    { label: string; total: number; count: number; evidenceCount: number }
  >()

  for (const session of sortedSessions) {
    for (const competency of session.competencyScores) {
      const current = competencyMap.get(competency.competencyId) ?? {
        label: competency.label,
        total: 0,
        count: 0,
        evidenceCount: 0,
      }

      competencyMap.set(competency.competencyId, {
        label: competency.label,
        total: current.total + competency.value,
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

  return {
    studentId,
    studentName,
    headline: 'Kandidat vokasi inklusif untuk tugas data, logika, dan administrasi ringan.',
    readinessScore: averageScore,
    readinessLevel: getReadinessLevel(averageScore),
    lastUpdated: latestSession?.completedAt ?? new Date().toISOString(),
    competencies,
    evidence: sortedSessions.slice(0, 6).map((session) => ({
      id: session.id,
      title: session.gameTitle,
      completedAt: session.completedAt,
      score: session.totalScore,
      summary: `${session.correctAnswers}/${session.totalQuestions} jawaban benar dari simulasi ${session.gameTitle}.`,
    })),
    publicSummary:
      'Portofolio ini menampilkan data kompetensi dari simulasi karier. Informasi sensitif seperti detail medis, catatan internal guru, dan data keluarga tidak dibagikan ke DUDI.',
    supportNeeds: [
      'Instruksi tugas dibuat jelas dan bertahap.',
      'Mode kerja remote atau hybrid lebih disarankan untuk validasi awal.',
      'Lingkungan kerja dengan target harian terukur membantu konsistensi.',
    ],
    privacyNotes: [
      'Tidak menampilkan detail medis atau diagnosis.',
      'Tidak menampilkan catatan internal guru.',
      'Hanya menampilkan kompetensi, bukti simulasi, dan dukungan kerja relevan.',
    ],
  }
}

export function formatPortfolioDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}
