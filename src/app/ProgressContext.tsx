import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { clearStoredState, loadState, saveState, initialState, type AppState, type AssessmentSession, type Settings } from '../features/progress/storage'

type Action =
  | { type: 'completeLesson'; lessonId: string; firstTry: boolean }
  | { type: 'setAssessment'; session: AssessmentSession | null }
  | { type: 'finishAssessment'; session: AssessmentSession }
  | { type: 'comparisonBest'; score: number }
  | { type: 'settings'; settings: Settings }
  | { type: 'reset' }

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'completeLesson': return {
      ...state,
      completedLessons: state.completedLessons.includes(action.lessonId) ? state.completedLessons : [...state.completedLessons, action.lessonId],
      lessonFirstTry: { ...state.lessonFirstTry, [action.lessonId]: state.lessonFirstTry[action.lessonId] ?? action.firstTry },
    }
    case 'setAssessment': return { ...state, assessment: action.session }
    case 'finishAssessment': return { ...state, assessment: null, lastResult: action.session }
    case 'comparisonBest': return { ...state, comparisonBest: Math.max(state.comparisonBest, action.score) }
    case 'settings': return { ...state, settings: action.settings }
    case 'reset': return initialState
  }
}

type ProgressValue = {
  state: AppState
  storageAvailable: boolean
  completeLesson: (lessonId: string, firstTry: boolean) => void
  setAssessment: (session: AssessmentSession | null) => void
  finishAssessment: (session: AssessmentSession) => void
  saveComparisonBest: (score: number) => void
  updateSettings: (settings: Settings) => void
  resetProgress: () => void
}

const ProgressContext = createContext<ProgressValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const loaded = useMemo(() => loadState(), [])
  const [state, dispatch] = useReducer(reducer, loaded.state)
  const [storageAvailable, setStorageAvailable] = useState(loaded.storageAvailable)

  useEffect(() => {
    if (!saveState(state)) queueMicrotask(() => setStorageAvailable(false))
  }, [state])

  const value = useMemo<ProgressValue>(() => ({
    state, storageAvailable,
    completeLesson: (lessonId, firstTry) => dispatch({ type: 'completeLesson', lessonId, firstTry }),
    setAssessment: (session) => dispatch({ type: 'setAssessment', session }),
    finishAssessment: (session) => dispatch({ type: 'finishAssessment', session }),
    saveComparisonBest: (score) => dispatch({ type: 'comparisonBest', score }),
    updateSettings: (settings) => dispatch({ type: 'settings', settings }),
    resetProgress: () => { clearStoredState(); dispatch({ type: 'reset' }) },
  }), [state, storageAvailable])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const value = useContext(ProgressContext)
  if (!value) throw new Error('useProgress, ProgressProvider içinde kullanılmalıdır.')
  return value
}
