import type { Forecast } from '../types'
import { formatDayName, formatShortDayName } from '../utils/date'
import { fetchJson } from './fetchJson'

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

type ForecastResponse = {
  current: {
    temperature_2m: number
    weather_code: number
    is_day: number
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_min: number[]
    temperature_2m_max: number[]
    precipitation_probability_max: (number | null)[]
  }
}

export async function getForecast(latitude: number, longitude: number, signal?: AbortSignal): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code,is_day',
    daily: 'weather_code,temperature_2m_min,temperature_2m_max,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: '7',
  })

  const { current, daily } = await fetchJson<ForecastResponse>(`${FORECAST_URL}?${params.toString()}`, signal)

  return {
    current: {
      temperature: Math.round(current.temperature_2m),
      weatherCode: current.weather_code,
      isDay: current.is_day === 1,
    },
    daily: daily.time.map((date, index) => ({
      date,
      day: formatDayName(date),
      shortDay: formatShortDayName(date),
      weatherCode: daily.weather_code[index],
      precipitation: daily.precipitation_probability_max[index] ?? 0,
      min: Math.round(daily.temperature_2m_min[index]),
      max: Math.round(daily.temperature_2m_max[index]),
    })),
  }
}
