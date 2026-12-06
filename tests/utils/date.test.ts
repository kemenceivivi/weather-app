import { describe, expect, it } from 'vitest'
import { formatDayName, formatShortDayName } from '../../src/utils/date'

describe('formatDayName', () => {
  it('returns the capitalized Hungarian weekday name', () => {
    expect(formatDayName('2026-12-07')).toBe('Hétfő')
    expect(formatDayName('2026-12-13')).toBe('Vasárnap')
  })
})

describe('formatShortDayName', () => {
  it('returns the capitalized short Hungarian weekday name', () => {
    expect(formatShortDayName('2026-12-07')).toBe('H')
    expect(formatShortDayName('2026-12-10')).toBe('Cs')
  })
})
