import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CurrentWeather } from '../../src/components/CurrentWeather'
import { getWeatherCondition } from '../../src/weatherConditions'

afterEach(() => {
  cleanup()
})

describe('CurrentWeather', () => {
  it('shows the city as a button that opens the city search', () => {
    const onCityClick = vi.fn()
    render(
      <CurrentWeather
        city="Budapest"
        temperature={4}
        condition={getWeatherCondition(3)}
        isDay
        onCityClick={onCityClick}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Budapest, város módosítása' }))

    expect(onCityClick).toHaveBeenCalledOnce()
  })

  it('shows the temperature and the condition label', () => {
    render(
      <CurrentWeather city="Budapest" temperature={4} condition={getWeatherCondition(3)} isDay onCityClick={() => {}} />,
    )

    expect(screen.getByText('4 °C')).toBeDefined()
    expect(screen.getByText('Borult')).toBeDefined()
  })
})
