import type { WeatherScene } from '../../weatherConditions'
import { Mountains } from './Mountains'
import { getSceneConfig, SKY_LAYERS } from './scenes'
import { Clouds, Horizon, Moon, Stars } from './Sky'
import { Fog, Lightning, Rain, Snow } from './WeatherEffects'

type WeatherBackgroundProps = {
  scene: WeatherScene
  isDay: boolean
}

export function WeatherBackground({ scene, isDay }: WeatherBackgroundProps) {
  const config = getSceneConfig(scene, isDay)
  const variant = `${scene}-${isDay ? 'day' : 'night'}`

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" data-scene={variant}>
      {SKY_LAYERS.map((layer) => (
        <div
          key={`${layer.scene}-${layer.isDay}`}
          className={`absolute inset-0 bg-linear-to-b transition-opacity duration-1000 ${layer.gradient} ${layer.scene === scene && layer.isDay === isDay ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}

      <div key={`${variant}-sky`} className="absolute inset-0 animate-fade-in">
        {config.stars && <Stars count={config.stars} />}
        {config.moon && <Moon />}
        {config.horizon && <Horizon variant={config.horizon} />}
        {config.clouds && <Clouds cover={config.clouds} tone={config.cloudTone} />}
      </div>

      <Mountains />

      <div key={`${variant}-weather`} className="absolute inset-0 animate-fade-in">
        {config.fog && <Fog />}
        {config.raindrops && <Rain count={config.raindrops} />}
        {config.snow && <Snow />}
        {config.lightning && <Lightning />}
      </div>
    </div>
  )
}
