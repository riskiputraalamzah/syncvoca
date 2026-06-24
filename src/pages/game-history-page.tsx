import { Link } from 'react-router-dom'
import type { ColumnDef } from '@tanstack/react-table'
import {
  ArrowLeft,
  ChartNoAxesCombined,
  Clock,
  FileText,
  Gamepad2,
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
import { formatPortfolioDate } from '@/lib/portfolio'
import type { GameSession } from '@/types/game'

type GameHistoryRow = {
  id: string
  gameTitle: string
  studentName: string
  completedAt: string
  score: number
  correctAnswers: string
  topCompetency: string
  status: 'Siap portofolio' | 'Butuh latihan'
}

function getTopCompetency(session: GameSession) {
  const sortedScores = [...session.competencyScores].sort(
    (a, b) => b.value - a.value,
  )

  return sortedScores[0]?.label ?? 'Belum ada indikator'
}

const columns: ColumnDef<GameHistoryRow>[] = [
  {
    accessorKey: 'gameTitle',
    header: 'Simulasi',
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.gameTitle}</p>
        <p className="text-xs text-muted-foreground">{row.original.studentName}</p>
      </div>
    ),
  },
  {
    accessorKey: 'completedAt',
    header: 'Waktu',
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {formatPortfolioDate(row.original.completedAt)}
      </span>
    ),
  },
  {
    accessorKey: 'score',
    header: 'Skor',
    cell: ({ row }) => (
      <Badge variant={row.original.score >= 80 ? 'success' : 'outline'}>
        {row.original.score}
      </Badge>
    ),
  },
  {
    accessorKey: 'topCompetency',
    header: 'Kompetensi kuat',
  },
  {
    accessorKey: 'correctAnswers',
    header: 'Jawaban',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <Badge variant={row.original.status === 'Siap portofolio' ? 'success' : 'warning'}>
        {row.original.status}
      </Badge>
    ),
  },
]

export function GameHistoryPage() {
  const { sessions, summary } = useGameSessions()
  const rows: GameHistoryRow[] = sessions.map((session) => ({
    id: session.id,
    gameTitle: session.gameTitle,
    studentName: session.studentName,
    completedAt: session.completedAt,
    score: session.totalScore,
    correctAnswers: `${session.correctAnswers}/${session.totalQuestions}`,
    topCompetency: getTopCompetency(session),
    status: session.totalScore >= 80 ? 'Siap portofolio' : 'Butuh latihan',
  }))

  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link to="/dashboard/siswa">
                <ArrowLeft aria-hidden="true" />
                Dashboard Siswa
              </Link>
            </Button>
            <Button asChild>
              <Link to="/game/logic-quest">
                Mulai Simulasi
                <Gamepad2 aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <Badge variant="success" className="w-fit">
              Riwayat Simulasi
            </Badge>
            <CardTitle className="text-3xl">
              Data session yang membentuk portofolio.
            </CardTitle>
            <CardDescription>
              Tabel ini memakai TanStack Table untuk search, sorting, filter, dan
              pagination. Data berasal dari API saat backend hidup, dengan fallback
              lokal untuk demo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-border bg-background p-4">
                <ChartNoAxesCombined className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">Rata-rata skor</p>
                <p className="mt-1 text-3xl font-semibold">{summary.averageScore}</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <Clock className="size-5 text-secondary" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">Total session</p>
                <p className="mt-1 text-3xl font-semibold">{summary.totalSessions}</p>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <FileText className="size-5 text-success" aria-hidden="true" />
                <p className="mt-3 text-sm text-muted-foreground">Siap portofolio</p>
                <p className="mt-1 text-3xl font-semibold">
                  {rows.filter((row) => row.status === 'Siap portofolio').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tabel Riwayat</CardTitle>
            <CardDescription>
              Guru dan siswa bisa mencari session, menyortir skor, dan memfilter
              status portofolio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={rows}
              emptyMessage="Belum ada session simulasi."
              filterLabel="Status"
              filters={[
                {
                  label: 'Siap portofolio',
                  value: 'ready',
                  predicate: (row) => row.status === 'Siap portofolio',
                },
                {
                  label: 'Butuh latihan',
                  value: 'practice',
                  predicate: (row) => row.status === 'Butuh latihan',
                },
              ]}
              searchPlaceholder="Cari simulasi, siswa, atau kompetensi..."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Timeline Portofolio</CardTitle>
            <CardDescription>
              Urutan bukti terbaru yang akan menjadi bahan portofolio siswa.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sessions.slice(0, 5).map((session) => (
              <article
                key={session.id}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold">{session.gameTitle}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatPortfolioDate(session.completedAt)}
                    </p>
                  </div>
                  <Badge variant={session.totalScore >= 80 ? 'success' : 'outline'}>
                    Skor {session.totalScore}
                  </Badge>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {session.competencyScores.map((score) => (
                    <div key={score.competencyId}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium">{score.label}</span>
                        <span className="text-muted-foreground">{score.value}%</span>
                      </div>
                      <Progress value={score.value} />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
