import { describe, expect, it } from 'vitest'
import { compareFractions, compareSameDenominator, isValidFraction } from '../features/fractions/math'
import { questionBank, validateQuestionBank } from '../content/questions'
import { comparisonChallenges } from '../content/comparisons'

describe('kesir matematiği', () => {
  it('geçerli basit kesirleri doğrular', () => {
    expect(isValidFraction({ numerator: 3, denominator: 4 })).toBe(true)
    expect(isValidFraction({ numerator: 4, denominator: 4 })).toBe(false)
    expect(isValidFraction({ numerator: 0, denominator: 4 }, true)).toBe(true)
  })

  it('eş paydalı kesirleri paylarına göre karşılaştırır', () => {
    expect(compareSameDenominator({ numerator: 3, denominator: 4 }, { numerator: 1, denominator: 4 })).toBe(1)
    expect(() => compareSameDenominator({ numerator: 1, denominator: 3 }, { numerator: 1, denominator: 4 })).toThrow()
  })

  it('farklı paydalı ve denk kesirleri karşılaştırır', () => {
    expect(compareFractions({ numerator: 3, denominator: 4 }, { numerator: 2, denominator: 3 })).toBe(1)
    expect(compareFractions({ numerator: 1, denominator: 2 }, { numerator: 2, denominator: 4 })).toBe(0)
    expect(compareFractions({ numerator: 1, denominator: 3 }, { numerator: 1, denominator: 2 })).toBe(-1)
  })

  it('karşılaştırma modülü sekiz farklı nesne eşleşmesi sunar', () => {
    expect(comparisonChallenges).toHaveLength(8)
    expect(comparisonChallenges.every((challenge) => challenge.left.food !== challenge.right.food)).toBe(true)
    expect(comparisonChallenges.filter((challenge) => challenge.level === 'different-denominator')).toHaveLength(4)
  })

  it('en az 30 benzersiz ve doğrulanmış soru sağlar', () => {
    expect(questionBank).toHaveLength(30)
    expect(validateQuestionBank(questionBank)).toBe(true)
    expect(new Set(questionBank.map((question) => question.id)).size).toBe(30)
  })
})
