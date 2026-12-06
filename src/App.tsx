import { useState } from 'react'
import { CitySearchDialog } from './components/CitySearchDialog'
import { ErrorMessage } from './components/ErrorMessage'
import { PageLayout } from './components/PageLayout'
import { StatusMessage } from './components/StatusMessage'
import { WeatherOverview } from './components/WeatherOverview'
import { useForecast } from './hooks/useForecast'
import { useSelectedCity } from './hooks/useSelectedCity'
import { useWeatherSky } from './hooks/useWeatherSky'

function App() {
  const [city, setCity] = useSelectedCity()
  const [isSearchOpen, setIsSearchOpen] = useState(city === null)
  const { data: forecast, isPending, isError, isFetching, refetch } = useForecast(city)
  const { scene, isDay } = useWeatherSky(forecast)

  const openSearch = () => setIsSearchOpen(true)

  function renderContent() {
    if (!city) {
      return (
        <StatusMessage
          message="Válassz egy várost az előrejelzés megtekintéséhez."
          action={{ label: 'Város kiválasztása', onClick: openSearch }}
        />
      )
    }
    if (isPending) {
      return <StatusMessage message="Előrejelzés betöltése..." />
    }
    if (isError) {
      return (
        <ErrorMessage
          title="Nem sikerült betölteni az előrejelzést."
          description="Ellenőrizd az internetkapcsolatot, majd próbáld újra."
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      )
    }
    return <WeatherOverview cityName={city.name} forecast={forecast} onCityClick={openSearch} />
  }

  return (
    <>
      <PageLayout scene={scene} isDay={isDay}>
        {renderContent()}
      </PageLayout>
      <CitySearchDialog open={isSearchOpen} onClose={() => setIsSearchOpen(false)} onSelect={setCity} />
    </>
  )
}

export default App
