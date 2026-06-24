import { useCallback, useEffect, useMemo, useState } from 'react'

import { seedTeacherNotes } from '@/data/teacher-notes'
import type { TeacherNote } from '@/types/teacher-note'

const storageKey = 'syncvoca.teacherNotes'
const storageEventName = 'syncvoca:teacher-notes-updated'

function readStoredNotes(): TeacherNote[] {
  if (typeof window === 'undefined') {
    return seedTeacherNotes
  }

  try {
    const raw = window.localStorage.getItem(storageKey)

    if (!raw) {
      return seedTeacherNotes
    }

    const parsed = JSON.parse(raw) as TeacherNote[]

    if (!Array.isArray(parsed)) {
      return seedTeacherNotes
    }

    return parsed
  } catch {
    return seedTeacherNotes
  }
}

function writeNotes(notes: TeacherNote[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(notes))
  window.dispatchEvent(new CustomEvent(storageEventName))
}

export function saveTeacherNote(note: TeacherNote) {
  const existing = readStoredNotes()
  const withoutDuplicate = existing.filter((item) => item.id !== note.id)

  writeNotes([note, ...withoutDuplicate].slice(0, 20))
}

export function useTeacherNotes(studentId?: string) {
  const [notes, setNotes] = useState<TeacherNote[]>(() => readStoredNotes())

  useEffect(() => {
    const handleChange = () => setNotes(readStoredNotes())

    window.addEventListener('storage', handleChange)
    window.addEventListener(storageEventName, handleChange)

    return () => {
      window.removeEventListener('storage', handleChange)
      window.removeEventListener(storageEventName, handleChange)
    }
  }, [])

  const scopedNotes = useMemo(
    () =>
      studentId ? notes.filter((note) => note.studentId === studentId) : notes,
    [notes, studentId],
  )

  const resetNotes = useCallback(() => {
    writeNotes(seedTeacherNotes)
  }, [])

  return {
    notes: scopedNotes,
    allNotes: notes,
    resetNotes,
  }
}
