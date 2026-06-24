import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'

import { buildStudentPortfolio } from '@/lib/portfolio'
import type { GameSession } from '@/types/game'
import type { StudentPortfolio } from '@/types/portfolio'

const apiBaseUrl =
  import.meta.env.VITE_SYNCVOCA_API_BASE_URL?.replace(/\/$/, '') ??
  'http://localhost:8080'
const demoPortfolioUserId =
  import.meta.env.VITE_SYNCVOCA_DEMO_PORTFOLIO_USER_ID ?? 'user-dudi-techcorp'

type ApiEnvelope<T> = {
  data: T
}

async function requestApi<T>(path: string, init?: RequestInit) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-syncvoca-user-id': demoPortfolioUserId,
      ...init?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`SyncVoca API gagal (${response.status}).`)
  }

  return (await response.json()) as T
}

async function fetchStudentPortfolio(studentProfileId: string) {
  const response = await requestApi<ApiEnvelope<StudentPortfolio>>(
    `/api/v1/portfolios/${studentProfileId}`,
  )

  return response.data
}

export function useStudentPortfolio(
  studentProfileId: string,
  fallbackSessions: GameSession[],
) {
  const fallbackPortfolio = useMemo(
    () => buildStudentPortfolio(fallbackSessions),
    [fallbackSessions],
  )
  const query = useQuery({
    queryKey: ['student-portfolio', studentProfileId],
    queryFn: () => fetchStudentPortfolio(studentProfileId),
    retry: false,
    staleTime: 30_000,
  })

  return {
    portfolio: query.data ?? fallbackPortfolio,
    source: query.isSuccess ? 'api' : 'local',
    isLoading: query.isLoading,
    error: query.error,
  }
}
