import { useCallback, useEffect, useMemo, useState } from 'react'

import { seedJobPostings } from '@/data/job-postings'
import type { JobPosting } from '@/types/job-posting'

const storageKey = 'syncvoca.jobPostings'
const storageEventName = 'syncvoca:job-postings-updated'

function sortJobPostings(postings: JobPosting[]) {
  return [...postings].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

function readStoredPostings(): JobPosting[] {
  if (typeof window === 'undefined') {
    return sortJobPostings(seedJobPostings)
  }

  try {
    const raw = window.localStorage.getItem(storageKey)

    if (!raw) {
      return sortJobPostings(seedJobPostings)
    }

    const parsed = JSON.parse(raw) as JobPosting[]

    if (!Array.isArray(parsed)) {
      return sortJobPostings(seedJobPostings)
    }

    return sortJobPostings(parsed)
  } catch {
    return sortJobPostings(seedJobPostings)
  }
}

function writePostings(postings: JobPosting[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(postings))
  window.dispatchEvent(new CustomEvent(storageEventName))
}

export function saveJobPosting(posting: JobPosting) {
  const existing = readStoredPostings()
  const withoutDuplicate = existing.filter((item) => item.id !== posting.id)

  writePostings([posting, ...withoutDuplicate].slice(0, 30))
}

export function useJobPostings() {
  const [postings, setPostings] = useState<JobPosting[]>(() =>
    readStoredPostings(),
  )

  useEffect(() => {
    const handleChange = () => setPostings(readStoredPostings())

    window.addEventListener('storage', handleChange)
    window.addEventListener(storageEventName, handleChange)

    return () => {
      window.removeEventListener('storage', handleChange)
      window.removeEventListener(storageEventName, handleChange)
    }
  }, [])

  const summary = useMemo(
    () => ({
      total: postings.length,
      active: postings.filter((posting) => posting.status === 'active').length,
      remoteOrHybrid: postings.filter(
        (posting) =>
          posting.workMode === 'Remote' || posting.workMode === 'Hybrid',
      ).length,
      draft: postings.filter((posting) => posting.status === 'draft').length,
    }),
    [postings],
  )

  const resetPostings = useCallback(() => {
    writePostings(seedJobPostings)
  }, [])

  return {
    postings,
    summary,
    resetPostings,
  }
}
