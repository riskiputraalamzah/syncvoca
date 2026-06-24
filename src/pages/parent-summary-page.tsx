import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import type { ColumnDef } from '@tanstack/react-table'
import {
  ArrowLeft,
  BookOpenCheck,
  CalendarCheck,
  ChartNoAxesCombined,
  ClipboardCheck,
  ShieldCheck,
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
import { Progress } from '@/components/ui/progress'
import { useGameSessions } from '@/hooks/use-game-sessions'
import { useTeacherNotes } from '@/hooks/use-teacher-notes'
import { buildStudentPortfolio, formatPortfolioDate } from '@/lib/portfolio'
import type { GameSession } from '@/types/game'

type ParentActivityRow = {
  id: string
  activity: string
  completedAt: string
  score: number
  topCompetency: string
  homeSupport: string
  status: 'Stabil' | 'Perlu latihan ringan'
}

function getTopCompetency(session: GameSession) {
  return [...session.competencyScores].sort((a, b) => b.value - a.value)[0]
}

function getHomeSupport(session: GameSession) {
  const topCompetency = getTopCompetency(session)?.label ?? 'fokus tugas'

  if (session.totalScore >= 80) {
    return `Pertahankan latihan ${topCompetency.toLowerCase()} dengan durasi pendek.`
  }

  return `Ulangi ${topCompetency.toLowerCase()} dengan instruksi bertahap.`
}

const columns: ColumnDef<ParentActivityRow>[] = [
  {
    accessorKey: 'activity',
    header: 'Aktivitas',
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.activity}</p>
        <p className="text-xs text-muted-foreground">
          {formatPortfolioDate(row.original.completedAt)}
        </p>
      </div>
    ),
  },
  {
    accessorKey: 'score',
    header: 'Hasil',
    cell: ({ row }) => (
      <Badge variant={row.original.score >= 80 ? 'success' : 'outline'}>
        {row.original.score}
      </Badge>
    ),
  },
  {
    accessorKey: 'topCompetency',
    header: 'Kekuatan',
  },
  {
    accessorKey: 'homeSupport',
    header: 'Pendampingan rumah',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <Badge variant={row.original.status === 'Stabil' ? 'success' : 'warning'}>
        {row.original.status}
      </Badge>
    ),
  },
]

export function ParentSummaryPage() {
  const { sessions, summary } = useGameSessions()
  const { notes } = useTeacherNotes('student-nadia')
  const portfolio = buildStudentPortfolio(sessions)
  const topCompetency = useMemo(
    () => [...portfolio.competencies].sort((a, b) => b.score - a.score)[0],
    [portfolio.competencies],
  )
  const practiceCompetency = useMemo(
    () => [...portfolio.competencies].sort((a, b) => a.score - b.score)[0],
    [portfolio.competencies],
  )
  const rows: ParentActivityRow[] = sessions.slice(0, 8).map((session) => ({
    id: session.id,
    activity: session.gameTitle,
    completedAt: session.completedAt,
    score: session.totalScore,
    topCompetency: getTopCompetency(session)?.label ?? 'Belum ada indikator',
    homeSupport: getHomeSupport(session),
    status: session.totalScore >= 80 ? 'Stabil' : 'Perlu latihan ringan',
  }))
  const weeklyPlan = [
    {
      title: `Pertahankan ${topCompetency?.label ?? 'ketelitian'}`,
      cadence: '3 kali per minggu',
      summary:
        'Gunakan tugas singkat 10 menit dengan satu instruksi utama di setiap sesi.',
    },
    {
      title: `Latih ${practiceCompetency?.label ?? 'adaptasi tugas'}`,
      cadence: '2 kali per minggu',
      summary:
        'Mulai dari contoh visual, lalu minta anak mengulang langkahnya dengan checklist.',
    },
    {
      title: 'Review bersama guru',
      cadence: '1 kali per minggu',
      summary:
        'Bahas progres umum dan dukungan rumah tanpa membuka catatan internal guru.',
    },
  ]

  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link to="/dashboard/orang-tua">
                <ArrowLeft aria-hidden="true" />
                Dashboard Orang Tua
              </Link>
            </Button>
            <Button asChild>
              <Link to="/portfolio/student-nadia">
                Portofolio
                <BookOpenCheck aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <Badge variant="success" className="w-fit">
              Ringkasan Orang Tua
            </Badge>
            <CardTitle className="text-3xl">
              Progres Nadia dalam bahasa yang mudah dipahami.
            </CardTitle>
            <CardDescription>
              Halaman ini menampilkan aktivitas, kekuatan, dan rekomendasi
              pendampingan rumah tanpa membuka detail sensitif atau catatan
              internal guru.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="rounded-lg border border-border bg-background p-4">
                <CalendarCheck className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">
                  Aktivitas tersimpan
                </p>
                <p className="mt-1 text-3xl font-semibold">
                  {summary.totalSessions}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <ChartNoAxesCombined
                  className="size-5 text-secondary"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm text-muted-foreground">
                  Rata-rata hasil
                </p>
                <p className="mt-1 text-3xl font-semibold">
                  {summary.averageScore}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <ClipboardCheck
                  className="size-5 text-success"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm text-muted-foreground">
                  Kekuatan utama
                </p>
                <p className="mt-1 text-2xl font-semibold">
                  {topCompetency?.label ?? 'Ketelitian'}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <BookOpenCheck className="size-5 text-warning" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">
                  Rekomendasi siap
                </p>
                <p className="mt-1 text-3xl font-semibold">
                  {Math.max(notes.length, weeklyPlan.length)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <CardHeader>
              <CardTitle>Indikator Anak</CardTitle>
              <CardDescription>
                Angka ini berasal dari session simulasi dan dipakai sebagai
                bahasa progres umum.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {portfolio.competencies.map((competency) => (
                <div key={competency.id}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium">{competency.label}</span>
                    <span className="text-muted-foreground">
                      {competency.score}%
                    </span>
                  </div>
                  <Progress value={competency.score} />
                  <p className="mt-1 text-xs text-muted-foreground">
                    {competency.level}, {competency.evidenceCount} bukti aktivitas.
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Rencana Pendampingan Rumah</CardTitle>
              <CardDescription>
                Rekomendasi dibuat singkat agar mudah dijalankan keluarga.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {weeklyPlan.map((item) => (
                <article
                  key={item.title}
                  className="rounded-lg border border-border bg-background p-4"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {item.summary}
                      </p>
                    </div>
                    <Badge variant="subtle">{item.cadence}</Badge>
                  </div>
                </article>
              ))}
            </CardContent>
          </Card>
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Terakhir</CardTitle>
            <CardDescription>
              Orang tua dapat mencari aktivitas, melihat hasil, dan memahami
              dukungan rumah yang disarankan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={rows}
              emptyMessage="Belum ada aktivitas anak."
              filterLabel="Status"
              filters={[
                {
                  label: 'Stabil',
                  value: 'stable',
                  predicate: (row) => row.status === 'Stabil',
                },
                {
                  label: 'Perlu latihan ringan',
                  value: 'practice',
                  predicate: (row) => row.status === 'Perlu latihan ringan',
                },
              ]}
              searchPlaceholder="Cari aktivitas, kekuatan, atau dukungan..."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <ShieldCheck className="size-5 text-success" aria-hidden="true" />
            <CardTitle>Guardrail Privasi Keluarga</CardTitle>
            <CardDescription>
              Ringkasan orang tua menjaga data anak tetap proporsional dan tidak
              mencampur catatan internal guru.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                'Menampilkan progres belajar, bukan label medis.',
                'Catatan internal guru tidak ditampilkan mentah.',
                'Rekomendasi rumah dibuat singkat, praktis, dan dapat ditinjau guru.',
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
