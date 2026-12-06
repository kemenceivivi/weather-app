import { afterEach, describe, expect, it, vi } from 'vitest'
import { getForecast } from '../../src/api/forecast'

function mockFetchResponse(body: unknown, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

const apiResponse = {
  current: { temperature_2m: 3.6, weather_code: 3, is_day: 0 },
  daily: {
    time: ['2026-12-07', '2026-12-08'],
    weather_code: [61, 0],
    temperature_2m_min: [-1.4, 0.5],
    temperature_2m_max: [4.5, 7.2],
    precipitation_probability_max: [80, null],
  },
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('getForecast', () => {
  it('requests the forecast for the given coordinates', async () => {
    const fetchMock = mockFetchResponse(apiResponse)

    await getForecast(47.5, 19.04)

    const url = new URL(fetchMock.mock.calls[0][0])
    expect(url.origin + url.pathname).toBe('https://api.open-meteo.com/v1/forecast')
    expect(url.searchParams.get('latitude')).toBe('47.5')
    expect(url.searchParams.get('longitude')).toBe('19.04')
    expect(url.searchParams.get('forecast_days')).toBe('7')
    expect(url.searchParams.get('current')?.split(',')).toContain('is_day')
  })

  it('maps the response to rounded current and daily values', async () => {
    mockFetchResponse(apiResponse)

    const forecast = await getForecast(47.5, 19.04)

    expect(forecast.current).toEqual({ temperature: 4, weatherCode: 3, isDay: false })
    expect(forecast.daily).toEqual([
      { date: '2026-12-07', day: 'Hétfő', shortDay: 'H', weatherCode: 61, precipitation: 80, min: -1, max: 5 },
      { date: '2026-12-08', day: 'Kedd', shortDay: 'K', weatherCode: 0, precipitation: 0, min: 1, max: 7 },
    ])
  })

  it('reports daytime when is_day is 1', async () => {
    mockFetchResponse({ ...apiResponse, current: { ...apiResponse.current, is_day: 1 } })

    const forecast = await getForecast(47.5, 19.04)

    expect(forecast.current.isDay).toBe(true)
  })

  it('throws when the request fails', async () => {
    mockFetchResponse({ error: true }, 500)

    await expect(getForecast(47.5, 19.04)).rejects.toThrow('Request failed with status 500')
  })
})
