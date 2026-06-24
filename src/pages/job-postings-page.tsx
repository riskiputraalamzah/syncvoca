import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ColumnDef } from '@tanstack/react-table'
import {
  ArrowLeft,
  BriefcaseBusiness,
  ClipboardCheck,
  Plus,
  RadioTower,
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
import { jobPostingStatusLabels } from '@/data/job-postings'
import { saveJobPosting, useJobPostings } from '@/hooks/use-job-postings'
import { formatPortfolioDate } from '@/lib/portfolio'
import type { JobPosting, JobPostingStatus, WorkMode } from '@/types/job-posting'

type JobPostingRow = JobPosting & {
  competencyText: string
  supportText: string
}

const columns: ColumnDef<JobPostingRow>[] = [
  {
    accessorKey: 'title',
    header: 'Lowongan',
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.title}</p>
        <p className="text-xs text-muted-foreground">{row.original.companyName}</p>
      </div>
    ),
  },
  {
    accessorKey: 'workMode',
    header: 'Mode',
    cell: ({ row }) => <Badge variant="subtle">{row.original.workMode}</Badge>,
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
        {jobPostingStatusLabels[row.original.status]}
      </Badge>
    ),
  },
  {
    accessorKey: 'competencyText',
    header: 'Kompetensi',
  },
  {
    accessorKey: 'supportText',
    header: 'Dukungan kerja',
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

function splitList(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

export function JobPostingsPage() {
  const { postings, summary } = useJobPostings()
  const [companyName, setCompanyName] = useState('TechCorp Indonesia')
  const [title, setTitle] = useState('Data Entry Admin Junior')
  const [workMode, setWorkMode] = useState<WorkMode>('Remote')
  const [location, setLocation] = useState('Remote / Sidoarjo')
  const [status, setStatus] = useState<JobPostingStatus>('active')
  const [competencyNeeds, setCompetencyNeeds] = useState(
    'Ketelitian, Konsistensi, Logika',
  )
  const [supportTags, setSupportTags] = useState(
    'Instruksi bertahap, Target harian terukur',
  )
  const [description, setDescription] = useState(
    'Membantu input data, pengecekan kode, dan validasi dokumen sederhana dengan alur kerja bertahap.',
  )
  const [savedMessage, setSavedMessage] = useState('')
  const rows: JobPostingRow[] = useMemo(
    () =>
      postings.map((posting) => ({
        ...posting,
        competencyText: posting.competencyNeeds.join(', '),
        supportText: posting.supportTags.join(', '),
      })),
    [postings],
  )

  function handleSave() {
    saveJobPosting({
      id: `job-${Date.now()}`,
      companyName,
      title,
      workMode,
      location,
      status,
      competencyNeeds: splitList(competencyNeeds),
      supportTags: splitList(supportTags),
      description,
      createdAt: new Date().toISOString(),
    })
    setSavedMessage('Lowongan inklusif tersimpan.')
  }

  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link to="/dashboard/dudi">
                <ArrowLeft aria-hidden="true" />
                Dashboard DUDI
              </Link>
            </Button>
            <Button asChild>
              <Link to="/talent-pool">
                Talent Pool
                <BriefcaseBusiness aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Badge variant="success" className="w-fit">
                Lowongan Inklusif
              </Badge>
              <CardTitle className="text-3xl">
                Kelola kebutuhan posisi DUDI.
              </CardTitle>
              <CardDescription>
                Lowongan memuat mode kerja, kompetensi, dan dukungan kerja agar
                talent pool bisa dicocokkan dengan kebutuhan nyata.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-background p-4">
                  <ClipboardCheck className="size-5 text-primary" aria-hidden="true" />
                  <p className="mt-3 text-sm text-muted-foreground">Total</p>
                  <p className="mt-1 text-3xl font-semibold">{summary.total}</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-4">
                  <BriefcaseBusiness
                    className="size-5 text-success"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm text-muted-foreground">Aktif</p>
                  <p className="mt-1 text-3xl font-semibold">{summary.active}</p>
                </div>
                <div className="rounded-lg border border-border bg-background p-4">
                  <RadioTower className="size-5 text-secondary" aria-hidden="true" />
                  <p className="mt-3 text-sm text-muted-foreground">
                    Remote/hybrid
                  </p>
                  <p className="mt-1 text-3xl font-semibold">
                    {summary.remoteOrHybrid}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tambah Lowongan</CardTitle>
              <CardDescription>
                Field bertanda * wajib diisi. Daftar kompetensi dan dukungan
                dipisah koma untuk mock; nanti bisa jadi relasi tabel.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-medium">
                  Perusahaan *
                  <input
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    value={companyName}
                    onChange={(event) => setCompanyName(event.target.value)}
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Judul posisi *
                  <input
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="space-y-2 text-sm font-medium">
                  Mode kerja *
                  <select
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    value={workMode}
                    onChange={(event) => setWorkMode(event.target.value as WorkMode)}
                  >
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Onsite">Onsite</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Status *
                  <select
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    value={status}
                    onChange={(event) =>
                      setStatus(event.target.value as JobPostingStatus)
                    }
                  >
                    <option value="active">Aktif</option>
                    <option value="draft">Draft</option>
                    <option value="closed">Ditutup</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Lokasi *
                  <input
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                  />
                </label>
              </div>

              <label className="space-y-2 text-sm font-medium">
                Kompetensi dibutuhkan *
                <input
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  value={competencyNeeds}
                  onChange={(event) => setCompetencyNeeds(event.target.value)}
                />
              </label>

              <label className="space-y-2 text-sm font-medium">
                Dukungan kerja *
                <input
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  value={supportTags}
                  onChange={(event) => setSupportTags(event.target.value)}
                />
              </label>

              <label className="space-y-2 text-sm font-medium">
                Deskripsi *
                <textarea
                  className="min-h-28 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm leading-6"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </label>

              <Button
                className="w-full"
                disabled={
                  !companyName ||
                  !title ||
                  !location ||
                  !competencyNeeds ||
                  !supportTags ||
                  !description
                }
                onClick={handleSave}
                type="button"
              >
                <Plus aria-hidden="true" />
                Simpan Lowongan
              </Button>
              {savedMessage && (
                <p className="text-sm font-medium text-success">{savedMessage}</p>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daftar Lowongan</CardTitle>
            <CardDescription>
              Search, sorting, filter status, dan pagination disiapkan untuk
              workflow DUDI.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={rows}
              emptyMessage="Belum ada lowongan pada filter ini."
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
                  label: 'Ditutup',
                  value: 'closed',
                  predicate: (row) => row.status === 'closed',
                },
              ]}
              searchPlaceholder="Cari lowongan, kompetensi, atau dukungan..."
            />
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
