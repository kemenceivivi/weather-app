import { CloudRain } from 'lucide-react'
import { CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { DAY_ABBREVIATIONS } from '../constants'
import type { DailyForecast } from '../types'

type MaxTemperatureChartProps = {
  days: DailyForecast[]
}

export function MaxTemperatureChart({ days }: MaxTemperatureChartProps) {
  return (
    <figure className="flex h-52 flex-col rounded-3xl border-2 border-white/90 px-3 pt-3 pb-2 lg:h-80 lg:px-5 lg:pt-5">
      <figcaption className="text-xs">Napi maximum hőmérséklet</figcaption>
      <div className="min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={days} margin={{ top: 24, right: 12, bottom: 0, left: 12 }}>
            <CartesianGrid vertical={false} stroke="rgba(255, 255, 255, 0.3)" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              interval={0}
              tickFormatter={(day: string) => DAY_ABBREVIATIONS[day] ?? day}
              tick={{ fill: '#fff', fontSize: 12 }}
            />
            <YAxis hide domain={['dataMin - 3', 'dataMax + 3']} />
            <Tooltip
              cursor={{ stroke: 'rgba(255, 255, 255, 0.6)' }}
              content={({ active, payload }) => {
                const forecast = payload?.[0]?.payload as DailyForecast | undefined
                if (!active || !forecast) return null

                return (
                  <div className="rounded-lg bg-white px-3 py-2 text-xs text-slate-700 shadow-md">
                    <p className="font-medium">{forecast.day}</p>
                    <p className="mt-1">
                      Max: {forecast.max} °C · Min: {forecast.min} °C
                    </p>
                    <p className="mt-0.5 flex items-center gap-1">
                      <CloudRain className="size-3.5" aria-hidden />
                      {forecast.precipitation}%
                    </p>
                  </div>
                )
              }}
            />
            <Line
              type="monotone"
              dataKey="max"
              stroke="#fff"
              strokeWidth={2}
              dot={{ r: 3, fill: '#fff', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#fff', strokeWidth: 0 }}
            >
              <LabelList dataKey="max" position="top" offset={10} fill="#fff" fontSize={12} formatter={(value) => `${value}°`} />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}
