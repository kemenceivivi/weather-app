import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useWeatherSky } from '../../src/hooks/useWeatherSky'
import type { Forecast } from '../../src/types'

function createForecast(weatherCode: number, isDay: boolean): Forecast {
  return {
    current: { temperature: 10, weatherCode, isDay },
    daily: [],
  }
}

describe('useWeatherSky', () => {
  it('starts with a clear day before any forecast is loaded', () => {
    const { result } = renderHook(() => useWeatherSky(undefined))

    expect(result.current).toEqual({ scene: 'clear', isDay: true })
  })

  it('follows the current weather and time of day', () => {
    const { result } = renderHook(() => useWeatherSky(createForecast(63, false)))

    expect(result.current).toEqual({ scene: 'rain', isDay: false })
  })

  it('keeps the previous sky while the next forecast is loading', () => {
    const { result, rerender } = renderHook(({ forecast }) => useWeatherSky(forecast), {
      initialProps: { forecast: createForecast(73, false) as Forecast | undefined },
    })

    rerender({ forecast: undefined })

    expect(result.current).toEqual({ scene: 'snow', isDay: false })
  })

  it('switches to the new sky once the next forecast arrives', () => {
    const { result, rerender } = renderHook(({ forecast }) => useWeatherSky(forecast), {
      initialProps: { forecast: createForecast(73, false) as Forecast | undefined },
    })

    rerender({ forecast: undefined })
    rerender({ forecast: createForecast(0, true) })

    expect(result.current).toEqual({ scene: 'clear', isDay: true })
  })
})
