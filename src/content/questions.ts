import { compareFractions, compareSameDenominator, fractionKey, isValidFraction } from '../features/fractions/math'
import type { BuildQuestion, CompareQuestion, Fraction, IdentifyQuestion, Question } from '../features/fractions/types'

const f = (numerator: number, denominator: number): Fraction => ({ numerator, denominator })
const lessonByDenominator: Record<number, string> = { 2: 'farkli-modeller', 3: 'pay-kac-parca-secildi', 4: 'pay-kac-parca-secildi', 6: 'payda-kac-es-parca', 8: 'payda-kac-es-parca' }

const buildSpecs: Array<[number, number, 'circle' | 'rectangle']> = [
  [1, 2, 'rectangle'], [1, 2, 'circle'], [1, 3, 'circle'], [2, 3, 'rectangle'], [1, 4, 'rectangle'], [2, 4, 'circle'],
  [3, 4, 'rectangle'], [1, 6, 'circle'], [2, 6, 'rectangle'], [5, 6, 'circle'], [3, 8, 'rectangle'], [7, 8, 'circle'],
]

const buildQuestions: BuildQuestion[] = buildSpecs.map(([n, d, model], index) => ({
  id: `build-${index + 1}`, type: 'build', lessonId: lessonByDenominator[d], model, target: f(n, d),
  prompt: `${model === 'circle' ? 'Pizzanın' : 'Çikolatanın'} ${d} eş parçasından ${n} tanesini seç ve ${n}/${d} oluştur.`,
  hint: `Önce toplam ${d} eş parçayı, sonra seçtiklerini say.`,
  explanation: `${d} eş parçanın ${n} tanesi seçildi: ${n}/${d}.`,
}))

const identifySpecs: Array<[number, number, 'circle' | 'rectangle']> = [
  [1, 2, 'circle'], [1, 3, 'rectangle'], [2, 3, 'circle'], [1, 4, 'circle'], [2, 4, 'rectangle'],
  [3, 4, 'circle'], [1, 6, 'rectangle'], [4, 6, 'circle'], [5, 8, 'rectangle'],
]

const identifyQuestions: IdentifyQuestion[] = identifySpecs.map(([n, d, model], index) => {
  const distractorA = d === 2 ? f(1, 3) : f(n === d - 1 ? n - 1 : n + 1, d)
  const distractorB = d === 2 ? f(2, 3) : f(n, d + 1)
  const options = index % 2 === 0 ? [distractorA, f(n, d), distractorB] : [f(n, d), distractorB, distractorA]
  return {
    id: `identify-${index + 1}`, type: 'identify', lessonId: lessonByDenominator[d], model, target: f(n, d), selectedParts: n,
    prompt: `${model === 'circle' ? 'Portakal' : 'Pasta'} modeli hangi kesri gösteriyor?`, options: options as [Fraction, Fraction, Fraction],
    hint: 'Toplam eş parça sayısı paydayı, boyalı parça sayısı payı verir.',
    explanation: `Toplam ${d} eş parçanın ${n} tanesi boyalıdır; model ${n}/${d} gösterir.`,
  }
})

const compareSpecs: Array<[number, number, number, 'circle' | 'rectangle']> = [
  [1, 2, 1, 'rectangle'], [1, 3, 2, 'circle'], [2, 3, 1, 'rectangle'], [1, 4, 3, 'rectangle'], [2, 4, 2, 'circle'],
  [3, 4, 1, 'circle'], [2, 6, 5, 'rectangle'], [4, 6, 3, 'circle'], [3, 8, 6, 'rectangle'],
]

const compareQuestions: CompareQuestion[] = compareSpecs.map(([left, d, right, model], index) => ({
  id: `compare-${index + 1}`, type: 'compare', lessonId: 'es-paydalari-karsilastir', model,
  target: f(left, d), comparison: f(right, d),
  answer: left === right ? 'equal' : left > right ? 'left' : 'right',
  prompt: 'Aynı büyüklükteki iki modelden hangisi daha fazla?',
  hint: 'Paydalar eşit. Boyalı parça sayılarını karşılaştır.',
  explanation: left === right ? `${left}/${d} ile ${right}/${d} eşittir.` : `${Math.max(left, right)}/${d}, daha çok eş parça seçildiği için daha büyüktür.`,
}))

export const questionBank: Question[] = [...buildQuestions, ...identifyQuestions, ...compareQuestions]

export function validateQuestionBank(questions: Question[]) {
  if (questions.length < 30) throw new Error('Soru havuzunda en az 30 soru olmalıdır.')
  const ids = new Set<string>()
  for (const question of questions) {
    if (ids.has(question.id)) throw new Error(`Tekrarlanan soru kimliği: ${question.id}`)
    ids.add(question.id)
    if (!isValidFraction(question.target)) throw new Error(`Geçersiz kesir: ${question.id}`)
    if (question.type === 'identify') {
      const optionKeys = question.options.map(fractionKey)
      if (new Set(optionKeys).size !== optionKeys.length) throw new Error(`Tekrarlanan seçenek: ${question.id}`)
      if (question.options.filter((option) => fractionKey(option) === fractionKey(question.target)).length !== 1) throw new Error(`Tek doğru seçenek yok: ${question.id}`)
    }
    if (question.type === 'compare' && compareSameDenominator(question.target, question.comparison) === 0 !== (question.answer === 'equal')) {
      throw new Error(`Karşılaştırma cevabı hatalı: ${question.id}`)
    }
  }
  return true
}

validateQuestionBank(questionBank)

export function createAssessmentQuestions(grade: 3 | 4 | 5 = 3) {
  const bank = getQuestionBankByGrade(grade)
  const pick = (type: Question['type'], count: number) => {
    const pool = bank.filter((question) => question.type === type)
    if (pool.length < count) throw new Error(`${type} türünde yeterli soru yok.`)
    return [...pool].sort(() => Math.random() - 0.5).slice(0, count)
  }
  return [...pick('build', 4), ...pick('identify', 3), ...pick('compare', 3)].sort(() => Math.random() - 0.5)
}

const g4BuildSpecs: Array<[number, number, 'circle' | 'rectangle']> = [
  [1, 5, 'rectangle'],
  [3, 5, 'circle'],
  [5, 8, 'rectangle'],
  [1, 6, 'circle'],
  [7, 10, 'rectangle'],
]

const g4IdentifySpecs: Array<[number, number, 'circle' | 'rectangle']> = [
  [2, 5, 'circle'],
  [4, 8, 'rectangle'],
  [1, 8, 'circle'],
  [5, 6, 'rectangle'],
  [3, 10, 'circle'],
]

const g4CompareSpecs: Array<[number, number, number, number, 'circle' | 'rectangle']> = [
  [1, 3, 1, 6, 'circle'],
  [1, 8, 1, 4, 'rectangle'],
  [5, 8, 7, 8, 'rectangle'],
  [1, 3, 2, 6, 'circle'],
  [3, 4, 6, 8, 'rectangle'],
]

export const grade4QuestionBank: Question[] = [
  ...g4BuildSpecs.map<BuildQuestion>(([n, d, model], index) => ({
    id: `g4-build-${index + 1}`,
    type: 'build',
    lessonId: '4-basit-kesirler',
    model,
    target: f(n, d),
    prompt: `${model === 'circle' ? 'Pizzanın' : 'Çikolatanın'} ${d} eş parçasından ${n} tanesini seç ve ${n}/${d} oluştur.`,
    hint: `Toplam ${d} eş parçayı say ve ${n} tanesini seç.`,
    explanation: `${d} eş parçanın ${n} tanesi seçildiğinde ${n}/${d} kesri oluşur.`,
  })),
  ...g4IdentifySpecs.map<IdentifyQuestion>(([n, d, model], index) => {
    const d1 = f(n === d - 1 ? n - 1 : n + 1, d)
    const d2 = f(n, d + 1)
    const options = index % 2 === 0 ? [d1, f(n, d), d2] : [f(n, d), d2, d1]
    return {
      id: `g4-identify-${index + 1}`,
      type: 'identify',
      lessonId: '4-birim-kesir',
      model,
      target: f(n, d),
      selectedParts: n,
      prompt: `${model === 'circle' ? 'Portakal' : 'Pasta'} modeli hangi kesri gösteriyor?`,
      options: options as [Fraction, Fraction, Fraction],
      hint: 'Payda bütünün toplam eş parça sayısını, pay seçilen parça sayısını verir.',
      explanation: `Toplam ${d} eş parçanın ${n} tanesi seçili olduğu için kesir ${n}/${d}’dir.`,
    }
  }),
  ...g4CompareSpecs.map<CompareQuestion>(([ln, ld, rn, rd, model], index) => {
    const cmp = compareFractions(f(ln, ld), f(rn, rd))
    return {
      id: `g4-compare-${index + 1}`,
      type: 'compare',
      lessonId: '4-birim-kesir-siralama',
      model,
      target: f(ln, ld),
      comparison: f(rn, rd),
      answer: cmp === 0 ? 'equal' : cmp > 0 ? 'left' : 'right',
      prompt: 'Aynı büyüklükteki iki modelden hangisi daha fazla?',
      hint: 'Birim kesirlerde payda küçüldükçe parça büyür; denk kesirler ise aynı alanı kaplar.',
      explanation: cmp === 0
        ? `${ln}/${ld} ile ${rn}/${rd} aynı miktarı gösteren denk kesirlerdir.`
        : cmp > 0
          ? `${ln}/${ld}, ${rn}/${rd} kesrinden daha büyüktür.`
          : `${rn}/${rd}, ${ln}/${ld} kesrinden daha büyüktür.`,
    }
  }),
]

const g5BuildSpecs: Array<[number, number, 'circle' | 'rectangle']> = [
  [2, 5, 'rectangle'],
  [4, 6, 'circle'],
  [3, 10, 'rectangle'],
  [6, 8, 'circle'],
  [7, 10, 'rectangle'],
]

const g5IdentifySpecs: Array<[number, number, 'circle' | 'rectangle']> = [
  [3, 5, 'rectangle'],
  [6, 10, 'circle'],
  [6, 8, 'rectangle'],
  [4, 10, 'circle'],
  [9, 12, 'rectangle'],
]

const g5CompareSpecs: Array<[number, number, number, number, 'circle' | 'rectangle']> = [
  [2, 3, 4, 6, 'rectangle'],
  [3, 5, 3, 8, 'circle'],
  [3, 8, 3, 5, 'rectangle'],
  [2, 5, 4, 10, 'circle'],
  [4, 5, 7, 10, 'rectangle'],
]

export const grade5QuestionBank: Question[] = [
  ...g5BuildSpecs.map<BuildQuestion>(([n, d, model], index) => ({
    id: `g5-build-${index + 1}`,
    type: 'build',
    lessonId: '5-genisletme',
    model,
    target: f(n, d),
    prompt: `${model === 'circle' ? 'Pizzanın' : 'Çikolatanın'} ${d} eş parçasından ${n} tanesini seçerek ${n}/${d} oluştur.`,
    hint: `Önce toplam ${d} eş parçaya bak, ardından ${n} parça seç.`,
    explanation: `${d} eş parçanın ${n} tanesi seçildi: ${n}/${d}.`,
  })),
  ...g5IdentifySpecs.map<IdentifyQuestion>(([n, d, model], index) => {
    const d1 = f(n === d - 1 ? n - 1 : n + 1, d)
    const d2 = f(n, d - 1)
    const options = index % 2 === 0 ? [d1, f(n, d), d2] : [f(n, d), d2, d1]
    return {
      id: `g5-identify-${index + 1}`,
      type: 'identify',
      lessonId: '5-ondalik-gosterim',
      model,
      target: f(n, d),
      selectedParts: n,
      prompt: `${model === 'circle' ? 'Portakal' : 'Pasta'} modelinin gösterdiği kesri seç.`,
      options: options as [Fraction, Fraction, Fraction],
      hint: 'Seçili parçaları paya, toplam eş parçaları paydaya yaz.',
      explanation: `${d} eş parçadan ${n} tanesi seçili olduğu için kesir ${n}/${d}’dir.`,
    }
  }),
  ...g5CompareSpecs.map<CompareQuestion>(([ln, ld, rn, rd, model], index) => {
    const cmp = compareFractions(f(ln, ld), f(rn, rd))
    return {
      id: `g5-compare-${index + 1}`,
      type: 'compare',
      lessonId: '5-farkli-gosterim-siralama',
      model,
      target: f(ln, ld),
      comparison: f(rn, rd),
      answer: cmp === 0 ? 'equal' : cmp > 0 ? 'left' : 'right',
      prompt: 'Aynı büyüklükteki iki modelin kapladığı miktarları karşılaştır.',
      hint: 'Paydaları genişleterek eşitle ya da payları aynıysa paydalara bak.',
      explanation: cmp === 0
        ? `${ln}/${ld} ile ${rn}/${rd} genişletme/sadeleştirme ile aynı değere sahip denk kesirlerdir.`
        : cmp > 0
          ? `${ln}/${ld}, ${rn}/${rd} kesrinden daha büyüktür.`
          : `${rn}/${rd}, ${ln}/${ld} kesrinden daha büyüktür.`,
    }
  }),
]

export function validateGradeQuestionBank(questions: Question[]) {
  const ids = new Set<string>()
  for (const question of questions) {
    if (ids.has(question.id)) throw new Error(`Tekrarlanan soru kimliği: ${question.id}`)
    ids.add(question.id)
    if (!isValidFraction(question.target)) throw new Error(`Geçersiz kesir: ${question.id}`)
    if (question.type === 'identify') {
      const optionKeys = question.options.map(fractionKey)
      if (new Set(optionKeys).size !== optionKeys.length) throw new Error(`Tekrarlanan seçenek: ${question.id}`)
      if (question.options.filter((option) => fractionKey(option) === fractionKey(question.target)).length !== 1) {
        throw new Error(`Tek doğru seçenek yok: ${question.id}`)
      }
    }
    if (question.type === 'compare') {
      const cmp = compareFractions(question.target, question.comparison)
      const expected = cmp === 0 ? 'equal' : cmp > 0 ? 'left' : 'right'
      if (question.answer !== expected) throw new Error(`Karşılaştırma cevabı hatalı: ${question.id}`)
    }
  }
  return true
}

validateGradeQuestionBank(grade4QuestionBank)
validateGradeQuestionBank(grade5QuestionBank)

export function getQuestionBankByGrade(grade: 3 | 4 | 5 = 3): Question[] {
  if (grade === 4) return grade4QuestionBank
  if (grade === 5) return grade5QuestionBank
  return questionBank
}

export const allQuestionBank: Question[] = [...questionBank, ...grade4QuestionBank, ...grade5QuestionBank]
