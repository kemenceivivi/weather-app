import { CloudRain } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { DailyForecast } from '../types'

const FILL_GRADIENT_ID = 'max-temperature-fill'

type MaxTemperatureChartProps = {
  days: DailyForecast[]
}

export function MaxTemperatureChart({ days }: MaxTemperatureChartProps) {
  return (
    <figure className="flex h-52 flex-col rounded-3xl border border-white/60 bg-white/10 px-3 pt-3 pb-2 shadow-lg shadow-black/5 backdrop-blur-sm lg:h-80 lg:px-5 lg:pt-5">
      <figcaption className="text-xs">Napi maximum hőmérséklet</figcaption>
      <div className="min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={days} margin={{ top: 24, right: 12, bottom: 0, left: 12 }}>
            <defs>
              <linearGradient id={FILL_GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7dd3fc" stopOpacity={0.85} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255, 255, 255, 0.35)" strokeDasharray="4 6" />
            <XAxis
              dataKey="shortDay"
              axisLine={false}
              tickLine={false}
              interval={0}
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
            <Area
              type="monotone"
              dataKey="max"
              stroke="#fff"
              strokeWidth={2}
              fill={`url(#${FILL_GRADIENT_ID})`}
              dot={{ r: 3, fill: '#fff', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#fff', strokeWidth: 0 }}
            >
              <LabelList dataKey="max" position="top" offset={10} fill="#fff" fontSize={12} formatter={(value) => `${value}°`} />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}
