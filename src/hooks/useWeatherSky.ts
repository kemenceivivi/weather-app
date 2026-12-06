import { useState } from 'react'
import type { Forecast } from '../types'
import { getWeatherCondition, type WeatherScene } from '../weatherConditions'

export function useWeatherSky(forecast: Forecast | undefined) {
  const [lastScene, setLastScene] = useState<WeatherScene>('clear')
  const [lastIsDay, setLastIsDay] = useState(true)
  const scene = forecast ? getWeatherCondition(forecast.current.weatherCode).scene : lastScene
  const isDay = forecast ? forecast.current.isDay : lastIsDay

  if (scene !== lastScene) {
    setLastScene(scene)
  }
  if (isDay !== lastIsDay) {
    setLastIsDay(isDay)
  }

  return { scene, isDay }
}
