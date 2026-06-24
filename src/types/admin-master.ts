import type { RoleId } from '@/types/roles'

export type AdminMasterEntity =
  | 'users'
  | 'schools'
  | 'companies'
  | 'games'
  | 'indicators'

export type AdminMasterStatus = 'active' | 'draft' | 'archived' | 'inactive'

export type AdminUserMaster = {
  id: string
  name: string
  email: string
  role: RoleId
  organizationId: string
  status: AdminMasterStatus
  createdAt: string
}

export type SchoolMaster = {
  id: string
  name: string
  type: string
  location: string
  status: AdminMasterStatus
  summary: string
  createdAt: string
}

export type CompanyMaster = {
  id: string
  name: string
  industry: string
  location: string
  status: AdminMasterStatus
  summary: string
  createdAt: string
}

export type GameMaster = {
  id: string
  title: string
  category: string
  status: AdminMasterStatus
  competencyIds: string[]
  summary: string
  createdAt: string
}

export type CompetencyIndicatorMaster = {
  id: string
  label: string
  domain: string
  status: AdminMasterStatus
  description: string
  createdAt: string
}

export type AdminDataMaster = {
  users: AdminUserMaster[]
  schools: SchoolMaster[]
  companies: CompanyMaster[]
  games: GameMaster[]
  indicators: CompetencyIndicatorMaster[]
}

export type AdminMasterRecord =
  | AdminUserMaster
  | SchoolMaster
  | CompanyMaster
  | GameMaster
  | CompetencyIndicatorMaster
