import { useState } from 'react'
import { CitySearchDialog } from './components/CitySearchDialog'
import { CurrentWeather } from './components/CurrentWeather'
import { ForecastList } from './components/ForecastList'
import { LazyMaxTemperatureChart } from './components/LazyMaxTemperatureChart'
import { WeatherBackground } from './components/WeatherBackground'
import { APPLICANT_NAME } from './constants'
import { useForecast } from './hooks/useForecast'
import { useSelectedCity } from './hooks/useSelectedCity'
import { getWeatherCondition, type WeatherScene } from './weatherConditions'

function App() {
  const [city, setCity] = useSelectedCity()
  const [isSearchOpen, setIsSearchOpen] = useState(city === null)
  const { data: forecast, isPending, isError, refetch } = useForecast(city)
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

  const openSearch = () => setIsSearchOpen(true)

  function renderContent() {
    if (!city) {
      return (
        <div className="flex flex-col items-center gap-3 text-center lg:col-span-2">
          <p>Válassz egy várost az előrejelzés megtekintéséhez.</p>
          <button
            type="button"
            onClick={openSearch}
            className="cursor-pointer rounded-full border border-white px-4 py-1 text-sm hover:bg-white/20"
          >
            Város kiválasztása
          </button>
        </div>
      )
    }

    if (isPending) {
      return <p className="text-center lg:col-span-2">Előrejelzés betöltése...</p>
    }

    if (isError) {
      return (
        <div className="flex flex-col items-center gap-3 text-center lg:col-span-2">
          <p>Nem sikerült betölteni az előrejelzést.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="cursor-pointer rounded-full border border-white px-4 py-1 text-sm hover:bg-white/20"
          >
            Újrapróbálás
          </button>
        </div>
      )
    }

    return (
      <>
        <CurrentWeather
          city={city.name}
          temperature={forecast.current.temperature}
          condition={getWeatherCondition(forecast.current.weatherCode, forecast.current.isDay)}
          isDay={forecast.current.isDay}
          onCityClick={openSearch}
        />
        <div className="flex flex-col gap-4 lg:gap-12">
          <ForecastList days={forecast.daily} />
          <LazyMaxTemperatureChart days={forecast.daily} />
        </div>
      </>
    )
  }

  return (
    <div className="relative isolate flex min-h-svh flex-col px-9 pt-12 pb-4 font-light text-white lg:pt-24 lg:pb-10">
      <WeatherBackground scene={scene} isDay={isDay} />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-16 lg:grid lg:max-w-[54rem] lg:grid-cols-[1fr_36rem] lg:items-start lg:gap-0">
        {renderContent()}
      </main>

      <footer className="mt-10 text-center text-xs">{APPLICANT_NAME}</footer>

      <CitySearchDialog open={isSearchOpen} onClose={() => setIsSearchOpen(false)} onSelect={setCity} />
    </div>
  )
}

export default App
