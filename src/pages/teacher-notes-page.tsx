import { useState } from 'react'
import { ArrowLeft, ClipboardList, EyeOff, Save } from 'lucide-react'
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
import {
  teacherNoteCategoryLabels,
  teacherNotePriorityLabels,
} from '@/data/teacher-notes'
import { saveTeacherNote, useTeacherNotes } from '@/hooks/use-teacher-notes'
import { formatPortfolioDate } from '@/lib/portfolio'
import type {
  TeacherNoteCategory,
  TeacherNotePriority,
} from '@/types/teacher-note'

const studentId = 'student-nadia'
const studentName = 'Nadia Putri'
const authorName = 'Bu Rina Wulandari'

export function TeacherNotesPage() {
  const { notes } = useTeacherNotes(studentId)
  const [category, setCategory] = useState<TeacherNoteCategory>('strength')
  const [priority, setPriority] = useState<TeacherNotePriority>('medium')
  const [observation, setObservation] = useState(
    'Siswa dapat mengikuti instruksi visual bertahap dengan stabil.',
  )
  const [recommendation, setRecommendation] = useState(
    'Pertahankan instruksi singkat dan gunakan contoh sebelum tugas dimulai.',
  )
  const [nextAction, setNextAction] = useState(
    'Jadwalkan ulang Logic Quest setelah latihan data entry singkat.',
  )
  const [savedMessage, setSavedMessage] = useState('')

  function handleSave() {
    saveTeacherNote({
      id: `teacher-note-${Date.now()}`,
      studentId,
      studentName,
      authorName,
      category,
      priority,
      observation,
      recommendation,
      nextAction,
      visibility: 'internal',
      createdAt: new Date().toISOString(),
    })
    setSavedMessage('Catatan internal tersimpan.')
  }

  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <Button asChild variant="outline">
            <Link to="/dashboard/guru">
              <ArrowLeft aria-hidden="true" />
              Dashboard Guru
            </Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <Card>
          <CardHeader>
            <Badge variant="warning" className="w-fit">
              Internal guru
            </Badge>
            <CardTitle className="text-2xl">
              Catatan Pendampingan {studentName}
            </CardTitle>
            <CardDescription>
              Catatan ini membantu guru menyusun pendampingan. Data ini tidak
              otomatis masuk ke portofolio DUDI.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium">
                Kategori *
                <select
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as TeacherNoteCategory)
                  }
                >
                  {Object.entries(teacherNoteCategoryLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm font-medium">
                Prioritas *
                <select
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  value={priority}
                  onChange={(event) =>
                    setPriority(event.target.value as TeacherNotePriority)
                  }
                >
                  {Object.entries(teacherNotePriorityLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="space-y-2 text-sm font-medium">
              Observasi *
              <textarea
                className="min-h-28 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm leading-6"
                value={observation}
                onChange={(event) => setObservation(event.target.value)}
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              Rekomendasi *
              <textarea
                className="min-h-28 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm leading-6"
                value={recommendation}
                onChange={(event) => setRecommendation(event.target.value)}
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              Tindak lanjut *
              <textarea
                className="min-h-24 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm leading-6"
                value={nextAction}
                onChange={(event) => setNextAction(event.target.value)}
              />
            </label>

            <div className="rounded-lg border border-border bg-background p-4">
              <div className="flex items-start gap-3">
                <EyeOff className="mt-0.5 size-5 text-warning" aria-hidden="true" />
                <p className="text-sm leading-6 text-muted-foreground">
                  Catatan ini disimpan dengan visibility internal. DUDI hanya
                  melihat ringkasan portofolio dan kompetensi, bukan observasi
                  pendampingan guru.
                </p>
              </div>
            </div>

            <Button
              className="w-full"
              disabled={!observation || !recommendation || !nextAction}
              onClick={handleSave}
              type="button"
            >
              <Save aria-hidden="true" />
              Simpan Catatan Internal
            </Button>
            {savedMessage && (
              <p className="text-sm font-medium text-success">{savedMessage}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <ClipboardList className="size-5 text-primary" aria-hidden="true" />
            <CardTitle>Riwayat Catatan</CardTitle>
            <CardDescription>
              Riwayat ini menjadi bahan pendampingan guru, bukan bahan langsung
              untuk DUDI.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {notes.map((note) => (
              <article
                key={note.id}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold">
                      {teacherNoteCategoryLabels[note.category]}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatPortfolioDate(note.createdAt)} oleh {note.authorName}
                    </p>
                  </div>
                  <Badge
                    variant={note.priority === 'high' ? 'warning' : 'outline'}
                  >
                    {teacherNotePriorityLabels[note.priority]}
                  </Badge>
                </div>
                <div className="mt-4 space-y-3 text-sm leading-6">
                  <p>
                    <span className="font-medium">Observasi: </span>
                    <span className="text-muted-foreground">
                      {note.observation}
                    </span>
                  </p>
                  <p>
                    <span className="font-medium">Rekomendasi: </span>
                    <span className="text-muted-foreground">
                      {note.recommendation}
                    </span>
                  </p>
                  <p>
                    <span className="font-medium">Tindak lanjut: </span>
                    <span className="text-muted-foreground">{note.nextAction}</span>
                  </p>
                </div>
              </article>
            ))}
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
