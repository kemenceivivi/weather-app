import { CloudLightning, Sun } from 'lucide-react'
import { describe, expect, it } from 'vitest'
import { getWeatherCondition } from '../src/weatherConditions'

describe('getWeatherCondition', () => {
  it('returns the label and icon for a known code', () => {
    expect(getWeatherCondition(0)).toEqual({ label: 'Tiszta idő', icon: Sun })
    expect(getWeatherCondition(95)).toEqual({ label: 'Zivatar', icon: CloudLightning })
  })

  it('falls back to an unknown condition for unmapped codes', () => {
    expect(getWeatherCondition(42).label).toBe('Ismeretlen')
  })
})
