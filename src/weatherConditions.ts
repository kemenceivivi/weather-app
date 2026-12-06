import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
  type LucideIcon,
} from 'lucide-react'

type WeatherCondition = {
  label: string
  icon: LucideIcon
}

const WEATHER_CONDITIONS: Record<number, WeatherCondition> = {
  0: { label: 'Tiszta idő', icon: Sun },
  1: { label: 'Többnyire derült', icon: CloudSun },
  2: { label: 'Részben felhős', icon: CloudSun },
  3: { label: 'Borult', icon: Cloud },
  45: { label: 'Köd', icon: CloudFog },
  48: { label: 'Zúzmarás köd', icon: CloudFog },
  51: { label: 'Gyenge szitálás', icon: CloudDrizzle },
  53: { label: 'Szitálás', icon: CloudDrizzle },
  55: { label: 'Erős szitálás', icon: CloudDrizzle },
  56: { label: 'Gyenge ónos szitálás', icon: CloudDrizzle },
  57: { label: 'Ónos szitálás', icon: CloudDrizzle },
  61: { label: 'Gyenge eső', icon: CloudRain },
  63: { label: 'Eső', icon: CloudRain },
  65: { label: 'Erős eső', icon: CloudRain },
  66: { label: 'Gyenge ónos eső', icon: CloudRain },
  67: { label: 'Ónos eső', icon: CloudRain },
  71: { label: 'Gyenge havazás', icon: CloudSnow },
  73: { label: 'Havazás', icon: CloudSnow },
  75: { label: 'Erős havazás', icon: CloudSnow },
  77: { label: 'Hószemcsék', icon: CloudSnow },
  80: { label: 'Gyenge zápor', icon: CloudRain },
  81: { label: 'Zápor', icon: CloudRain },
  82: { label: 'Heves zápor', icon: CloudRain },
  85: { label: 'Gyenge hózápor', icon: CloudSnow },
  86: { label: 'Hózápor', icon: CloudSnow },
  95: { label: 'Zivatar', icon: CloudLightning },
  96: { label: 'Zivatar gyenge jégesővel', icon: CloudHail },
  99: { label: 'Zivatar jégesővel', icon: CloudHail },
}

const UNKNOWN_CONDITION: WeatherCondition = { label: 'Ismeretlen', icon: Cloud }

export function getWeatherCondition(code: number): WeatherCondition {
  return WEATHER_CONDITIONS[code] ?? UNKNOWN_CONDITION
}
