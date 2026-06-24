import { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { seedAdminDataMaster } from '@/data/admin-master'
import type {
  AdminDataMaster,
  AdminMasterEntity,
  AdminMasterRecord,
  AdminMasterStatus,
  AdminUserMaster,
  CompanyMaster,
  CompetencyIndicatorMaster,
  GameMaster,
  SchoolMaster,
} from '@/types/admin-master'
import type { RoleId } from '@/types/roles'

const storageKey = 'syncvoca.adminDataMaster'
const storageEventName = 'syncvoca:admin-data-master-updated'
const queryKey = ['admin-data-master']
const apiBaseUrl =
  import.meta.env.VITE_SYNCVOCA_API_BASE_URL?.replace(/\/$/, '') ??
  'http://localhost:8080'
const demoUserId =
  import.meta.env.VITE_SYNCVOCA_DEMO_USER_ID ?? 'user-platform-admin'

type ApiEnvelope<T> = {
  data: T
}

type ApiUser = {
  id: string
  email: string
  name: string
  status: string
  schoolId: string | null
  companyId: string | null
  createdAt: string
  roles: Array<{
    role: {
      code: string
      label: string
    }
  }>
}

type ApiSchool = {
  id: string
  name: string
  type: string
  location: string
  status: string
  summary: string
  createdAt: string
}

type ApiCompany = {
  id: string
  name: string
  industry: string
  location: string
  status: string
  summary: string
  createdAt: string
}

type ApiGame = {
  id: string
  code: string
  title: string
  category: string
  status: string
  summary: string
  createdAt: string
  indicators: Array<{
    indicator: {
      id?: string
      code: string
      label: string
    }
  }>
}

type ApiIndicator = {
  id: string
  code: string
  label: string
  domain: string
  status: string
  description: string
  createdAt: string
}

type ApiAdminDataMaster = {
  users: ApiUser[]
  schools: ApiSchool[]
  companies: ApiCompany[]
  games: ApiGame[]
  indicators: ApiIndicator[]
}

function normalizeStatus(value: string): AdminMasterStatus {
  if (
    value === 'active' ||
    value === 'draft' ||
    value === 'archived' ||
    value === 'inactive'
  ) {
    return value
  }

  return 'draft'
}

function normalizeRole(value: string | undefined): RoleId {
  if (
    value === 'siswa' ||
    value === 'guru' ||
    value === 'orang-tua' ||
    value === 'dudi' ||
    value === 'admin'
  ) {
    return value
  }

  return 'admin'
}

function normalizeMaster(master: Partial<AdminDataMaster>): AdminDataMaster {
  return {
    users: Array.isArray(master.users) ? master.users : seedAdminDataMaster.users,
    schools: Array.isArray(master.schools)
      ? master.schools
      : seedAdminDataMaster.schools,
    companies: Array.isArray(master.companies)
      ? master.companies
      : seedAdminDataMaster.companies,
    games: Array.isArray(master.games) ? master.games : seedAdminDataMaster.games,
    indicators: Array.isArray(master.indicators)
      ? master.indicators
      : seedAdminDataMaster.indicators,
  }
}

function readStoredMaster(): AdminDataMaster {
  if (typeof window === 'undefined') {
    return seedAdminDataMaster
  }

  try {
    const raw = window.localStorage.getItem(storageKey)

    if (!raw) {
      return seedAdminDataMaster
    }

    const parsed = JSON.parse(raw) as Partial<AdminDataMaster>

    return normalizeMaster(parsed)
  } catch {
    return seedAdminDataMaster
  }
}

function writeMaster(master: AdminDataMaster) {
  window.localStorage.setItem(storageKey, JSON.stringify(master))
  window.dispatchEvent(new CustomEvent(storageEventName))
}

export function saveAdminMasterRecord(
  entity: AdminMasterEntity,
  record: AdminMasterRecord,
) {
  const master = readStoredMaster()
  const current = master[entity] as AdminMasterRecord[]
  const withoutDuplicate = current.filter((item) => item.id !== record.id)

  writeMaster({
    ...master,
    [entity]: [record, ...withoutDuplicate].slice(0, 50),
  })
}

async function requestApi<T>(path: string, init?: RequestInit) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-syncvoca-user-id': demoUserId,
      ...init?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`SyncVoca API gagal (${response.status}).`)
  }

  return (await response.json()) as T
}

function mapApiMaster(master: ApiAdminDataMaster): AdminDataMaster {
  return {
    users: master.users.map<AdminUserMaster>((user) => {
      const role = normalizeRole(user.roles[0]?.role.code)

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role,
        organizationId:
          user.schoolId ??
          user.companyId ??
          (role === 'admin' ? 'platform-syncvoca' : '-'),
        status: normalizeStatus(user.status),
        createdAt: user.createdAt,
      }
    }),
    schools: master.schools.map<SchoolMaster>((school) => ({
      id: school.id,
      name: school.name,
      type: school.type,
      location: school.location,
      status: normalizeStatus(school.status),
      summary: school.summary,
      createdAt: school.createdAt,
    })),
    companies: master.companies.map<CompanyMaster>((company) => ({
      id: company.id,
      name: company.name,
      industry: company.industry,
      location: company.location,
      status: normalizeStatus(company.status),
      summary: company.summary,
      createdAt: company.createdAt,
    })),
    games: master.games.map<GameMaster>((game) => ({
      id: game.id,
      title: game.title,
      category: game.category,
      status: normalizeStatus(game.status),
      competencyIds: game.indicators.map(
        (item) => item.indicator.id ?? item.indicator.code,
      ),
      summary: game.summary,
      createdAt: game.createdAt,
    })),
    indicators: master.indicators.map<CompetencyIndicatorMaster>((indicator) => ({
      id: indicator.id,
      label: indicator.label,
      domain: indicator.domain,
      status: normalizeStatus(indicator.status),
      description: indicator.description,
      createdAt: indicator.createdAt,
    })),
  }
}

async function fetchAdminDataMaster() {
  const response = await requestApi<ApiEnvelope<ApiAdminDataMaster>>(
    '/api/v1/admin/data-master',
  )

  return mapApiMaster(response.data)
}

function toApiPayload(entity: AdminMasterEntity, record: AdminMasterRecord) {
  switch (entity) {
    case 'users': {
      const user = record as AdminUserMaster

      return {
        email: user.email,
        name: user.name,
        status: user.status,
        schoolId:
          user.role === 'dudi' ||
          user.role === 'admin' ||
          user.organizationId === 'platform-syncvoca' ||
          user.organizationId === '-'
            ? null
            : user.organizationId,
        companyId: user.role === 'dudi' ? user.organizationId : null,
        roleCodes: [user.role],
      }
    }
    case 'schools': {
      const school = record as SchoolMaster

      return {
        name: school.name,
        type: school.type,
        location: school.location,
        status: school.status,
        summary: school.summary,
      }
    }
    case 'companies': {
      const company = record as CompanyMaster

      return {
        name: company.name,
        industry: company.industry,
        location: company.location,
        status: company.status,
        summary: company.summary,
      }
    }
    case 'games': {
      const game = record as GameMaster

      return {
        code: game.id.replace(/^game-/, ''),
        title: game.title,
        category: game.category,
        status: game.status,
        summary: game.summary,
        indicatorIds: game.competencyIds,
      }
    }
    case 'indicators': {
      const indicator = record as CompetencyIndicatorMaster

      return {
        code: indicator.id.replace(/^indicator-/, ''),
        label: indicator.label,
        domain: indicator.domain,
        status: indicator.status,
        description: indicator.description,
      }
    }
  }
}

async function createApiRecord({
  entity,
  record,
}: {
  entity: AdminMasterEntity
  record: AdminMasterRecord
}) {
  const paths: Record<AdminMasterEntity, string> = {
    users: '/api/v1/admin/users',
    schools: '/api/v1/admin/schools',
    companies: '/api/v1/admin/companies',
    games: '/api/v1/admin/games',
    indicators: '/api/v1/admin/indicators',
  }

  await requestApi<ApiEnvelope<unknown>>(paths[entity], {
    method: 'POST',
    body: JSON.stringify(toApiPayload(entity, record)),
  })
}

export function useAdminDataMaster() {
  const queryClient = useQueryClient()
  const [localMaster, setLocalMaster] = useState<AdminDataMaster>(() =>
    readStoredMaster(),
  )
  const apiQuery = useQuery({
    queryKey,
    queryFn: fetchAdminDataMaster,
    retry: false,
    staleTime: 30_000,
  })
  const apiMutation = useMutation({
    mutationFn: createApiRecord,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey })
    },
  })
  const master = apiQuery.data ?? localMaster
  const source = apiQuery.isSuccess ? 'api' : 'local'

  useEffect(() => {
    const handleChange = () => setLocalMaster(readStoredMaster())

    window.addEventListener('storage', handleChange)
    window.addEventListener(storageEventName, handleChange)

    return () => {
      window.removeEventListener('storage', handleChange)
      window.removeEventListener(storageEventName, handleChange)
    }
  }, [])

  const summary = useMemo(() => {
    const collections = [
      ...master.users,
      ...master.schools,
      ...master.companies,
      ...master.games,
      ...master.indicators,
    ]

    return {
      users: master.users.length,
      schools: master.schools.length,
      companies: master.companies.length,
      games: master.games.length,
      indicators: master.indicators.length,
      active: collections.filter((item) => item.status === 'active').length,
      draft: collections.filter((item) => item.status === 'draft').length,
      archived: collections.filter((item) => item.status === 'archived').length,
      inactive: collections.filter((item) => item.status === 'inactive').length,
      total: collections.length,
    }
  }, [master])

  const resetMaster = useCallback(() => {
    if (source === 'api') {
      void queryClient.invalidateQueries({ queryKey })
      return
    }

    writeMaster(seedAdminDataMaster)
  }, [queryClient, source])

  const saveRecord = useCallback(
    async (entity: AdminMasterEntity, record: AdminMasterRecord) => {
      if (source === 'api') {
        await apiMutation.mutateAsync({ entity, record })
        return
      }

      saveAdminMasterRecord(entity, record)
    },
    [apiMutation, source],
  )

  return {
    master,
    summary,
    resetMaster,
    saveRecord,
    source,
    isLoading: apiQuery.isLoading,
    isSaving: apiMutation.isPending,
    error: apiQuery.error,
  }
}
