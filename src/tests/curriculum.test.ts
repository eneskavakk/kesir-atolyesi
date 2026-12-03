import { describe, expect, it } from 'vitest'
import { grade4Comparisons, grade5Comparisons } from '../content/comparisons'
import { grade3Lessons } from '../content/grade3'
import { grade4Lessons } from '../content/grade4'
import { grade5Lessons } from '../content/grade5'
import { createAssessmentQuestions, grade4QuestionBank, grade5QuestionBank, validateGradeQuestionBank } from '../content/questions'
import { formatDecimalTr, formatPercentTr, fractionWords, simplifyFraction, toMixedNumber } from '../features/course/math'
import { compareFractions, isValidGeneralFraction, readFraction } from '../features/fractions/math'

describe('MEB 4. ve 5. sınıf müfredat içeriği', () => {
  it('4. sınıfta 10, 5. sınıfta 10 ders sunar ve tüm ders kimlikleri benzersizdir', () => {
    expect(grade4Lessons).toHaveLength(10)
    expect(grade5Lessons).toHaveLength(10)
    const allIds = [...grade3Lessons, ...grade4Lessons, ...grade5Lessons].map((lesson) => lesson.id)
    expect(new Set(allIds).size).toBe(30)
  })

  it.each([...grade4Lessons, ...grade5Lessons])('$title: modeller, sınırlar ve sorular geçerlidir', (lesson) => {
    for (const model of [...lesson.frames, lesson.example.frame, lesson.activity]) {
      const maxWholes = model.wholes ?? 1
      expect(isValidGeneralFraction(model, maxWholes)).toBe(true)
      if (model.visual === 'groups') expect((model.totalItems ?? 12) % model.denominator).toBe(0)
      if (model.visual === 'grid' || model.visual === 'decimal-percent') expect([10, 100]).toContain(model.denominator)
    }
    expect(lesson.questions).toHaveLength(2)
    for (const question of [lesson.prediction, ...lesson.questions]) {
      expect(question.options.length).toBeGreaterThan(1)
      expect(new Set(question.options).size).toBe(question.options.length)
      expect(question.options[question.answer]).toBeDefined()
      expect(question.hint.length).toBeGreaterThan(15)
      expect(question.explanation.length).toBeGreaterThan(15)
    }
  })

  it('4. ve 5. sınıf soru bankaları ve karşılaştırmaları doğrulanmıştır', () => {
    expect(grade4QuestionBank).toHaveLength(15)
    expect(grade5QuestionBank).toHaveLength(15)
    expect(validateGradeQuestionBank(grade4QuestionBank)).toBe(true)
    expect(validateGradeQuestionBank(grade5QuestionBank)).toBe(true)
    expect(createAssessmentQuestions(4)).toHaveLength(10)
    expect(createAssessmentQuestions(5)).toHaveLength(10)

    expect(grade4Comparisons).toHaveLength(8)
    expect(grade5Comparisons).toHaveLength(8)
    expect(grade4Comparisons.every((c) => c.left.food !== c.right.food)).toBe(true)
    expect(grade5Comparisons.every((c) => c.left.food !== c.right.food)).toBe(true)
  })

  it('bileşik kesir, sadeleştirme, ondalık ve yüzde yardımcılarını doğru hesaplar', () => {
    expect(toMixedNumber(7, 4)).toEqual({ wholes: 1, remainder: 3, denominator: 4 })
    expect(simplifyFraction(6, 8)).toEqual({ numerator: 3, denominator: 4 })
    expect(formatDecimalTr(25, 100)).toBe('0,25')
    expect(formatDecimalTr(4, 10)).toBe('0,4')
    expect(formatPercentTr(25, 100)).toBe('%25')
    expect(readFraction({ numerator: 7, denominator: 4 })).toBe('dörtte yedi, yani 1 tam dörtte üç')
    expect(fractionWords(7, 4)).toBe('dörtte yedi')
    expect(compareFractions({ numerator: 9, denominator: 4 }, { numerator: 2, denominator: 1 })).toBe(1)
  })
})
