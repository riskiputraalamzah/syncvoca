import {
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
  EyeOff,
  FileCheck2,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { BrandMark } from '@/components/brand-mark'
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
import { useIndustryValidations } from '@/hooks/use-industry-validations'
import { useStudentPortfolio } from '@/hooks/use-student-portfolio'
import { formatPortfolioDate } from '@/lib/portfolio'

function getReadinessBadgeVariant(score: number) {
  if (score >= 80) {
    return 'success'
  }

  if (score >= 65) {
    return 'warning'
  }

  return 'outline'
}

export function StudentPortfolioPage() {
  const { sessions } = useGameSessions()
  const { latestValidation, validations } = useIndustryValidations('student-nadia')
  const { portfolio, source, isLoading, error } = useStudentPortfolio(
    'student-nadia',
    sessions,
  )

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
              <Link to="/validation/student-nadia">
                Validasi DUDI
                <BriefcaseBusiness aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <Badge
                  variant={getReadinessBadgeVariant(portfolio.readinessScore)}
                  className="w-fit"
                >
                  {portfolio.readinessLevel}
                </Badge>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant={source === 'api' ? 'success' : 'warning'}>
                    {source === 'api' ? 'Portfolio API' : 'Fallback lokal'}
                  </Badge>
                  {isLoading && <Badge variant="subtle">Memuat API</Badge>}
                  {error && <Badge variant="outline">API belum tersambung</Badge>}
                </div>
                <CardTitle className="mt-4 text-3xl">
                  Portofolio Digital {portfolio.studentName}
                </CardTitle>
                <CardDescription className="mt-2 text-base">
                  {portfolio.headline}
                </CardDescription>
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <p className="text-sm text-muted-foreground">Readiness score</p>
                <p className="mt-2 text-4xl font-semibold">
                  {portfolio.readinessScore}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Update {formatPortfolioDate(portfolio.lastUpdated)}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border bg-accent p-4 text-accent-foreground">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <p className="text-sm leading-6">{portfolio.publicSummary}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <Card>
            <CardHeader>
              <CardTitle>Kompetensi Utama</CardTitle>
              <CardDescription>
                Diambil dari rata-rata session simulasi yang tersimpan.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {portfolio.competencies.map((competency) => (
                <div key={competency.id}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{competency.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {competency.evidenceCount} bukti simulasi
                      </p>
                    </div>
                    <Badge
                      variant={
                        competency.level === 'Siap kerja' ? 'success' : 'outline'
                      }
                    >
                      {competency.level}
                    </Badge>
                  </div>
                  <Progress value={competency.score} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Bukti Simulasi</CardTitle>
              <CardDescription>
                Bukti ini aman dibagikan karena hanya berisi performa simulasi.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs uppercase text-muted-foreground">
                      <th className="py-3 pr-4 font-medium">Simulasi</th>
                      <th className="py-3 pr-4 font-medium">Waktu</th>
                      <th className="py-3 pr-4 font-medium">Skor</th>
                      <th className="py-3 font-medium">Ringkasan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.evidence.map((item) => (
                      <tr key={item.id} className="border-b border-border/70">
                        <td className="py-3 pr-4 font-medium">{item.title}</td>
                        <td className="py-3 pr-4 text-muted-foreground">
                          {formatPortfolioDate(item.completedAt)}
                        </td>
                        <td className="py-3 pr-4">
                          <Badge
                            variant={item.score >= 80 ? 'success' : 'outline'}
                          >
                            {item.score}
                          </Badge>
                        </td>
                        <td className="py-3 text-muted-foreground">
                          {item.summary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <BadgeCheck className="size-5 text-success" aria-hidden="true" />
              <CardTitle>
                {latestValidation ? 'Industry Validation Seal' : 'DUDI Validation Ready'}
              </CardTitle>
              <CardDescription>
                {latestValidation
                  ? `Validasi terbaru oleh ${latestValidation.companyName}.`
                  : 'Kandidat siap masuk tahap review DUDI jika kebutuhan role sesuai.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {latestValidation && (
                <div className="rounded-lg border border-border bg-background p-4">
                  <Badge
                    variant={
                      latestValidation.status === 'issued'
                        ? 'success'
                        : 'warning'
                    }
                  >
                    {latestValidation.status === 'issued'
                      ? 'Seal diterbitkan'
                      : 'Perlu review'}
                  </Badge>
                  <p className="mt-3 text-sm font-medium">
                    {latestValidation.competencyFocus}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {latestValidation.notes}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Total validasi: {validations.length}
                  </p>
                </div>
              )}
              <Button asChild className="w-full">
                <Link to="/validation/student-nadia">
                  Buka Validasi DUDI
                  <BriefcaseBusiness aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <FileCheck2 className="size-5 text-primary" aria-hidden="true" />
              <CardTitle>Dukungan Kerja</CardTitle>
              <CardDescription>
                Informasi praktis yang relevan untuk lingkungan kerja.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                {portfolio.supportNeeds.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 size-1.5 rounded-full bg-secondary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <EyeOff className="size-5 text-warning" aria-hidden="true" />
              <CardTitle>Data Tidak Dibagikan</CardTitle>
              <CardDescription>
                Guardrail privasi untuk data sensitif siswa.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                {portfolio.privacyNotes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 size-1.5 rounded-full bg-warning" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </section>
    </main>
  )
}
