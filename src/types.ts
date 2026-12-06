export type DailyForecast = {
  day: string
  precipitation: number
  min: number
  max: number
}

export type CurrentConditions = {
  temperature: number
  weatherCode: number
}

export type Forecast = {
  current: CurrentConditions
  daily: DailyForecast[]
}

export type City = {
  id: number
  name: string
  region?: string
  country?: string
  latitude: number
  longitude: number
}
