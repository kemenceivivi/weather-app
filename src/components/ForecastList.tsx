import type { DailyForecast } from '../types'
import { ForecastRow } from './ForecastRow'

type ForecastListProps = {
  days: DailyForecast[]
}

export function ForecastList({ days }: ForecastListProps) {
  return (
    <section>
      <h2 className="text-xs">7 napos előrejelzés</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {days.map((day) => (
          <ForecastRow key={day.date} forecast={day} />
        ))}
      </ul>
    </section>
  )
}
