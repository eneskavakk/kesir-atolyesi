import type { AnswerRecord, QuestionType } from '../fractions/types'

export function scoreRecords(records: AnswerRecord[], total: number) {
  if (total <= 0) return 0
  const firstTryCorrect = records.filter((record) => record.completed && record.firstAttemptCorrect).length
  return Math.round((firstTryCorrect / total) * 100)
}

export function scoreByType(records: AnswerRecord[], type: QuestionType) {
  const typeRecords = records.filter((record) => record.type === type)
  const correct = typeRecords.filter((record) => record.completed && record.firstAttemptCorrect).length
  return { correct, total: typeRecords.length, percent: scoreRecords(typeRecords, typeRecords.length) }
}
