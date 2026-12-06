import { CloudLightning, CloudMoon, Moon, Sun } from 'lucide-react'
import { describe, expect, it } from 'vitest'
import { getWeatherCondition } from '../src/weatherConditions'

describe('getWeatherCondition', () => {
  it('returns the label and icon for a known code', () => {
    expect(getWeatherCondition(0)).toEqual({ label: 'Tiszta idő', icon: Sun, scene: 'clear' })
    expect(getWeatherCondition(95)).toEqual({ label: 'Zivatar', icon: CloudLightning, scene: 'storm' })
  })

  it.each([
    [2, 'partlyCloudy'],
    [3, 'cloudy'],
    [45, 'fog'],
    [53, 'drizzle'],
    [65, 'rain'],
    [81, 'rain'],
    [73, 'snow'],
    [86, 'snow'],
    [99, 'storm'],
  ])('maps code %i to the %s background scene', (code, scene) => {
    expect(getWeatherCondition(code).scene).toBe(scene)
  })

  it('uses moon icons at night', () => {
    expect(getWeatherCondition(0, false)).toEqual({ label: 'Tiszta idő', icon: Moon, scene: 'clear' })
    expect(getWeatherCondition(2, false).icon).toBe(CloudMoon)
  })

  it('keeps icons without a sun at night', () => {
    expect(getWeatherCondition(95, false).icon).toBe(CloudLightning)
  })

  it('falls back to an unknown, cloudy condition for unmapped codes', () => {
    expect(getWeatherCondition(42)).toMatchObject({ label: 'Ismeretlen', scene: 'cloudy' })
  })
})
