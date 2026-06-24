import { ArrowRight, Database, Gauge, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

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
import { roleProfiles } from '@/data/roles'
import type { RoleId } from '@/types/roles'

const storageKey = 'syncvoca.demoRole'

function rememberRole(roleId: RoleId) {
  window.localStorage.setItem(storageKey, roleId)
}

export function PortalPage() {
  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <Button asChild variant="outline">
            <Link to="/">Kembali</Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8 lg:py-10">
        <aside className="space-y-4">
          <Card>
            <CardHeader>
              <Badge variant="success" className="w-fit">
                Sprint 1
              </Badge>
              <CardTitle className="text-2xl">Portal Masuk Demo</CardTitle>
              <CardDescription>
                Pilih role untuk melihat dashboard yang sesuai alur MVP.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-4">
                <Gauge className="mt-0.5 size-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold">Performance-first</p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Dashboard tetap dipisah dari landing agar bundle awal tidak
                    membawa grafik berat.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-4">
                <Database
                  className="mt-0.5 size-5 text-secondary"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold">RDBMS-ready</p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Data role, profil siswa, sesi game, skor, dan validasi
                    disiapkan terpisah untuk normalisasi backend.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-border bg-background p-4">
                <ShieldCheck
                  className="mt-0.5 size-5 text-success"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold">Sensitive data guardrail</p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    DUDI hanya diarahkan ke portofolio dan kompetensi, bukan data
                    medis atau catatan internal guru.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>

        <section className="grid gap-4 md:grid-cols-2">
          {roleProfiles.map((role) => (
            <Card key={role.id} className="shadow-sm">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                    <RoleIcon role={role.id} className="size-5" />
                  </span>
                  <Badge variant="outline">{role.activeModule}</Badge>
                </div>
                <CardTitle>{role.label}</CardTitle>
                <CardDescription>{role.portalDescription}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 rounded-lg bg-muted p-3">
                  <p className="text-sm font-medium">{role.accountName}</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    {role.organization}
                  </p>
                </div>
                <Button asChild className="w-full justify-between">
                  <Link
                    to={`/dashboard/${role.id}`}
                    onClick={() => rememberRole(role.id)}
                  >
                    Masuk sebagai {role.label}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
      </section>
    </main>
  )
}
