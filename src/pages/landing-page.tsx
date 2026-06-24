import {
  Accessibility,
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Gamepad2,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { BrandMark } from '@/components/brand-mark'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { foundationChecks, roleSummaries, workflowSteps } from '@/data/product-flow'

const valueCards = [
  {
    title: 'Simulasi Karier',
    description:
      'Game web sederhana disiapkan untuk menghasilkan skor kompetensi, bukan hanya aktivitas hiburan.',
    icon: Gamepad2,
  },
  {
    title: 'Monitoring 4 Pilar',
    description:
      'Siswa, guru, orang tua, dan DUDI berada dalam satu ekosistem dashboard.',
    icon: Users,
  },
  {
    title: 'Validasi Industri',
    description:
      'Portofolio siswa dapat ditinjau dan diberi Industry Validation Seal oleh DUDI.',
    icon: BadgeCheck,
  },
] as const

export function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
            <a className="hover:text-foreground" href="#workflow">
              Workflow
            </a>
            <a className="hover:text-foreground" href="#role">
              Role
            </a>
            <a className="hover:text-foreground" href="#sprint">
              Portal
            </a>
          </nav>
          <Button asChild size="sm">
            <Link to="/portal">
              Buka Dashboard
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
        <div className="flex flex-col justify-center">
          <Badge className="w-fit" variant="success">
            PWA-first MVP
          </Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Ekosistem vokasi-inklusi untuk portofolio kerja siswa disabilitas.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            SyncVoca Journey menghubungkan simulasi karier, monitoring guru,
            ringkasan orang tua, talent pool DUDI, dan validasi industri dalam
            satu web app.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/portal">
                Masuk Portal Demo
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#workflow">Lihat Alur Produk</a>
            </Button>
          </div>
        </div>

        <section
          className="rounded-lg border border-border bg-card p-5 shadow-sm"
          aria-label="Ringkasan dashboard SyncVoca"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Kesiapan MVP</p>
              <h2 className="mt-1 text-2xl font-semibold">Sprint 1 Portal Flow</h2>
            </div>
            <ShieldCheck className="size-9 text-success" aria-hidden="true" />
          </div>
          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">Alur role-based</span>
                <span className="text-muted-foreground">78%</span>
              </div>
              <Progress value={78} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {valueCards.map((item) => (
                <Card key={item.title} className="shadow-none">
                  <CardHeader>
                    <item.icon
                      className="mb-2 size-5 text-primary"
                      aria-hidden="true"
                    />
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </section>

      <section
        id="workflow"
        className="border-y border-border bg-muted/50 px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <Badge variant="outline">Workflow Produk</Badge>
            <h2 className="mt-3 text-3xl font-semibold">
              Alur MVP tetap mengikuti proposal.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {workflowSteps.map((step, index) => (
              <Card key={step.title} className="shadow-none">
                <CardHeader>
                  <Badge variant="subtle" className="w-fit">
                    {String(index + 1).padStart(2, '0')}
                  </Badge>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDescription>{step.summary}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="role" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge variant="outline">Role-Based Dashboard</Badge>
            <h2 className="mt-3 text-3xl font-semibold">
              Satu aplikasi, lima portal.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Portal demo sudah mengarahkan pengguna ke dashboard sesuai role.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {roleSummaries.map((item) => (
            <Card key={item.role} className="shadow-none">
              <CardHeader>
                <Badge variant="subtle" className="w-fit">
                  {item.metric}
                </Badge>
                <CardTitle>{item.role}</CardTitle>
                <CardDescription>{item.focus}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="sprint"
        className="border-t border-border bg-card px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Badge variant="secondary">Sprint 1</Badge>
            <h2 className="mt-3 text-3xl font-semibold">
              Portal role-based sudah menjadi jalur utama MVP.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Belum ada backend dan data produksi. Auth masih berupa role demo
              agar alur pengguna bisa diuji tanpa mengunci desain database terlalu
              cepat.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {foundationChecks.map((check) => (
              <div
                key={check}
                className="flex items-center gap-3 rounded-lg border border-border bg-background p-4"
              >
                <Accessibility className="size-5 text-secondary" aria-hidden="true" />
                <span className="text-sm font-medium">{check}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <BrandMark />
          <div className="flex items-center gap-2">
            <ChartNoAxesCombined className="size-4" aria-hidden="true" />
            <span>MVP fokus pada simulasi, data kompetensi, dan portofolio.</span>
          </div>
          <div className="flex items-center gap-2">
            <BriefcaseBusiness className="size-4" aria-hidden="true" />
            <span>DUDI-ready, PWA-first.</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
