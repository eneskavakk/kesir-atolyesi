import { numberToTurkish } from '../fractions/math'

const names: Record<number, string> = {
  1: 'birde', 2: 'ikide', 3: 'üçte', 4: 'dörtte', 5: 'beşte', 6: 'altıda', 7: 'yedide', 8: 'sekizde', 9: 'dokuzda', 10: 'onda',
  11: 'on birde', 12: 'on ikide', 13: 'on üçte', 14: 'on dörtte', 15: 'on beşte', 16: 'on altıda', 17: 'on yedide', 18: 'on sekizde', 19: 'on dokuzda', 20: 'yirmide',
  25: 'yirmi beşte', 50: 'ellide', 100: 'yüzde',
}

export function fractionWords(n: number, d: number) {
  return `${names[d] ?? `${d} parçadan`} ${numberToTurkish(n)}`
}

export function selectedPieces(count: number) {
  return Array.from({ length: count }, (_, i) => i)
}

export function toMixedNumber(n: number, d: number) {
  if (d <= 0) return { wholes: 0, remainder: 0, denominator: 1 }
  return { wholes: Math.floor(n / d), remainder: n % d, denominator: d }
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a))
  let y = Math.abs(Math.trunc(b))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

export function simplifyFraction(n: number, d: number) {
  if (d <= 0) return { numerator: 0, denominator: 1 }
  if (n === 0) return { numerator: 0, denominator: 1 }
  const divisor = gcd(n, d)
  return { numerator: n / divisor, denominator: d / divisor }
}

export function formatDecimalTr(n: number, d: number): string {
  if (d <= 0) return '0'
  const value = n / d
  const rounded = Number(value.toFixed(4))
  return String(rounded).replace('.', ',')
}

export function formatPercentTr(n: number, d: number): string {
  if (d <= 0) return '%0'
  const percent = Number(((n / d) * 100).toFixed(2))
  return `%${String(percent).replace('.', ',')}`
}
