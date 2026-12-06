import type { WeatherScene } from '../../weatherConditions'

export type CloudCover = 'scattered' | 'few' | 'many'

export type HorizonVariant = 'sunset' | 'soft'

export type SceneConfig = {
  gradient: string
  horizon?: HorizonVariant
  moon?: boolean
  stars?: number
  clouds?: CloudCover
  cloudTone?: string
  fog?: boolean
  raindrops?: number
  snow?: boolean
  lightning?: boolean
}

const DAY_SCENES: Record<WeatherScene, SceneConfig> = {
  clear: { gradient: 'from-[#1d5bb8] via-[#3d84d4] to-[#9ccbef]', horizon: 'sunset', clouds: 'scattered' },
  partlyCloudy: { gradient: 'from-[#2a62b0] via-[#4f8acb] to-[#a6c9e8]', horizon: 'soft', clouds: 'few' },
  cloudy: { gradient: 'from-[#4a5d78] via-[#6b7f9a] to-[#a3b1c2]', clouds: 'many', cloudTone: 'bg-slate-200' },
  fog: { gradient: 'from-[#5f6c7c] via-[#86919f] to-[#bcc4cc]', fog: true },
  drizzle: { gradient: 'from-[#3f5470] via-[#5f7591] to-[#93a5ba]', clouds: 'many', cloudTone: 'bg-slate-300', raindrops: 30 },
  rain: { gradient: 'from-[#2b3c55] via-[#475d7a] to-[#7b8da4]', clouds: 'many', cloudTone: 'bg-slate-400', raindrops: 70 },
  snow: { gradient: 'from-[#4f6a8f] via-[#7891b2] to-[#c2d0e0]', clouds: 'many', cloudTone: 'bg-slate-100', snow: true },
  storm: { gradient: 'from-[#1a2233] via-[#2f3b52] to-[#4f5c73]', clouds: 'many', cloudTone: 'bg-slate-500', raindrops: 90, lightning: true },
}

const NIGHT_SCENES: Record<WeatherScene, SceneConfig> = {
  clear: { gradient: 'from-[#0a1230] via-[#15244b] to-[#2b416e]', moon: true, stars: 80, clouds: 'scattered', cloudTone: 'bg-slate-400' },
  partlyCloudy: { gradient: 'from-[#0d1633] via-[#1a2a51] to-[#33486e]', moon: true, stars: 40, clouds: 'few', cloudTone: 'bg-slate-400' },
  cloudy: { gradient: 'from-[#141b2a] via-[#222c3f] to-[#3a4558]', clouds: 'many', cloudTone: 'bg-slate-500' },
  fog: { gradient: 'from-[#1d242f] via-[#323b48] to-[#4e5865]', fog: true },
  drizzle: { gradient: 'from-[#111927] via-[#1e293b] to-[#354256]', clouds: 'many', cloudTone: 'bg-slate-600', raindrops: 30 },
  rain: { gradient: 'from-[#0c131f] via-[#192332] to-[#2d394c]', clouds: 'many', cloudTone: 'bg-slate-600', raindrops: 70 },
  snow: { gradient: 'from-[#19243f] via-[#2b3a5b] to-[#4b5d7f]', clouds: 'many', cloudTone: 'bg-slate-400', snow: true },
  storm: { gradient: 'from-[#06080e] via-[#111725] to-[#242d3f]', clouds: 'many', cloudTone: 'bg-slate-700', raindrops: 90, lightning: true },
}

export function getSceneConfig(scene: WeatherScene, isDay: boolean) {
  return isDay ? DAY_SCENES[scene] : NIGHT_SCENES[scene]
}

export const SKY_LAYERS = (Object.keys(DAY_SCENES) as WeatherScene[]).flatMap((scene) => [
  { scene, isDay: true, gradient: DAY_SCENES[scene].gradient },
  { scene, isDay: false, gradient: NIGHT_SCENES[scene].gradient },
])

type CloudPuff = {
  top: string
  left: string
  scale: number
  opacity: number
  duration: number
}

export const CLOUD_PUFFS: Record<CloudCover, CloudPuff[]> = {
  scattered: [
    { top: '38%', left: '-4%', scale: 1.1, opacity: 0.55, duration: 70 },
    { top: '62%', left: '72%', scale: 0.8, opacity: 0.45, duration: 85 },
    { top: '12%', left: '82%', scale: 0.6, opacity: 0.4, duration: 95 },
  ],
  few: [
    { top: '8%', left: '62%', scale: 0.9, opacity: 0.6, duration: 75 },
    { top: '34%', left: '-6%', scale: 1.3, opacity: 0.65, duration: 65 },
    { top: '52%', left: '58%', scale: 1, opacity: 0.5, duration: 90 },
    { top: '70%', left: '14%', scale: 0.8, opacity: 0.45, duration: 80 },
  ],
  many: [
    { top: '2%', left: '-10%', scale: 1.8, opacity: 0.5, duration: 80 },
    { top: '6%', left: '48%', scale: 1.6, opacity: 0.45, duration: 95 },
    { top: '24%', left: '18%', scale: 1.4, opacity: 0.4, duration: 70 },
    { top: '30%', left: '72%', scale: 1.5, opacity: 0.4, duration: 85 },
    { top: '50%', left: '-4%', scale: 1.2, opacity: 0.35, duration: 75 },
    { top: '58%', left: '56%', scale: 1.1, opacity: 0.3, duration: 90 },
  ],
}
