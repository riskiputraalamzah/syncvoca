import { useState } from 'react'
import {
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Save,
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
import { useGameSessions } from '@/hooks/use-game-sessions'
import {
  saveIndustryValidation,
  useIndustryValidations,
} from '@/hooks/use-industry-validations'
import { useStudentPortfolio } from '@/hooks/use-student-portfolio'
import { formatPortfolioDate } from '@/lib/portfolio'
import type { IndustryValidationStatus } from '@/types/industry-validation'

const studentId = 'student-nadia'
const studentName = 'Nadia Putri'

export function IndustryValidationPage() {
  const { sessions } = useGameSessions()
  const { portfolio, source } = useStudentPortfolio(studentId, sessions)
  const { validations, latestValidation } = useIndustryValidations(studentId)
  const [companyName, setCompanyName] = useState('TechCorp Indonesia')
  const [reviewerName, setReviewerName] = useState('Tim Rekrutmen Inklusif')
  const [competencyFocus, setCompetencyFocus] = useState(
    'Ketelitian dan logika administrasi',
  )
  const [status, setStatus] = useState<IndustryValidationStatus>('issued')
  const [notes, setNotes] = useState(
    'Portofolio menunjukkan kesiapan awal untuk tugas administrasi data dengan instruksi bertahap.',
  )
  const [savedMessage, setSavedMessage] = useState('')

  function handleSave() {
    saveIndustryValidation({
      id: `industry-validation-${Date.now()}`,
      studentId,
      studentName,
      companyName,
      reviewerName,
      competencyFocus,
      status,
      notes,
      readinessScore: portfolio.readinessScore,
      issuedAt: new Date().toISOString(),
    })
    setSavedMessage('Industry Validation Seal tersimpan.')
  }

  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link to="/portfolio/student-nadia">
                <ArrowLeft aria-hidden="true" />
                Portofolio
              </Link>
            </Button>
            <Button asChild>
              <Link to="/dashboard/dudi">
                Dashboard DUDI
                <BriefcaseBusiness aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <Card>
          <CardHeader>
            <Badge variant="success" className="w-fit">
              DUDI validation
            </Badge>
            <div className="mt-3">
              <Badge variant={source === 'api' ? 'success' : 'warning'}>
                {source === 'api' ? 'Portfolio API' : 'Fallback lokal'}
              </Badge>
            </div>
            <CardTitle className="text-2xl">
              Industry Validation Seal untuk {studentName}
            </CardTitle>
            <CardDescription>
              Validasi ini berbasis portofolio kompetensi. Detail medis dan
              catatan internal guru tidak dibuka untuk DUDI.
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
                Reviewer *
                <input
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  value={reviewerName}
                  onChange={(event) => setReviewerName(event.target.value)}
                />
              </label>
            </div>

            <label className="space-y-2 text-sm font-medium">
              Fokus kompetensi *
              <input
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                value={competencyFocus}
                onChange={(event) => setCompetencyFocus(event.target.value)}
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              Status validasi *
              <select
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as IndustryValidationStatus)
                }
              >
                <option value="issued">Seal diterbitkan</option>
                <option value="needs-review">Perlu review lanjutan</option>
              </select>
            </label>

            <label className="space-y-2 text-sm font-medium">
              Catatan validasi *
              <textarea
                className="min-h-32 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm leading-6"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </label>

            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 text-success" aria-hidden="true" />
                <p className="text-sm leading-6 text-muted-foreground">
                  Snapshot validasi memakai readiness score {portfolio.readinessScore}
                  . Validasi industri disimpan terpisah dari skor internal
                  sekolah agar audit data tetap jelas.
                </p>
              </div>
            </div>

            <Button
              className="w-full"
              disabled={!companyName || !reviewerName || !competencyFocus || !notes}
              onClick={handleSave}
              type="button"
            >
              <Save aria-hidden="true" />
              Simpan Validasi DUDI
            </Button>
            {savedMessage && (
              <p className="text-sm font-medium text-success">{savedMessage}</p>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <BadgeCheck className="size-5 text-success" aria-hidden="true" />
              <CardTitle>Ringkasan Portofolio</CardTitle>
              <CardDescription>
                Data yang boleh dibaca DUDI sebelum memberi validasi.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-sm text-muted-foreground">Readiness</p>
                  <p className="mt-2 text-3xl font-semibold">
                    {portfolio.readinessScore}
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="mt-2 text-sm font-semibold">
                    {portfolio.readinessLevel}
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-sm text-muted-foreground">Bukti</p>
                  <p className="mt-2 text-3xl font-semibold">
                    {portfolio.evidence.length}
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {portfolio.competencies.map((competency) => (
                  <div
                    key={competency.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-background p-3"
                  >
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
                      {competency.score}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
              <CardTitle>Riwayat Validasi</CardTitle>
              <CardDescription>
                {latestValidation
                  ? `Validasi terakhir oleh ${latestValidation.companyName}.`
                  : 'Belum ada validasi industri.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {validations.map((validation) => (
                <article
                  key={validation.id}
                  className="rounded-lg border border-border bg-background p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold">
                        {validation.companyName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatPortfolioDate(validation.issuedAt)} oleh{' '}
                        {validation.reviewerName}
                      </p>
                    </div>
                    <Badge
                      variant={
                        validation.status === 'issued' ? 'success' : 'warning'
                      }
                    >
                      {validation.status === 'issued'
                        ? 'Seal diterbitkan'
                        : 'Perlu review'}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm font-medium">
                    {validation.competencyFocus}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {validation.notes}
                  </p>
                </article>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
