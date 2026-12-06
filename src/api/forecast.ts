import type { Forecast } from '../types'
import { fetchJson } from './fetchJson'

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

type ForecastResponse = {
  current: {
    temperature_2m: number
    weather_code: number
  }
  daily: {
    time: string[]
    temperature_2m_min: number[]
    temperature_2m_max: number[]
    precipitation_probability_max: (number | null)[]
  }
}

const weekdayFormatter = new Intl.DateTimeFormat('hu-HU', { weekday: 'long' })

function toDayName(date: string) {
  const name = weekdayFormatter.format(new Date(`${date}T00:00`))
  return name.charAt(0).toUpperCase() + name.slice(1)
}

export async function getForecast(latitude: number, longitude: number, signal?: AbortSignal): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    daily: 'temperature_2m_min,temperature_2m_max,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7',
  })

  const { current, daily } = await fetchJson<ForecastResponse>(`${FORECAST_URL}?${params.toString()}`, signal)

  return {
    current: {
      temperature: Math.round(current.temperature_2m),
      weatherCode: current.weather_code,
    },
    daily: daily.time.map((date, index) => ({
      day: toDayName(date),
      precipitation: daily.precipitation_probability_max[index] ?? 0,
      min: Math.round(daily.temperature_2m_min[index]),
      max: Math.round(daily.temperature_2m_max[index]),
    })),
  }
}
