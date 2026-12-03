import { describe, expect, it } from 'vitest'
import { initialState, parseStoredState } from '../features/progress/storage'

describe('ilerleme kaydı', () => {
  it('bozuk JSON verisinde güvenli başlangıca döner', () => {
    expect(parseStoredState('{bozuk')).toEqual(initialState)
  })

  it('desteklenmeyen sürümü kullanmaz', () => {
    expect(parseStoredState(JSON.stringify({ version: 99, completedLessons: ['x'] }))).toEqual(initialState)
  })

  it('karşılaştırma en iyi skorunu güvenli aralıkta yükler', () => {
    const state = parseStoredState(JSON.stringify({ version: 1, comparisonBest: 99 }))
    expect(state.comparisonBest).toBe(8)
  })
})
