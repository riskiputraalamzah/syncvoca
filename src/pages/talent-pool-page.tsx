import { Link } from 'react-router-dom'
import type { ColumnDef } from '@tanstack/react-table'
import {
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  ShieldCheck,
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
import { useGameSessions } from '@/hooks/use-game-sessions'
import { useIndustryValidations } from '@/hooks/use-industry-validations'
import { useJobPostings } from '@/hooks/use-job-postings'
import { useStudentPortfolio } from '@/hooks/use-student-portfolio'

type TalentRow = {
  id: string
  name: string
  targetRole: string
  topCompetency: string
  readinessScore: number
  workMode: 'Remote' | 'Hybrid' | 'Onsite'
  supportSummary: string
  validationStatus: 'Seal diterbitkan' | 'Perlu review' | 'Belum validasi'
  portfolioHref?: string
  validationHref?: string
}

const staticTalentRows: TalentRow[] = [
  {
    id: 'talent-raka',
    name: 'Raka Pratama',
    targetRole: 'Logic QA Assistant',
    topCompetency: 'Logika',
    readinessScore: 78,
    workMode: 'Remote',
    supportSummary: 'Mode fokus sederhana dan target harian pendek.',
    validationStatus: 'Perlu review',
  },
  {
    id: 'talent-salsa',
    name: 'Salsa Aulia',
    targetRole: 'Graphic Sorting Assistant',
    topCompetency: 'Adaptasi',
    readinessScore: 74,
    workMode: 'Hybrid',
    supportSummary: 'Kontras tinggi dan instruksi visual.',
    validationStatus: 'Belum validasi',
  },
]

const columns: ColumnDef<TalentRow>[] = [
  {
    accessorKey: 'name',
    header: 'Kandidat',
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.name}</p>
        <p className="text-xs text-muted-foreground">{row.original.targetRole}</p>
      </div>
    ),
  },
  {
    accessorKey: 'topCompetency',
    header: 'Kompetensi',
  },
  {
    accessorKey: 'readinessScore',
    header: 'Readiness',
    cell: ({ row }) => (
      <Badge variant={row.original.readinessScore >= 80 ? 'success' : 'outline'}>
        {row.original.readinessScore}
      </Badge>
    ),
  },
  {
    accessorKey: 'workMode',
    header: 'Mode',
    cell: ({ row }) => <Badge variant="subtle">{row.original.workMode}</Badge>,
  },
  {
    accessorKey: 'validationStatus',
    header: 'Validasi',
    cell: ({ row }) => (
      <Badge
        variant={
          row.original.validationStatus === 'Seal diterbitkan'
            ? 'success'
            : row.original.validationStatus === 'Perlu review'
              ? 'warning'
              : 'outline'
        }
      >
        {row.original.validationStatus}
      </Badge>
    ),
  },
  {
    accessorKey: 'supportSummary',
    header: 'Dukungan kerja',
  },
  {
    id: 'actions',
    header: 'Aksi',
    cell: ({ row }) => (
      <div className="flex flex-col gap-2">
        {row.original.portfolioHref && row.original.validationHref ? (
          <>
            <Button asChild size="sm" variant="outline">
              <Link to={row.original.portfolioHref}>Portofolio</Link>
            </Button>
            <Button asChild size="sm">
              <Link to={row.original.validationHref}>Validasi</Link>
            </Button>
          </>
        ) : (
          <Badge variant="outline">Demo berikutnya</Badge>
        )}
      </div>
    ),
  },
]

export function TalentPoolPage() {
  const { sessions } = useGameSessions()
  const { portfolio, source } = useStudentPortfolio('student-nadia', sessions)
  const { latestValidation } = useIndustryValidations('student-nadia')
  const { summary: jobSummary } = useJobPostings()
  const topCompetency =
    [...portfolio.competencies].sort((a, b) => b.score - a.score)[0]?.label ??
    'Ketelitian'
  const nadiaRow: TalentRow = {
    id: 'talent-nadia',
    name: portfolio.studentName,
    targetRole: 'Data Entry Admin',
    topCompetency,
    readinessScore: portfolio.readinessScore,
    workMode: 'Remote',
    supportSummary: portfolio.supportNeeds[0] ?? 'Instruksi kerja bertahap.',
    validationStatus: latestValidation
      ? latestValidation.status === 'issued'
        ? 'Seal diterbitkan'
        : 'Perlu review'
      : 'Belum validasi',
    portfolioHref: '/portfolio/student-nadia',
    validationHref: '/validation/student-nadia',
  }
  const rows = [nadiaRow, ...staticTalentRows]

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
              <Link to="/jobs">
                Lowongan
                <BriefcaseBusiness aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <Badge variant="success" className="w-fit">
              Talent Pool
            </Badge>
            <div className="mt-3">
              <Badge variant={source === 'api' ? 'success' : 'warning'}>
                {source === 'api' ? 'Portfolio API' : 'Fallback lokal'}
              </Badge>
            </div>
            <CardTitle className="text-3xl">
              Kandidat berbasis kompetensi, bukan data sensitif.
            </CardTitle>
            <CardDescription>
              DUDI melihat readiness, kompetensi, dukungan kerja, dan status
              validasi. Detail medis dan catatan internal guru tetap tersembunyi.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="rounded-lg border border-border bg-background p-4">
                <Users className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">Kandidat</p>
                <p className="mt-1 text-3xl font-semibold">{rows.length}</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <BadgeCheck className="size-5 text-success" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">Seal terbit</p>
                <p className="mt-1 text-3xl font-semibold">
                  {
                    rows.filter((row) => row.validationStatus === 'Seal diterbitkan')
                      .length
                  }
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <ClipboardCheck
                  className="size-5 text-secondary"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm text-muted-foreground">
                  Lowongan aktif
                </p>
                <p className="mt-1 text-3xl font-semibold">{jobSummary.active}</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <BriefcaseBusiness
                  className="size-5 text-warning"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm text-muted-foreground">
                  Lowongan remote/hybrid
                </p>
                <p className="mt-1 text-3xl font-semibold">
                  {jobSummary.remoteOrHybrid}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tabel Talent Pool</CardTitle>
            <CardDescription>
              Search dan filter dibuat untuk workflow rekrutmen DUDI, lalu
              kandidat bisa dibandingkan dengan lowongan aktif.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={rows}
              emptyMessage="Belum ada kandidat pada filter ini."
              filterLabel="Validasi"
              filters={[
                {
                  label: 'Seal diterbitkan',
                  value: 'issued',
                  predicate: (row) => row.validationStatus === 'Seal diterbitkan',
                },
                {
                  label: 'Perlu review',
                  value: 'review',
                  predicate: (row) => row.validationStatus === 'Perlu review',
                },
                {
                  label: 'Belum validasi',
                  value: 'none',
                  predicate: (row) => row.validationStatus === 'Belum validasi',
                },
              ]}
              searchPlaceholder="Cari kandidat, kompetensi, atau mode kerja..."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <ShieldCheck className="size-5 text-success" aria-hidden="true" />
            <CardTitle>Guardrail Data DUDI</CardTitle>
            <CardDescription>
              Talent pool sengaja hanya menampilkan data yang relevan untuk
              pekerjaan dan validasi industri.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                'Tidak menampilkan detail medis atau diagnosis.',
                'Tidak membuka catatan internal guru.',
                'Aksi validasi memakai snapshot portofolio yang aman dibagikan.',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-border bg-background p-4 text-sm leading-6 text-muted-foreground"
                >
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
