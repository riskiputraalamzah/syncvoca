import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ColumnDef } from '@tanstack/react-table'
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  Database,
  Gamepad2,
  ListChecks,
  Plus,
  RotateCcw,
  Users,
} from 'lucide-react'

import { BrandMark } from '@/components/brand-mark'
import { DataTable } from '@/components/data/data-table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { adminMasterStatusLabels } from '@/data/admin-master'
import { useAdminDataMaster } from '@/hooks/use-admin-data-master'
import { formatPortfolioDate } from '@/lib/portfolio'
import type {
  AdminDataMaster,
  AdminMasterEntity,
  AdminMasterRecord,
  AdminMasterStatus,
  CompetencyIndicatorMaster,
  SchoolMaster,
} from '@/types/admin-master'
import type { RoleId } from '@/types/roles'

type MasterTableRow = {
  id: string
  primary: string
  secondary: string
  category: string
  relation: string
  status: AdminMasterStatus
  createdAt: string
}

type EntityMeta = {
  label: string
  description: string
  categoryLabel: string
  relationLabel: string
  summaryLabel: string
  namePlaceholder: string
  relationPlaceholder: string
  summaryPlaceholder: string
  categoryOptions: string[]
  icon: typeof Users
}

const entityMeta: Record<AdminMasterEntity, EntityMeta> = {
  users: {
    label: 'User',
    description: 'Akun login dan role akses platform.',
    categoryLabel: 'Role',
    relationLabel: 'Organization ID',
    summaryLabel: 'Catatan akun',
    namePlaceholder: 'Nama pengguna',
    relationPlaceholder: 'school-smk-inklusi-pilot',
    summaryPlaceholder: 'Akun demo untuk role tertentu.',
    categoryOptions: ['siswa', 'guru', 'orang-tua', 'dudi', 'admin'],
    icon: Users,
  },
  schools: {
    label: 'Sekolah',
    description: 'Institusi pendidikan dan mitra pelatihan.',
    categoryLabel: 'Tipe sekolah',
    relationLabel: 'Lokasi',
    summaryLabel: 'Ringkasan',
    namePlaceholder: 'Nama sekolah',
    relationPlaceholder: 'Sidoarjo',
    summaryPlaceholder: 'Fokus program vokasi atau pilot sekolah.',
    categoryOptions: ['SMK Inklusi', 'SLB', 'Mitra Pelatihan'],
    icon: Building2,
  },
  companies: {
    label: 'DUDI',
    description: 'Mitra industri untuk lowongan dan validasi.',
    categoryLabel: 'Industri',
    relationLabel: 'Lokasi kerja',
    summaryLabel: 'Ringkasan',
    namePlaceholder: 'Nama perusahaan',
    relationPlaceholder: 'Remote / Surabaya',
    summaryPlaceholder: 'Kebutuhan kerja inklusif dan tipe kemitraan.',
    categoryOptions: ['Administrasi Data', 'Desain Digital', 'Logistik', 'Retail'],
    icon: BriefcaseBusiness,
  },
  games: {
    label: 'Game',
    description: 'Master simulasi dan kompetensi yang dipakai.',
    categoryLabel: 'Kategori simulasi',
    relationLabel: 'Indicator IDs',
    summaryLabel: 'Deskripsi simulasi',
    namePlaceholder: 'Nama game',
    relationPlaceholder: 'indicator-accuracy, indicator-logic, indicator-consistency',
    summaryPlaceholder: 'Tujuan simulasi dan data kompetensi yang dihasilkan.',
    categoryOptions: [
      'Simulasi Logika Kerja',
      'Simulasi Administrasi',
      'Simulasi Visual',
      'Simulasi Motorik',
    ],
    icon: Gamepad2,
  },
  indicators: {
    label: 'Indikator',
    description: 'Master indikator kompetensi vokasi.',
    categoryLabel: 'Domain',
    relationLabel: 'Relasi awal',
    summaryLabel: 'Deskripsi indikator',
    namePlaceholder: 'Nama indikator',
    relationPlaceholder: 'GameSession -> CompetencyScore',
    summaryPlaceholder: 'Definisi kompetensi dan bukti yang dihitung.',
    categoryOptions: ['Kognitif', 'Motorik', 'Sosial', 'Adaptasi', 'Vokasi'],
    icon: ListChecks,
  },
}

const entityOptions = Object.keys(entityMeta) as AdminMasterEntity[]

const columns: ColumnDef<MasterTableRow>[] = [
  {
    accessorKey: 'primary',
    header: 'Data master',
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.primary}</p>
        <p className="text-xs text-muted-foreground">{row.original.id}</p>
      </div>
    ),
  },
  {
    accessorKey: 'category',
    header: 'Kategori',
    cell: ({ row }) => <Badge variant="subtle">{row.original.category}</Badge>,
  },
  {
    accessorKey: 'relation',
    header: 'Relasi normalisasi',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <Badge
        variant={
          row.original.status === 'active'
            ? 'success'
            : row.original.status === 'draft'
              ? 'warning'
              : 'outline'
        }
      >
        {adminMasterStatusLabels[row.original.status]}
      </Badge>
    ),
  },
  {
    accessorKey: 'secondary',
    header: 'Catatan',
  },
  {
    accessorKey: 'createdAt',
    header: 'Dibuat',
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {formatPortfolioDate(row.original.createdAt)}
      </span>
    ),
  },
]

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function splitIds(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function mapRows(entity: AdminMasterEntity, master: AdminDataMaster) {
  switch (entity) {
    case 'users':
      return master.users.map((item) => ({
        id: item.id,
        primary: item.name,
        secondary: item.email,
        category: item.role,
        relation: item.organizationId,
        status: item.status,
        createdAt: item.createdAt,
      }))
    case 'schools':
      return master.schools.map((item) => ({
        id: item.id,
        primary: item.name,
        secondary: item.summary,
        category: item.type,
        relation: item.location,
        status: item.status,
        createdAt: item.createdAt,
      }))
    case 'companies':
      return master.companies.map((item) => ({
        id: item.id,
        primary: item.name,
        secondary: item.summary,
        category: item.industry,
        relation: item.location,
        status: item.status,
        createdAt: item.createdAt,
      }))
    case 'games':
      return master.games.map((item) => ({
        id: item.id,
        primary: item.title,
        secondary: item.summary,
        category: item.category,
        relation: item.competencyIds.join(', '),
        status: item.status,
        createdAt: item.createdAt,
      }))
    case 'indicators':
      return master.indicators.map((item) => ({
        id: item.id,
        primary: item.label,
        secondary: item.description,
        category: item.domain,
        relation: 'games -> game_indicators -> competency_scores',
        status: item.status,
        createdAt: item.createdAt,
      }))
  }
}

function createRecord({
  entity,
  name,
  category,
  relation,
  summary,
  status,
}: {
  entity: AdminMasterEntity
  name: string
  category: string
  relation: string
  summary: string
  status: AdminMasterStatus
}): AdminMasterRecord {
  const slug = slugify(name) || String(Date.now())
  const createdAt = new Date().toISOString()

  switch (entity) {
    case 'users':
      return {
        id: `user-${slug}`,
        name,
        email: `${slug}@syncvoca.demo`,
        role: category as RoleId,
        organizationId: relation,
        status,
        createdAt,
      }
    case 'schools':
      return {
        id: `school-${slug}`,
        name,
        type: category as SchoolMaster['type'],
        location: relation,
        status,
        summary,
        createdAt,
      }
    case 'companies':
      return {
        id: `company-${slug}`,
        name,
        industry: category,
        location: relation,
        status,
        summary,
        createdAt,
      }
    case 'games':
      return {
        id: `game-${slug}`,
        title: name,
        category,
        status,
        competencyIds: splitIds(relation),
        summary,
        createdAt,
      }
    case 'indicators':
      return {
        id: slug,
        label: name,
        domain: category as CompetencyIndicatorMaster['domain'],
        status,
        description: `${summary} Relasi awal: ${relation}.`,
        createdAt,
      }
  }
}

export function AdminDataMasterPage() {
  const {
    master,
    summary,
    resetMaster,
    saveRecord,
    source,
    isLoading,
    isSaving,
    error,
  } = useAdminDataMaster()
  const [activeEntity, setActiveEntity] = useState<AdminMasterEntity>('users')
  const [name, setName] = useState('')
  const [category, setCategory] = useState(entityMeta.users.categoryOptions[0])
  const [relation, setRelation] = useState(entityMeta.users.relationPlaceholder)
  const [recordSummary, setRecordSummary] = useState('')
  const [status, setStatus] = useState<AdminMasterStatus>('active')
  const [savedMessage, setSavedMessage] = useState('')
  const activeMeta = entityMeta[activeEntity]
  const rows = useMemo(() => mapRows(activeEntity, master), [activeEntity, master])

  function handleEntityChange(entity: AdminMasterEntity) {
    const nextMeta = entityMeta[entity]

    setActiveEntity(entity)
    setCategory(nextMeta.categoryOptions[0])
    setRelation(nextMeta.relationPlaceholder)
    setName('')
    setRecordSummary('')
    setStatus('active')
    setSavedMessage('')
  }

  async function handleSave() {
    if (!name || !category || !relation || !recordSummary) {
      return
    }

    try {
      await saveRecord(
        activeEntity,
        createRecord({
          entity: activeEntity,
          name,
          category,
          relation,
          summary: recordSummary,
          status,
        }),
      )
      setSavedMessage(
        source === 'api'
          ? `Data ${activeMeta.label.toLowerCase()} tersimpan ke API.`
          : `Data ${activeMeta.label.toLowerCase()} tersimpan ke fallback lokal.`,
      )
      setName('')
      setRecordSummary('')
    } catch (saveError) {
      setSavedMessage(
        saveError instanceof Error
          ? saveError.message
          : 'Data belum bisa disimpan.',
      )
    }
  }

  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <Button asChild variant="outline">
            <Link to="/dashboard/admin">
              <ArrowLeft aria-hidden="true" />
              Dashboard Admin
            </Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <Badge variant="success" className="w-fit">
              Data Master Admin
            </Badge>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant={source === 'api' ? 'success' : 'warning'}>
                {source === 'api' ? 'API aktif' : 'Fallback lokal'}
              </Badge>
              {isLoading && <Badge variant="subtle">Memuat API</Badge>}
              {error && (
                <Badge variant="outline">API belum tersambung</Badge>
              )}
            </div>
            <CardTitle className="text-3xl">
              Kelola fondasi data dari backend RDBMS.
            </CardTitle>
            <CardDescription>
              Entitas user, sekolah, DUDI, game, dan indikator dipisah agar
              alur demo tetap rapi dan mengikuti schema normal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="rounded-lg border border-border bg-background p-4">
                <Database className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">Total record</p>
                <p className="mt-1 text-3xl font-semibold">{summary.total}</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <Users className="size-5 text-secondary" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">User</p>
                <p className="mt-1 text-3xl font-semibold">{summary.users}</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <BriefcaseBusiness
                  className="size-5 text-success"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm text-muted-foreground">DUDI</p>
                <p className="mt-1 text-3xl font-semibold">{summary.companies}</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <ListChecks className="size-5 text-warning" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">Indikator</p>
                <p className="mt-1 text-3xl font-semibold">
                  {summary.indicators}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pilih Entitas</CardTitle>
                <CardDescription>
                  Segment ini menjaga data master tetap terpisah per ownership.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-2">
                {entityOptions.map((entity) => {
                  const meta = entityMeta[entity]
                  const Icon = meta.icon

                  return (
                    <button
                      key={entity}
                      className={`flex items-start gap-3 rounded-lg border p-3 text-left transition ${
                        activeEntity === entity
                          ? 'border-primary bg-accent text-accent-foreground'
                          : 'border-border bg-background hover:bg-muted'
                      }`}
                      onClick={() => handleEntityChange(entity)}
                      type="button"
                    >
                      <Icon className="mt-0.5 size-5" aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-semibold">
                          {meta.label}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                          {meta.description}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tambah {activeMeta.label}</CardTitle>
                <CardDescription>
                  Field bertanda * wajib. Saat API aktif, data tersimpan ke
                  backend; jika API mati, form memakai fallback lokal.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <label className="space-y-2 text-sm font-medium">
                  Nama *
                  <input
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    placeholder={activeMeta.namePlaceholder}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium">
                    {activeMeta.categoryLabel} *
                    <select
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                      value={category}
                      onChange={(event) => setCategory(event.target.value)}
                    >
                      {activeMeta.categoryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-2 text-sm font-medium">
                    Status *
                    <select
                      className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                      value={status}
                      onChange={(event) =>
                        setStatus(event.target.value as AdminMasterStatus)
                      }
                    >
                      <option value="active">Aktif</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Arsip</option>
                    </select>
                  </label>
                </div>

                <label className="space-y-2 text-sm font-medium">
                  {activeMeta.relationLabel} *
                  <input
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    placeholder={activeMeta.relationPlaceholder}
                    value={relation}
                    onChange={(event) => setRelation(event.target.value)}
                  />
                </label>

                <label className="space-y-2 text-sm font-medium">
                  {activeMeta.summaryLabel} *
                  <textarea
                    className="min-h-24 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm leading-6"
                    placeholder={activeMeta.summaryPlaceholder}
                    value={recordSummary}
                    onChange={(event) => setRecordSummary(event.target.value)}
                  />
                </label>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    className="flex-1"
                    disabled={
                      isSaving || !name || !category || !relation || !recordSummary
                    }
                    onClick={handleSave}
                    type="button"
                  >
                    <Plus aria-hidden="true" />
                    {isSaving ? 'Menyimpan...' : 'Simpan Data'}
                  </Button>
                  <Button onClick={resetMaster} type="button" variant="outline">
                    <RotateCcw aria-hidden="true" />
                    {source === 'api' ? 'Refresh API' : 'Reset Mock'}
                  </Button>
                </div>
                {savedMessage && (
                  <p className="text-sm font-medium text-success">{savedMessage}</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Catatan Normalisasi</CardTitle>
                <CardDescription>
                  Ini menjadi pegangan saat backend dan database mulai dibuat.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3">
                {[
                  'users.organizationId merujuk ke schools atau companies, bukan menyalin data organisasi.',
                  'games dan indicators nanti perlu join table game_indicators.',
                  'competency_scores harus menyimpan fakta per session dan indikator.',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-border bg-background p-4 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <CardTitle>Tabel {activeMeta.label}</CardTitle>
                  <CardDescription>{activeMeta.description}</CardDescription>
                </div>
                <Badge variant="subtle">{rows.length} record</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={rows}
                emptyMessage="Belum ada data master pada entitas ini."
                filterLabel="Status"
                filters={[
                  {
                    label: 'Aktif',
                    value: 'active',
                    predicate: (row) => row.status === 'active',
                  },
                  {
                    label: 'Draft',
                    value: 'draft',
                    predicate: (row) => row.status === 'draft',
                  },
                  {
                    label: 'Arsip',
                    value: 'archived',
                    predicate: (row) => row.status === 'archived',
                  },
                ]}
                searchPlaceholder="Cari nama, kategori, relasi, atau catatan..."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
