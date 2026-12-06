import { Droplet } from 'lucide-react'
import type { DailyForecast } from '../types'
import { getWeatherCondition } from '../weatherConditions'

type ForecastRowProps = {
  forecast: DailyForecast
}

export function ForecastRow({ forecast }: ForecastRowProps) {
  const { label, icon: Icon } = getWeatherCondition(forecast.weatherCode)

  return (
    <li className="glass grid grid-cols-[1fr_auto_4rem_auto] items-center gap-x-3 rounded-xl px-4 py-2.5 lg:grid-cols-[1fr_auto_4.5rem_1fr] lg:gap-x-6 lg:text-lg">
      <span>{forecast.day}</span>
      <Icon className="size-5" role="img" aria-label={label}>
        <title>{label}</title>
      </Icon>
      <span title="Csapadék valószínűsége" className="flex items-center gap-1 text-sky-100">
        <Droplet className="size-4 shrink-0 fill-sky-200/40 text-sky-200" aria-hidden />
        <span className="sr-only">Csapadék valószínűsége: </span>
        {forecast.precipitation}%
      </span>
      <span className="justify-self-end whitespace-nowrap">
        {forecast.min} °C / {forecast.max} °C
      </span>
    </li>
  )
}
