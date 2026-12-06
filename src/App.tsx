import { useState } from 'react'
import { CitySearchDialog } from './components/CitySearchDialog'
import { CurrentWeather } from './components/CurrentWeather'
import { ForecastList } from './components/ForecastList'
import { MaxTemperatureChart } from './components/MaxTemperatureChart'
import { APPLICANT_NAME } from './constants'
import type { DailyForecast } from './types'

const forecast: DailyForecast[] = [
  { day: 'Hétfő', precipitation: 56, min: 9, max: 23 },
  { day: 'Kedd', precipitation: 20, min: 11, max: 25 },
  { day: 'Szerda', precipitation: 5, min: 12, max: 27 },
  { day: 'Csütörtök', precipitation: 64, min: 10, max: 21 },
  { day: 'Péntek', precipitation: 80, min: 8, max: 18 },
  { day: 'Szombat', precipitation: 35, min: 9, max: 22 },
  { day: 'Vasárnap', precipitation: 10, min: 11, max: 24 },
]

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col bg-linear-to-b from-[#7cb7e6] to-[#a6d6f7] px-9 pt-12 pb-4 font-light text-white lg:pt-24 lg:pb-10">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-16 lg:grid lg:max-w-[54rem] lg:grid-cols-[1fr_36rem] lg:items-start lg:gap-0">
        <CurrentWeather
          city="Budapest"
          temperature={25}
          description="Tiszta idő"
          onCityClick={() => setIsSearchOpen(true)}
        />
        <div className="flex flex-col gap-4 lg:gap-12">
          <ForecastList days={forecast} />
          <MaxTemperatureChart days={forecast} />
        </div>
      </main>

      <footer className="mt-10 text-center text-xs">{APPLICANT_NAME}</footer>

      <CitySearchDialog open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  )
}

export default App
