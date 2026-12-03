import type { Fraction } from './types'

export function isValidFraction(value: Fraction, allowEdges = false) {
  if (!Number.isInteger(value.numerator) || !Number.isInteger(value.denominator) || value.denominator <= 0) return false
  return allowEdges
    ? value.numerator >= 0 && value.numerator <= value.denominator
    : value.numerator > 0 && value.numerator < value.denominator
}

export function isValidGeneralFraction(value: Fraction, maxWholes = 4) {
  if (!Number.isInteger(value.numerator) || !Number.isInteger(value.denominator) || value.denominator <= 0) return false
  return value.numerator >= 0 && value.numerator <= value.denominator * maxWholes
}

export function compareSameDenominator(left: Fraction, right: Fraction) {
  if (left.denominator !== right.denominator) throw new Error('Karşılaştırma için paydalar eşit olmalıdır.')
  return Math.sign(left.numerator - right.numerator)
}

export function compareFractions(left: Fraction, right: Fraction) {
  if (!isValidGeneralFraction(left, 10) || !isValidGeneralFraction(right, 10)) throw new Error('Karşılaştırılacak kesirler geçerli olmalıdır.')
  return Math.sign(left.numerator * right.denominator - right.numerator * left.denominator)
}

export function fractionEquals(left: Fraction, right: Fraction) {
  return left.numerator === right.numerator && left.denominator === right.denominator
}

const denominatorNames: Record<number, string> = {
  1: 'birde', 2: 'ikide', 3: 'üçte', 4: 'dörtte', 5: 'beşte', 6: 'altıda', 7: 'yedide', 8: 'sekizde', 9: 'dokuzda', 10: 'onda',
  11: 'on birde', 12: 'on ikide', 13: 'on üçte', 14: 'on dörtte', 15: 'on beşte', 16: 'on altıda', 17: 'on yedide', 18: 'on sekizde', 19: 'on dokuzda', 20: 'yirmide',
  25: 'yirmi beşte', 50: 'ellide', 100: 'yüzde',
}

const ones = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz']
const tens = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan']

export function numberToTurkish(value: number): string {
  if (!Number.isInteger(value) || value < 0 || value > 999) return String(value)
  if (value === 0) return 'sıfır'
  const hundred = Math.floor(value / 100)
  const rest = value % 100
  const ten = Math.floor(rest / 10)
  const one = rest % 10
  const parts: string[] = []
  if (hundred > 0) parts.push(hundred === 1 ? 'yüz' : `${ones[hundred]} yüz`)
  if (ten > 0) parts.push(tens[ten])
  if (one > 0) parts.push(ones[one])
  return parts.join(' ')
}

export function readFraction({ numerator, denominator }: Fraction) {
  if (numerator === 0) return 'hiç parça seçilmedi'
  if (numerator === denominator) return 'bir bütün'
  if (denominator === 2 && numerator === 1) return 'bir bölü iki, yani yarım'
  const denText = denominatorNames[denominator] ?? `${denominator} parçada`
  const base = `${denText} ${numberToTurkish(numerator)}`
  if (numerator > denominator) {
    const wholes = Math.floor(numerator / denominator)
    const remainder = numerator % denominator
    if (remainder === 0) return `${base}, yani ${wholes} tam`
    return `${base}, yani ${wholes} tam ${denText} ${numberToTurkish(remainder)}`
  }
  return base
}

export function fractionKey(value: Fraction) {
  return `${value.numerator}/${value.denominator}`
}
