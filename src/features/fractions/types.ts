export type Fraction = { numerator: number; denominator: number }
export type ModelKind = 'circle' | 'rectangle'
export type QuestionType = 'build' | 'identify' | 'compare'

type QuestionBase = {
  id: string
  lessonId: string
  prompt: string
  model: ModelKind
  target: Fraction
  hint: string
  explanation: string
}

export type BuildQuestion = QuestionBase & { type: 'build' }
export type IdentifyQuestion = QuestionBase & {
  type: 'identify'
  options: [Fraction, Fraction, Fraction]
  selectedParts: number
}
export type CompareQuestion = QuestionBase & {
  type: 'compare'
  comparison: Fraction
  answer: 'left' | 'right' | 'equal'
}
export type Question = BuildQuestion | IdentifyQuestion | CompareQuestion

export type AnswerRecord = {
  questionId: string
  type: QuestionType
  firstAttemptCorrect: boolean
  attemptCount: number
  completed: boolean
  solutionViewed: boolean
}
