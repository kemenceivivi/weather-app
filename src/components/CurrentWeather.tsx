type CurrentWeatherProps = {
  city: string
  temperature: number
  description: string
  onCityClick: () => void
}

export function CurrentWeather({ city, temperature, description, onCityClick }: CurrentWeatherProps) {
  return (
    <section>
      <button
        type="button"
        onClick={onCityClick}
        className="cursor-pointer rounded text-xs hover:underline focus-visible:outline-2 focus-visible:outline-white"
      >
        {city}
      </button>
      <p className="mt-1 text-5xl whitespace-nowrap">{temperature} °C</p>
      <p className="mt-2 text-sm">{description}</p>
    </section>
  )
}
