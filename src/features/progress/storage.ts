import type { AnswerRecord } from '../fractions/types'

export const STORAGE_KEY = 'kesir-atolyesi:v1'

export type Settings = { speed: 0.5 | 1 | 1.5; reducedMotion: boolean }
export type AssessmentSession = { questionIds: string[]; currentIndex: number; records: AnswerRecord[]; completed: boolean }
export type AppState = {
  version: 1
  completedLessons: string[]
  lessonFirstTry: Record<string, boolean>
  assessment: AssessmentSession | null
  lastResult: AssessmentSession | null
  comparisonBest: number
  settings: Settings
}

export const initialState: AppState = {
  version: 1, completedLessons: [], lessonFirstTry: {}, assessment: null, lastResult: null, comparisonBest: 0,
  settings: { speed: 1, reducedMotion: false },
}

export function parseStoredState(raw: string | null): AppState {
  if (!raw) return initialState
  try {
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object' || (value as { version?: unknown }).version !== 1) return initialState
    const data = value as Partial<AppState>
    return {
      ...initialState,
      completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons.filter((item): item is string => typeof item === 'string') : [],
      lessonFirstTry: data.lessonFirstTry && typeof data.lessonFirstTry === 'object' ? data.lessonFirstTry : {},
      assessment: data.assessment && typeof data.assessment === 'object' ? data.assessment : null,
      lastResult: data.lastResult && typeof data.lastResult === 'object' ? data.lastResult : null,
      comparisonBest: typeof data.comparisonBest === 'number' && data.comparisonBest >= 0 ? Math.min(8, Math.floor(data.comparisonBest)) : 0,
      settings: {
        speed: data.settings?.speed === 0.5 || data.settings?.speed === 1.5 ? data.settings.speed : 1,
        reducedMotion: data.settings?.reducedMotion === true,
      },
    }
  } catch {
    return initialState
  }
}

export function loadState() {
  try { return { state: parseStoredState(localStorage.getItem(STORAGE_KEY)), storageAvailable: true } }
  catch { return { state: initialState, storageAvailable: false } }
}

export function saveState(state: AppState) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true }
  catch { return false }
}

export function clearStoredState() {
  try { localStorage.removeItem(STORAGE_KEY); return true }
  catch { return false }
}
