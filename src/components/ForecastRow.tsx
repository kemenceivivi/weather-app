import type { DailyForecast } from '../types'
import { getWeatherCondition } from '../weatherConditions'

type ForecastRowProps = {
  forecast: DailyForecast
}

export function ForecastRow({ forecast }: ForecastRowProps) {
  const { label, icon: Icon } = getWeatherCondition(forecast.weatherCode)

  return (
    <li className="grid grid-cols-[1fr_auto_3.5rem_1fr] items-center gap-x-3 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 shadow-sm shadow-black/5 backdrop-blur-sm lg:text-lg">
      <span>{forecast.day}</span>
      <Icon className="size-4" role="img" aria-label={label}>
        <title>{label}</title>
      </Icon>
      <span>{forecast.precipitation}%</span>
      <span className="justify-self-end whitespace-nowrap">
        {forecast.min} °C / {forecast.max} °C
      </span>
    </li>
  )
}
