import { describe, expect, it } from 'vitest'
import { scoreByType, scoreRecords } from '../features/assessment/score'
import type { AnswerRecord } from '../features/fractions/types'

const records: AnswerRecord[] = [
  { questionId: 'a', type: 'build', firstAttemptCorrect: true, attemptCount: 1, completed: true, solutionViewed: false },
  { questionId: 'b', type: 'build', firstAttemptCorrect: false, attemptCount: 2, completed: true, solutionViewed: false },
  { questionId: 'c', type: 'identify', firstAttemptCorrect: false, attemptCount: 1, completed: true, solutionViewed: true },
]

describe('ilk deneme puanlama', () => {
  it('yeniden denemeleri puana eklemez', () => {
    expect(scoreRecords(records, 3)).toBe(33)
    expect(scoreByType(records, 'build')).toEqual({ correct: 1, total: 2, percent: 50 })
  })
})
