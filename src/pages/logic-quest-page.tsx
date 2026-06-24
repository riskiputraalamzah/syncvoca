import { useMemo, useState } from 'react'
import { ArrowLeft, CheckCircle2, RotateCcw, Save, XCircle } from 'lucide-react'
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
import { competencyLabels, logicQuestQuestions } from '@/data/games'
import { cn } from '@/lib/utils'
import { useGameSessions } from '@/hooks/use-game-sessions'
import type { CompetencyId, CompetencyScore, GameAnswer, GameSession } from '@/types/game'

const studentId = 'student-nadia'
const studentName = 'Nadia Putri'

function calculateCompetencyScores(answers: GameAnswer[]): CompetencyScore[] {
  const competencyIds = Object.keys(competencyLabels) as CompetencyId[]

  return competencyIds.map((competencyId) => {
    const scopedAnswers = answers.filter(
      (answer) => answer.competencyId === competencyId,
    )
    const correct = scopedAnswers.filter((answer) => answer.isCorrect).length
    const value =
      scopedAnswers.length === 0
        ? 0
        : Math.round((correct / scopedAnswers.length) * 100)

    return {
      competencyId,
      label: competencyLabels[competencyId],
      value,
    }
  })
}

export function LogicQuestPage() {
  const { saveSession, source, isSaving } = useGameSessions()
  const [startedAt, setStartedAt] = useState(() => new Date().toISOString())
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [answers, setAnswers] = useState<GameAnswer[]>([])
  const [savedSession, setSavedSession] = useState<GameSession | null>(null)
  const [savedSource, setSavedSource] = useState<'api' | 'local' | null>(null)
  const [saveError, setSaveError] = useState('')

  const currentQuestion = logicQuestQuestions[currentIndex]
  const isComplete = savedSession !== null
  const progressValue = isComplete
    ? 100
    : Math.round((currentIndex / logicQuestQuestions.length) * 100)

  const draftResult = useMemo(() => {
    const correctAnswers = answers.filter((answer) => answer.isCorrect).length
    const totalScore =
      answers.length === 0
        ? 0
        : Math.round((correctAnswers / logicQuestQuestions.length) * 100)

    return {
      correctAnswers,
      totalScore,
      competencyScores: calculateCompetencyScores(answers),
    }
  }, [answers])

  async function handleNext() {
    if (!selectedAnswer || !currentQuestion) {
      return
    }

    const answer: GameAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      correctAnswer: currentQuestion.answer,
      isCorrect: selectedAnswer === currentQuestion.answer,
      competencyId: currentQuestion.competencyId,
    }
    const nextAnswers = [...answers, answer]

    if (currentIndex < logicQuestQuestions.length - 1) {
      setAnswers(nextAnswers)
      setCurrentIndex((index) => index + 1)
      setSelectedAnswer('')
      return
    }

    const correctAnswers = nextAnswers.filter((item) => item.isCorrect).length
    const session: GameSession = {
      id: `logic-quest-${Date.now()}`,
      gameId: 'logic-quest',
      gameTitle: 'Logic Quest',
      studentId,
      studentName,
      startedAt,
      completedAt: new Date().toISOString(),
      totalQuestions: logicQuestQuestions.length,
      correctAnswers,
      totalScore: Math.round((correctAnswers / logicQuestQuestions.length) * 100),
      competencyScores: calculateCompetencyScores(nextAnswers),
      answers: nextAnswers,
    }

    setSaveError('')

    try {
      const persistedSession = await saveSession(session)

      setAnswers(nextAnswers)
      setSavedSession({
        ...persistedSession,
        answers: nextAnswers,
      })
      setSavedSource(source)
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Hasil simulasi belum bisa disimpan.',
      )
    }
  }

  function handleRestart() {
    setStartedAt(new Date().toISOString())
    setCurrentIndex(0)
    setSelectedAnswer('')
    setAnswers([])
    setSavedSession(null)
    setSavedSource(null)
    setSaveError('')
  }

  return (
    <main className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <Button asChild variant="outline">
            <Link to="/dashboard/siswa">
              <ArrowLeft aria-hidden="true" />
              Dashboard Siswa
            </Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
        <aside className="space-y-4">
          <Card>
            <CardHeader>
              <Badge variant="success" className="w-fit">
                Sprint 2
              </Badge>
              <CardTitle className="text-2xl">Logic Quest</CardTitle>
              <CardDescription>
                Simulasi sederhana untuk mengukur ketelitian, logika, dan
                konsistensi tanpa tekanan waktu.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">Progress simulasi</span>
                  <span className="text-muted-foreground">{progressValue}%</span>
                </div>
                <Progress value={progressValue} />
              </div>
              <div className="rounded-lg border border-border bg-background p-4">
                <p className="text-sm font-semibold">Mode aksesibilitas MVP</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-muted-foreground">
                  <li>Tidak ada batas waktu.</li>
                  <li>Pilihan bisa diakses keyboard.</li>
                  <li>Instruksi pendek per pertanyaan.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </aside>

        <section>
          {!isComplete && currentQuestion ? (
            <Card>
              <CardHeader>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <Badge variant="outline">
                      Pertanyaan {currentIndex + 1} dari {logicQuestQuestions.length}
                    </Badge>
                    <CardTitle className="mt-3 text-2xl">
                      {currentQuestion.instruction}
                    </CardTitle>
                    <CardDescription>
                      Pilih satu jawaban yang paling tepat. Skor akan masuk ke
                      indikator {competencyLabels[currentQuestion.competencyId]}.
                    </CardDescription>
                  </div>
                  <Badge variant="subtle">
                    {competencyLabels[currentQuestion.competencyId]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-lg border border-border bg-background p-5">
                  <p className="text-sm text-muted-foreground">Instruksi tugas</p>
                  <p className="mt-2 text-xl font-semibold leading-8">
                    {currentQuestion.prompt}
                  </p>
                </div>

                <div className="grid gap-3" role="radiogroup" aria-label="Pilihan jawaban">
                  {currentQuestion.options.map((option) => {
                    const isSelected = selectedAnswer === option

                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={cn(
                          'rounded-lg border border-border bg-card p-4 text-left text-sm font-medium shadow-sm transition-colors hover:bg-muted',
                          isSelected &&
                            'border-primary bg-accent text-accent-foreground',
                        )}
                        onClick={() => setSelectedAnswer(option)}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  <Button type="button" variant="outline" onClick={handleRestart}>
                    <RotateCcw aria-hidden="true" />
                    Mulai Ulang
                  </Button>
                  <Button
                    type="button"
                    disabled={!selectedAnswer || isSaving}
                    onClick={handleNext}
                  >
                    {isSaving
                      ? 'Menyimpan...'
                      : currentIndex === logicQuestQuestions.length - 1
                        ? 'Simpan Hasil'
                        : 'Lanjut'}
                    <Save aria-hidden="true" />
                  </Button>
                </div>
                {saveError && (
                  <p className="text-sm font-medium text-danger">{saveError}</p>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <Badge variant="success" className="w-fit">
                  Hasil tersimpan
                </Badge>
                <CardTitle className="text-2xl">
                  Skor Logic Quest masuk ke dashboard.
                </CardTitle>
                <CardDescription>
                  Session tersimpan ke{' '}
                  {savedSource === 'api' ? 'SyncVoca API' : 'fallback lokal'} dan
                  langsung dipakai dashboard, riwayat, dan portofolio.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-border bg-background p-4">
                    <p className="text-sm text-muted-foreground">Skor akhir</p>
                    <p className="mt-2 text-3xl font-semibold">
                      {savedSession?.totalScore ?? draftResult.totalScore}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-4">
                    <p className="text-sm text-muted-foreground">Jawaban benar</p>
                    <p className="mt-2 text-3xl font-semibold">
                      {savedSession?.correctAnswers ?? draftResult.correctAnswers}/
                      {logicQuestQuestions.length}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-4">
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-success">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Tersimpan
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {(savedSession?.competencyScores ?? draftResult.competencyScores).map(
                    (score) => (
                      <div key={score.competencyId}>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="font-medium">{score.label}</span>
                          <span className="text-muted-foreground">{score.value}%</span>
                        </div>
                        <Progress value={score.value} />
                      </div>
                    ),
                  )}
                </div>

                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-sm font-semibold">Review jawaban</p>
                  <div className="mt-3 space-y-3">
                    {(savedSession?.answers ?? answers).map((answer, index) => (
                      <div
                        key={answer.questionId}
                        className="flex items-start gap-3 text-sm"
                      >
                        {answer.isCorrect ? (
                          <CheckCircle2
                            className="mt-0.5 size-4 text-success"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="mt-0.5 size-4 text-danger"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="font-medium">Pertanyaan {index + 1}</p>
                          <p className="text-muted-foreground">
                            Jawaban: {answer.selectedAnswer}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  <Button type="button" variant="outline" onClick={handleRestart}>
                    <RotateCcw aria-hidden="true" />
                    Main Lagi
                  </Button>
                  <Button asChild>
                    <Link to="/dashboard/siswa">
                      Lihat Dashboard Siswa
                      <ArrowLeft aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </section>
      </section>
    </main>
  )
}
