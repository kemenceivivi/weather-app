import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, cleanup, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { FORECAST_REFETCH_INTERVAL } from '../src/hooks/useForecast'

vi.mock('../src/components/LazyMaxTemperatureChart', () => ({
  LazyMaxTemperatureChart: () => null,
}))

const budapest = {
  id: 3054643,
  name: 'Budapest',
  region: 'Budapest',
  country: 'Magyarország',
  latitude: 47.49835,
  longitude: 19.04045,
}

function forecastResponse(temperature: number) {
  return {
    current: { temperature_2m: temperature, weather_code: 0, is_day: 1 },
    daily: {
      time: ['2026-12-07'],
      weather_code: [0],
      temperature_2m_min: [1],
      temperature_2m_max: [8],
      precipitation_probability_max: [10],
    },
  }
}

function jsonResponse(body: unknown) {
  return Promise.resolve(new Response(JSON.stringify(body)))
}

function errorResponse() {
  return Promise.resolve(new Response('{}', { status: 500 }))
}

function renderApp() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  )
}

beforeEach(() => {
  localStorage.setItem('weather-app:selected-city', JSON.stringify(budapest))
  vi.useFakeTimers({ shouldAdvanceTime: true })
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('App', () => {
  it('refetches the forecast periodically', async () => {
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() => jsonResponse(forecastResponse(4)))
      .mockImplementationOnce(() => jsonResponse(forecastResponse(7)))
    vi.stubGlobal('fetch', fetchMock)

    renderApp()
    expect(await screen.findByText('4 °C')).toBeDefined()

    await act(() => vi.advanceTimersByTimeAsync(FORECAST_REFETCH_INTERVAL))

    expect(await screen.findByText('7 °C')).toBeDefined()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('keeps showing the loaded forecast when a refetch fails', async () => {
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() => jsonResponse(forecastResponse(4)))
      .mockImplementation(errorResponse)
    vi.stubGlobal('fetch', fetchMock)

    renderApp()
    expect(await screen.findByText('4 °C')).toBeDefined()

    await act(() => vi.advanceTimersByTimeAsync(FORECAST_REFETCH_INTERVAL))
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))

    expect(screen.getByText('4 °C')).toBeDefined()
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('shows the error when there is no forecast to fall back to', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation(errorResponse))

    renderApp()

    expect(await screen.findByRole('alert')).toBeDefined()
  })
})
