import { MapPin, Search } from 'lucide-react'
import type { WeatherCondition } from '../weatherConditions'

type CurrentWeatherProps = {
  city: string
  temperature: number
  condition: WeatherCondition
  isDay: boolean
  onCityClick: () => void
}

function getIconColor(scene: WeatherCondition['scene'], isDay: boolean) {
  if (scene !== 'clear') return 'fill-white/15 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.35)]'
  if (isDay) return 'fill-amber-300 text-amber-300 drop-shadow-[0_0_20px_rgba(252,211,77,0.65)]'
  return 'fill-amber-50 text-amber-50 drop-shadow-[0_0_18px_rgba(226,232,255,0.6)]'
}

export function CurrentWeather({ city, temperature, condition, isDay, onCityClick }: CurrentWeatherProps) {
  const { label, icon: Icon, scene } = condition
  const iconColor = getIconColor(scene, isDay)

  return (
    <section className="flex items-center justify-between gap-6 lg:justify-start lg:gap-8">
      <div>
        <button
          type="button"
          onClick={onCityClick}
          title="Város módosítása"
          className="-ml-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/80 bg-white/15 py-1.5 pr-3 pl-3 text-sm transition-colors hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <MapPin className="size-4" aria-hidden />
          {city}
          <span className="sr-only">, város módosítása</span>
          <Search className="ml-1 size-4 opacity-80" aria-hidden />
        </button>
        <p className="mt-3 text-5xl whitespace-nowrap">{temperature} °C</p>
        <p className="mt-2 text-sm">{label}</p>
      </div>
      <Icon className={`size-20 shrink-0 lg:size-24 ${iconColor}`} strokeWidth={1.5} aria-hidden />
    </section>
  )
}
