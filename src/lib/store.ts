import { useCallback, useEffect, useState } from 'react'
import type { Notes } from './types'

export interface StoredDoc {
  notes: Notes
  fileName: string
  kind: 'pdf' | 'image'
  pages: number
  createdAt: number
  confidence?: number
}

export interface Progress {
  known: number[]
  review: number[]
  quizBest?: number
  quizAttempts?: number
  readPct?: number
}

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false // quota exceeded or storage disabled
  }
}

/** Shared localStorage-backed state; every hook instance with the same key stays in sync. */
export function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  useEffect(() => {
    const on = (e: Event) => (e as CustomEvent).detail === key && setValue(read(key, fallback))
    window.addEventListener('nc-store', on)
    return () => window.removeEventListener('nc-store', on)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === 'function' ? (next as (p: T) => T)(read(key, fallback)) : next
      const ok = write(key, v)
      setValue(v)
      window.dispatchEvent(new CustomEvent('nc-store', { detail: key }))
      return ok
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )
  return [value, set] as const
}

export const useLibrary = () => useStored<StoredDoc[]>('nc-library', [])
export const useProgress = (id: string) => useStored<Progress>(`nc-progress-${id}`, { known: [], review: [] })
