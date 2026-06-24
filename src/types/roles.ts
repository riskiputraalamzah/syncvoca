export type RoleId = 'siswa' | 'guru' | 'orang-tua' | 'dudi' | 'admin'

export type RoleStat = {
  label: string
  value: string
  helper: string
}

export type RoleFocusItem = {
  title: string
  summary: string
  status: string
}

export type RoleTable = {
  title: string
  description: string
  columns: string[]
  rows: string[][]
}

export type RoleProfile = {
  id: RoleId
  label: string
  accountName: string
  organization: string
  portalDescription: string
  dashboardTitle: string
  dashboardSubtitle: string
  primaryAction: string
  activeModule: string
  stats: RoleStat[]
  focusItems: RoleFocusItem[]
  table: RoleTable
  nextSteps: string[]
  progress: {
    label: string
    value: number
  }[]
}
