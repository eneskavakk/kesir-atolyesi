import type { Fraction } from '../features/fractions/types'
import { readFraction } from '../features/fractions/math'
import styles from './Fraction.module.css'

export function FractionLabel({ value, size = 'normal' }: { value: Fraction; size?: 'normal' | 'large' }) {
  return (
    <span className={`${styles.fraction} ${size === 'large' ? styles.large : ''}`} aria-label={`${value.numerator} bölü ${value.denominator}, ${readFraction(value)}`}>
      <span aria-hidden="true">{value.numerator}</span><span className={styles.line} aria-hidden="true" /><span aria-hidden="true">{value.denominator}</span>
    </span>
  )
}
