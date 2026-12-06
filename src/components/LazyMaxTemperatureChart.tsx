import { lazy, Suspense } from 'react'
import type { DailyForecast } from '../types'
import { ChartPlaceholder } from './ChartPlaceholder'

function ChartUnavailable() {
  return <ChartPlaceholder message="A grafikon nem tölthető be." />
}

const chartModule = import('./MaxTemperatureChart')
  .then((module) => ({ default: module.MaxTemperatureChart }))
  .catch(() => ({ default: ChartUnavailable }))

const MaxTemperatureChart = lazy(() => chartModule)

type LazyMaxTemperatureChartProps = {
  days: DailyForecast[]
}

export function LazyMaxTemperatureChart({ days }: LazyMaxTemperatureChartProps) {
  return (
    <Suspense fallback={<ChartPlaceholder message="Grafikon betöltése..." />}>
      <MaxTemperatureChart days={days} />
    </Suspense>
  )
}
