import type { Forecast } from '../types'
import { getWeatherCondition } from '../weatherConditions'
import { CurrentWeather } from './CurrentWeather'
import { ForecastList } from './ForecastList'
import { LazyMaxTemperatureChart } from './LazyMaxTemperatureChart'

type WeatherOverviewProps = {
  cityName: string
  forecast: Forecast
  onCityClick: () => void
}

export function WeatherOverview({ cityName, forecast, onCityClick }: WeatherOverviewProps) {
  const { current, daily } = forecast

  return (
    <>
      <CurrentWeather
        city={cityName}
        temperature={current.temperature}
        condition={getWeatherCondition(current.weatherCode, current.isDay)}
        isDay={current.isDay}
        onCityClick={onCityClick}
      />
      <div className="flex flex-col gap-4 lg:gap-12">
        <ForecastList days={daily} />
        <LazyMaxTemperatureChart days={daily} />
      </div>
    </>
  )
}
