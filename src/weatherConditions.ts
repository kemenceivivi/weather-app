import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type LucideIcon,
} from 'lucide-react'

export type WeatherScene = 'clear' | 'partlyCloudy' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm'

export type WeatherCondition = {
  label: string
  icon: LucideIcon
  scene: WeatherScene
}

const WEATHER_CONDITIONS: Record<number, WeatherCondition> = {
  0: { label: 'Tiszta idő', icon: Sun, scene: 'clear' },
  1: { label: 'Többnyire derült', icon: CloudSun, scene: 'partlyCloudy' },
  2: { label: 'Részben felhős', icon: CloudSun, scene: 'partlyCloudy' },
  3: { label: 'Borult', icon: Cloud, scene: 'cloudy' },
  45: { label: 'Köd', icon: CloudFog, scene: 'fog' },
  48: { label: 'Zúzmarás köd', icon: CloudFog, scene: 'fog' },
  51: { label: 'Gyenge szitálás', icon: CloudDrizzle, scene: 'drizzle' },
  53: { label: 'Szitálás', icon: CloudDrizzle, scene: 'drizzle' },
  55: { label: 'Erős szitálás', icon: CloudDrizzle, scene: 'drizzle' },
  56: { label: 'Gyenge ónos szitálás', icon: CloudDrizzle, scene: 'drizzle' },
  57: { label: 'Ónos szitálás', icon: CloudDrizzle, scene: 'drizzle' },
  61: { label: 'Gyenge eső', icon: CloudRain, scene: 'rain' },
  63: { label: 'Eső', icon: CloudRain, scene: 'rain' },
  65: { label: 'Erős eső', icon: CloudRain, scene: 'rain' },
  66: { label: 'Gyenge ónos eső', icon: CloudRain, scene: 'rain' },
  67: { label: 'Ónos eső', icon: CloudRain, scene: 'rain' },
  71: { label: 'Gyenge havazás', icon: CloudSnow, scene: 'snow' },
  73: { label: 'Havazás', icon: CloudSnow, scene: 'snow' },
  75: { label: 'Erős havazás', icon: CloudSnow, scene: 'snow' },
  77: { label: 'Hószemcsék', icon: CloudSnow, scene: 'snow' },
  80: { label: 'Gyenge zápor', icon: CloudRain, scene: 'rain' },
  81: { label: 'Zápor', icon: CloudRain, scene: 'rain' },
  82: { label: 'Heves zápor', icon: CloudRain, scene: 'rain' },
  85: { label: 'Gyenge hózápor', icon: CloudSnow, scene: 'snow' },
  86: { label: 'Hózápor', icon: CloudSnow, scene: 'snow' },
  95: { label: 'Zivatar', icon: CloudLightning, scene: 'storm' },
  96: { label: 'Zivatar gyenge jégesővel', icon: CloudHail, scene: 'storm' },
  99: { label: 'Zivatar jégesővel', icon: CloudHail, scene: 'storm' },
}

const UNKNOWN_CONDITION: WeatherCondition = { label: 'Ismeretlen', icon: Cloud, scene: 'cloudy' }

const NIGHT_ICONS = new Map<LucideIcon, LucideIcon>([
  [Sun, Moon],
  [CloudSun, CloudMoon],
])

export function getWeatherCondition(code: number, isDay = true): WeatherCondition {
  const condition = WEATHER_CONDITIONS[code] ?? UNKNOWN_CONDITION
  if (isDay) return condition

  return { ...condition, icon: NIGHT_ICONS.get(condition.icon) ?? condition.icon }
}
