import { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { seedGameSessions } from '@/data/games'
import type { GameSession } from '@/types/game'

const storageKey = 'syncvoca.logicQuest.sessions'
const storageEventName = 'syncvoca:game-sessions-updated'
const queryKey = ['game-sessions', 'student-nadia']
const apiBaseUrl =
  import.meta.env.VITE_SYNCVOCA_API_BASE_URL?.replace(/\/$/, '') ??
  'http://localhost:8080'
const demoStudentUserId =
  import.meta.env.VITE_SYNCVOCA_DEMO_STUDENT_USER_ID ?? 'user-student-nadia'

type GameSessionSource = 'api' | 'local'

type ApiEnvelope<T> = {
  data: T
}

function sortSessions(sessions: GameSession[]) {
  return [...sessions].sort(
    (a, b) =>
      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
  )
}

function readStoredSessions(): GameSession[] {
  if (typeof window === 'undefined') {
    return sortSessions(seedGameSessions)
  }

  try {
    const raw = window.localStorage.getItem(storageKey)

    if (!raw) {
      return sortSessions(seedGameSessions)
    }

    const parsed = JSON.parse(raw) as GameSession[]

    if (!Array.isArray(parsed)) {
      return sortSessions(seedGameSessions)
    }

    return sortSessions(parsed)
  } catch {
    return sortSessions(seedGameSessions)
  }
}

function writeSessions(sessions: GameSession[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(sessions))
  window.dispatchEvent(new CustomEvent(storageEventName))
}

export function saveGameSession(session: GameSession) {
  const existing = readStoredSessions()
  const withoutDuplicate = existing.filter((item) => item.id !== session.id)

  writeSessions([session, ...withoutDuplicate].slice(0, 12))
}

async function requestApi<T>(path: string, init?: RequestInit) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-syncvoca-user-id': demoStudentUserId,
      ...init?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`SyncVoca API gagal (${response.status}).`)
  }

  return (await response.json()) as T
}

async function fetchGameSessions() {
  const response = await requestApi<ApiEnvelope<GameSession[]>>(
    '/api/v1/game-sessions?studentProfileId=student-nadia&limit=12',
  )

  return sortSessions(response.data)
}

async function createApiGameSession(session: GameSession) {
  const payload = {
    id: session.id,
    gameCode: session.gameId,
    studentProfileId: session.studentId,
    startedAt: session.startedAt,
    completedAt: session.completedAt,
    totalQuestions: session.totalQuestions,
    correctAnswers: session.correctAnswers,
    totalScore: session.totalScore,
    competencyScores: session.competencyScores.map((score) => ({
      competencyId: score.competencyId,
      value: score.value,
    })),
  }

  const response = await requestApi<ApiEnvelope<GameSession>>(
    '/api/v1/game-sessions',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    },
  )

  return response.data
}

export function useGameSessions() {
  const queryClient = useQueryClient()
  const [localSessions, setLocalSessions] = useState<GameSession[]>(() =>
    readStoredSessions(),
  )
  const apiQuery = useQuery({
    queryKey,
    queryFn: fetchGameSessions,
    retry: false,
    staleTime: 30_000,
  })
  const apiMutation = useMutation({
    mutationFn: createApiGameSession,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey })
    },
  })
  const sessions = apiQuery.data ?? localSessions
  const source: GameSessionSource = apiQuery.isSuccess ? 'api' : 'local'

  useEffect(() => {
    const handleChange = () => setLocalSessions(readStoredSessions())

    window.addEventListener('storage', handleChange)
    window.addEventListener(storageEventName, handleChange)

    return () => {
      window.removeEventListener('storage', handleChange)
      window.removeEventListener(storageEventName, handleChange)
    }
  }, [])

  const resetSessions = useCallback(() => {
    if (source === 'api') {
      void queryClient.invalidateQueries({ queryKey })
      return
    }

    writeSessions(seedGameSessions)
  }, [queryClient, source])

  const saveSession = useCallback(
    async (session: GameSession) => {
      if (source === 'api') {
        return apiMutation.mutateAsync(session)
      }

      saveGameSession(session)
      return session
    },
    [apiMutation, source],
  )

  const summary = useMemo(() => {
    const latest = sessions[0]
    const averageScore =
      sessions.length === 0
        ? 0
        : Math.round(
            sessions.reduce((total, session) => total + session.totalScore, 0) /
              sessions.length,
          )

    const competencyTotals = new Map<
      string,
      { label: string; total: number; count: number }
    >()

    for (const session of sessions) {
      for (const score of session.competencyScores) {
        const current = competencyTotals.get(score.competencyId) ?? {
          label: score.label,
          total: 0,
          count: 0,
        }

        competencyTotals.set(score.competencyId, {
          label: score.label,
          total: current.total + score.value,
          count: current.count + 1,
        })
      }
    }

    const competencyAverages = Array.from(competencyTotals.entries()).map(
      ([id, item]) => ({
        id,
        label: item.label,
        value: Math.round(item.total / item.count),
      }),
    )

    return {
      latest,
      averageScore,
      totalSessions: sessions.length,
      competencyAverages,
    }
  }, [sessions])

  return {
    sessions,
    summary,
    resetSessions,
    saveSession,
    source,
    isLoading: apiQuery.isLoading,
    isSaving: apiMutation.isPending,
    error: apiQuery.error,
  }
}
