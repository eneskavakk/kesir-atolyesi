import { describe, expect, it } from 'vitest'
import { coreGrade3Lessons, grade3Lessons } from '../content/grade3'
import { isValidFraction, readFraction } from '../features/fractions/math'
import { fractionWords } from '../features/course/math'

describe('MEB 3. sınıf ders içeriği', () => {
  it('ana kitabın üç başlığını ve bağımsız ek keşfi ayırır', () => {
    expect(coreGrade3Lessons).toHaveLength(9)
    expect(new Set(coreGrade3Lessons.map((lesson) => lesson.section))).toEqual(new Set([0, 1, 2]))
    expect(new Set(grade3Lessons.map((lesson) => lesson.id)).size).toBe(grade3Lessons.length)
    expect(grade3Lessons.filter((lesson) => lesson.section === 3)).toHaveLength(1)
  })
  it.each(grade3Lessons)('$title: modeller, hedef ve kontrol soruları geçerlidir', (lesson) => {
    for (const model of [...lesson.frames, lesson.example.frame, lesson.activity]) {
      expect(isValidFraction(model, true)).toBe(true)
      if (model.visual === 'groups') expect(12 % model.denominator).toBe(0)
      if (model.visual === 'grid') expect([10, 100]).toContain(model.denominator)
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
  it('onda ve yüzde birlik modellerin okunuşunu verir', () => {
    expect(readFraction({ numerator: 1, denominator: 100 })).toBe('yüzde bir')
    expect(readFraction({ numerator: 3, denominator: 10 })).toBe('onda üç')
    expect(fractionWords(3, 7)).toBe('yedide üç')
    expect(fractionWords(1, 2)).toBe('ikide bir')
  })
})
