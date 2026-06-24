import { useCallback, useEffect, useMemo, useState } from 'react'

import { seedIndustryValidations } from '@/data/industry-validations'
import type { IndustryValidation } from '@/types/industry-validation'

const storageKey = 'syncvoca.industryValidations'
const storageEventName = 'syncvoca:industry-validations-updated'

function readStoredValidations(): IndustryValidation[] {
  if (typeof window === 'undefined') {
    return seedIndustryValidations
  }

  try {
    const raw = window.localStorage.getItem(storageKey)

    if (!raw) {
      return seedIndustryValidations
    }

    const parsed = JSON.parse(raw) as IndustryValidation[]

    if (!Array.isArray(parsed)) {
      return seedIndustryValidations
    }

    return parsed
  } catch {
    return seedIndustryValidations
  }
}

function writeValidations(validations: IndustryValidation[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(validations))
  window.dispatchEvent(new CustomEvent(storageEventName))
}

export function saveIndustryValidation(validation: IndustryValidation) {
  const existing = readStoredValidations()
  const withoutDuplicate = existing.filter((item) => item.id !== validation.id)

  writeValidations([validation, ...withoutDuplicate].slice(0, 20))
}

export function useIndustryValidations(studentId?: string) {
  const [validations, setValidations] = useState<IndustryValidation[]>(() =>
    readStoredValidations(),
  )

  useEffect(() => {
    const handleChange = () => setValidations(readStoredValidations())

    window.addEventListener('storage', handleChange)
    window.addEventListener(storageEventName, handleChange)

    return () => {
      window.removeEventListener('storage', handleChange)
      window.removeEventListener(storageEventName, handleChange)
    }
  }, [])

  const scopedValidations = useMemo(
    () =>
      studentId
        ? validations.filter((validation) => validation.studentId === studentId)
        : validations,
    [validations, studentId],
  )

  const resetValidations = useCallback(() => {
    writeValidations(seedIndustryValidations)
  }, [])

  return {
    validations: scopedValidations,
    allValidations: validations,
    latestValidation: scopedValidations[0],
    resetValidations,
  }
}
