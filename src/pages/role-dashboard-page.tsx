import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  Bell,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Database as DatabaseIcon,
  Gamepad2,
  Home,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { BrandMark } from '@/components/brand-mark'
import { RoleIcon } from '@/components/role-icon'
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
import { Separator } from '@/components/ui/separator'
import { getRoleProfile } from '@/data/roles'
import { useAdminDataMaster } from '@/hooks/use-admin-data-master'
import { useGameSessions } from '@/hooks/use-game-sessions'
import { useIndustryValidations } from '@/hooks/use-industry-validations'
import { useJobPostings } from '@/hooks/use-job-postings'
import { useTeacherNotes } from '@/hooks/use-teacher-notes'
import { formatPortfolioDate } from '@/lib/portfolio'
import type { RoleProfile } from '@/types/roles'

const storageKey = 'syncvoca.demoRole'

const navItems = [
  { label: 'Ringkasan', icon: Home },
  { label: 'Simulasi', icon: Gamepad2 },
  { label: 'Monitoring', icon: ChartNoAxesCombined },
  { label: 'Talent Pool', icon: Users },
  { label: 'Lowongan', icon: BriefcaseBusiness },
  { label: 'Akses Data', icon: ShieldCheck },
  { label: 'Pengaturan', icon: Settings },
] as const

function RoleAction({ profile }: { profile: RoleProfile }) {
  if (profile.id === 'siswa') {
    return (
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button asChild>
          <Link to="/game/logic-quest">
            {profile.primaryAction}
            <RoleIcon role={profile.id} className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/history/student-nadia">Riwayat Simulasi</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/portfolio/student-nadia">Lihat Portofolio</Link>
        </Button>
      </div>
    )
  }

  if (profile.id === 'guru') {
    return (
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button asChild>
          <Link to="/teacher-notes/student-nadia">
            {profile.primaryAction}
            <RoleIcon role={profile.id} className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/history/student-nadia">Riwayat Siswa</Link>
        </Button>
      </div>
    )
  }

  if (profile.id === 'orang-tua') {
    return (
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button asChild>
          <Link to="/parent/student-nadia">
            {profile.primaryAction}
            <RoleIcon role={profile.id} className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/portfolio/student-nadia">Lihat Portofolio</Link>
        </Button>
      </div>
    )
  }

  if (profile.id === 'dudi') {
    return (
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button asChild>
          <Link to="/jobs">
            Kelola Lowongan
            <BriefcaseBusiness className="size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/talent-pool">
            Talent Pool
            <RoleIcon role={profile.id} className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/validation/student-nadia">Validasi Kandidat</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/portfolio/student-nadia">Review Portofolio</Link>
        </Button>
      </div>
    )
  }

  if (profile.id === 'admin') {
    return (
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button asChild>
          <Link to="/admin/data-master">
            {profile.primaryAction}
            <DatabaseIcon className="size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/jobs">Audit Lowongan</Link>
        </Button>
      </div>
    )
  }

  return (
    <Button>
      {profile.primaryAction}
      <RoleIcon role={profile.id} className="size-4" />
    </Button>
  )
}

function RoleDashboardContent({ profile }: { profile: RoleProfile }) {
  const { sessions, summary } = useGameSessions()
  const { notes } = useTeacherNotes('student-nadia')
  const { validations } = useIndustryValidations('student-nadia')
  const { summary: jobSummary } = useJobPostings()
  const { summary: adminSummary } = useAdminDataMaster()
  const sessionBackedRole =
    profile.id === 'siswa' ||
    profile.id === 'guru' ||
    profile.id === 'orang-tua'
  const sortedCompetencies = [...summary.competencyAverages].sort(
    (a, b) => b.value - a.value,
  )
  const topCompetency = sortedCompetencies[0]
  const practiceCompetency = [...summary.competencyAverages].sort(
    (a, b) => a.value - b.value,
  )[0]
  const displayedProgress =
    sessionBackedRole && summary.competencyAverages.length > 0
      ? summary.competencyAverages.map((item) => ({
          label: item.label,
          value: item.value,
        }))
      : profile.progress
  const displayedStats =
    profile.id === 'siswa'
      ? [
          {
            label: 'Simulasi selesai',
            value: String(summary.totalSessions),
            helper: 'Termasuk hasil Logic Quest',
          },
          {
            label: 'Skor rata-rata',
            value: String(summary.averageScore),
            helper: summary.latest
              ? `Terakhir ${summary.latest.totalScore}`
              : 'Belum ada sesi',
          },
          {
            label: 'Jawaban benar terbaru',
            value: summary.latest
              ? `${summary.latest.correctAnswers}/${summary.latest.totalQuestions}`
              : '0/0',
            helper: 'Dari sesi terakhir',
          },
          {
            label: 'Portofolio',
            value: `${Math.min(90, 55 + summary.totalSessions * 8)}%`,
            helper: 'Terisi dari session game',
          },
        ]
      : profile.id === 'guru'
        ? [
            {
              label: 'Sesi siswa',
              value: String(summary.totalSessions),
              helper: 'Logic Quest tersimpan',
            },
            {
              label: 'Rata-rata skor',
              value: String(summary.averageScore),
              helper: 'Dari semua session mock',
            },
            {
              label: 'Perlu perhatian',
              value: String(
                sessions.filter((session) => session.totalScore < 75).length,
              ),
              helper: 'Skor di bawah target',
            },
            {
              label: 'Catatan siap',
              value: String(notes.length),
              helper: 'Internal guru',
            },
          ]
        : profile.id === 'orang-tua'
          ? [
              {
                label: 'Aktivitas anak',
                value: String(summary.totalSessions),
                helper: 'Session simulasi tersimpan',
              },
              {
                label: 'Rata-rata hasil',
                value: String(summary.averageScore),
                helper: summary.latest
                  ? `Terakhir ${summary.latest.totalScore}`
                  : 'Belum ada sesi',
              },
              {
                label: 'Kekuatan utama',
                value: topCompetency?.label ?? 'Ketelitian',
                helper: topCompetency
                  ? `${topCompetency.value}% rata-rata`
                  : 'Menunggu data',
              },
              {
                label: 'Area latihan',
                value: practiceCompetency?.label ?? 'Adaptasi',
                helper: 'Pendampingan rumah singkat',
              },
            ]
        : profile.id === 'dudi'
          ? [
              {
                label: 'Kandidat cocok',
                value: '1',
                helper: 'Nadia Putri siap review',
              },
              {
                label: 'Lowongan aktif',
                value: String(jobSummary.active),
                helper: `${jobSummary.remoteOrHybrid} remote/hybrid dari ${jobSummary.total}`,
              },
              {
                label: 'Validasi tersimpan',
                value: String(validations.length),
                helper: 'Industry Validation Seal',
              },
              {
                label: 'Seal terbit',
                value: String(
                  validations.filter(
                    (validation) => validation.status === 'issued',
                  ).length,
                ),
                helper: 'Kompetensi tervalidasi',
              },
            ]
          : profile.id === 'admin'
            ? [
                {
                  label: 'User demo',
                  value: String(adminSummary.users),
                  helper: `${adminSummary.active} record aktif`,
                },
                {
                  label: 'Sekolah',
                  value: String(adminSummary.schools),
                  helper: 'Institusi pendidikan',
                },
                {
                  label: 'DUDI',
                  value: String(adminSummary.companies),
                  helper: 'Mitra industri',
                },
                {
                  label: 'Indikator',
                  value: String(adminSummary.indicators),
                  helper: `${adminSummary.draft} draft master`,
                },
              ]
          : profile.stats
  const displayedTable =
    profile.id === 'orang-tua' && sessions.length > 0
      ? {
          ...profile.table,
          rows: sessions.slice(0, 5).map((session) => [
            formatPortfolioDate(session.completedAt),
            session.gameTitle,
            String(session.totalScore),
            session.totalScore >= 80 ? 'Stabil' : 'Latihan ringan',
          ]),
        }
      : sessionBackedRole && sessions.length > 0
      ? {
          ...profile.table,
          rows: sessions.slice(0, 5).map((session) => [
            session.studentName,
            session.gameTitle,
            String(session.totalScore),
            session.totalScore >= 80 ? 'Siap portofolio' : 'Butuh latihan',
          ]),
        }
      : profile.id === 'admin'
        ? {
            ...profile.table,
            rows: [
              ['users', 'Akun login dan role', `${adminSummary.users} record`, 'Prioritas'],
              [
                'schools',
                'Institusi pendidikan',
                `${adminSummary.schools} record`,
                'Prioritas',
              ],
              [
                'companies',
                'Mitra DUDI',
                `${adminSummary.companies} record`,
                'Prioritas',
              ],
              [
                'indicators',
                'Kompetensi vokasi',
                `${adminSummary.indicators} record`,
                'Prioritas',
              ],
            ],
          }
      : profile.table
  const chartData = displayedProgress.map((item) => ({
    name: item.label,
    value: item.value,
  }))

  useEffect(() => {
    window.localStorage.setItem(storageKey, profile.id)
  }, [profile.id])

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r border-border bg-card lg:block">
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center border-b border-border px-5">
              <BrandMark />
            </div>
            <div className="border-b border-border p-4">
              <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <RoleIcon role={profile.id} className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {profile.accountName}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {profile.label}
                  </p>
                </div>
              </div>
            </div>
            <nav className="flex-1 space-y-1 p-4" aria-label="Navigasi dashboard">
              {navItems.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    index === 0
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <item.icon className="size-4" aria-hidden="true" />
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="border-t border-border p-4">
              <Button asChild className="w-full justify-start" variant="ghost">
                <Link to="/portal">
                  <LogOut aria-hidden="true" />
                  Ganti Role
                </Link>
              </Button>
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6">
            <Button
              aria-label="Buka menu"
              className="lg:hidden"
              size="icon"
              variant="outline"
            >
              <Menu aria-hidden="true" />
            </Button>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase text-muted-foreground">
                {profile.organization}
              </p>
              <h1 className="truncate text-lg font-semibold">
                {profile.dashboardTitle}
              </h1>
            </div>
            <Button aria-label="Cari data" size="icon" variant="ghost">
              <Search aria-hidden="true" />
            </Button>
            <Button aria-label="Notifikasi" size="icon" variant="ghost">
              <Bell aria-hidden="true" />
            </Button>
          </header>

          <div className="space-y-6 p-4 sm:p-6">
            <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
              <Card>
                <CardHeader>
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <Badge variant="success" className="w-fit">
                        Mock role aktif
                      </Badge>
                      <CardTitle className="mt-3 text-2xl">
                        {profile.dashboardSubtitle}
                      </CardTitle>
                      <CardDescription>
                        Role ini memakai data demo agar alur portal bisa diuji
                        sambil sebagian modul mulai tersambung ke backend.
                      </CardDescription>
                    </div>
                    <RoleAction profile={profile} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {displayedStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg border border-border bg-background p-4"
                      >
                        <p className="text-sm text-muted-foreground">
                          {stat.label}
                        </p>
                        <p className="mt-2 text-2xl font-semibold">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {stat.helper}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{profile.activeModule}</CardTitle>
                  <CardDescription>
                    Fokus modul untuk role {profile.label}.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {profile.focusItems.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-border bg-background p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold">{item.title}</p>
                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {item.summary}
                          </p>
                        </div>
                        <Badge variant="outline">{item.status}</Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </section>

            <section className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
              <Card>
                <CardHeader>
                  <CardTitle>Indikator Utama</CardTitle>
                  <CardDescription>
                    Disiapkan sebagai pola tampilan skor kompetensi.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {displayedProgress.map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium">{item.label}</span>
                        <span className="text-muted-foreground">{item.value}%</span>
                      </div>
                      <Progress value={item.value} />
                    </div>
                  ))}
                  <Separator />
                  <div className="space-y-3">
                    {profile.nextSteps.map((step) => (
                      <div key={step} className="flex gap-3 text-sm">
                        <span className="mt-1 size-2 rounded-full bg-secondary" />
                        <span className="leading-6 text-muted-foreground">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Grafik Role</CardTitle>
                  <CardDescription>
                    Recharts hanya dimuat pada route dashboard.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </section>

            <Card>
              <CardHeader>
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle>{profile.table.title}</CardTitle>
                    <CardDescription>{profile.table.description}</CardDescription>
                  </div>
                  <Badge variant="subtle">TanStack Table-ready</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase text-muted-foreground">
                        {displayedTable.columns.map((column) => (
                          <th key={column} className="py-3 pr-4 font-medium">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {displayedTable.rows.map((row, rowIndex) => (
                        <tr
                          key={`${rowIndex}-${row.join('-')}`}
                          className="border-b border-border/70 last:border-b-0"
                        >
                          {row.map((cell, index) => (
                            <td
                              key={`${cell}-${index}`}
                              className={`py-3 pr-4 ${
                                index === 0 ? 'font-medium' : 'text-muted-foreground'
                              }`}
                            >
                              {index === row.length - 1 ? (
                                <Badge
                                  variant={
                                    cell.includes('Naik') ||
                                    cell.includes('Siap') ||
                                    cell.includes('Tersimpan') ||
                                    cell.includes('Prioritas') ||
                                    cell.includes('Stabil')
                                      ? 'success'
                                      : 'outline'
                                  }
                                >
                                  {cell}
                                </Badge>
                              ) : (
                                cell
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}

export function RoleDashboardPage() {
  const { roleId } = useParams()
  const profile = getRoleProfile(roleId)

  if (!profile) {
    return <Navigate to="/portal" replace />
  }

  return <RoleDashboardContent profile={profile} />
}
