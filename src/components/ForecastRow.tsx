import { CloudRain } from 'lucide-react'
import type { DailyForecast } from '../types'

export function ForecastRow({ day, precipitation, min, max }: DailyForecast) {
  return (
    <li className="grid grid-cols-[1fr_auto_3.5rem_1fr] items-center gap-x-2 py-3 lg:text-lg">
      <span>{day}</span>
      <CloudRain className="size-4" aria-hidden />
      <span>{precipitation}%</span>
      <span className="justify-self-end whitespace-nowrap">
        {min} °C / {max} °C
      </span>
    </li>
  )
}
