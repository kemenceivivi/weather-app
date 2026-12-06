import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { WeatherBackground } from '../../../src/components/weatherBackground/WeatherBackground'
import type { WeatherScene } from '../../../src/weatherConditions'

afterEach(() => {
  cleanup()
})

function countElements(scene: WeatherScene, className: string, isDay = true) {
  const { container } = render(<WeatherBackground scene={scene} isDay={isDay} />)
  const count = container.querySelectorAll(`.${className}`).length
  cleanup()
  return count
}

describe('WeatherBackground', () => {
  it('is hidden from assistive technology', () => {
    const { container } = render(<WeatherBackground scene="clear" isDay />)

    expect(container.firstElementChild).toHaveProperty('ariaHidden', 'true')
  })

  it('shows a sunlit horizon without rain on a clear day', () => {
    expect(countElements('clear', 'animate-glow')).toBe(1)
    expect(countElements('clear', 'animate-rain')).toBe(0)
  })

  it('hides the sunlit horizon when raining', () => {
    expect(countElements('rain', 'animate-glow')).toBe(0)
  })

  it('shows stars instead of the sunlit horizon on a clear night', () => {
    expect(countElements('clear', 'animate-glow', false)).toBe(0)
    expect(countElements('clear', 'animate-twinkle', false)).toBeGreaterThan(0)
    expect(countElements('clear', 'animate-twinkle', true)).toBe(0)
  })

  it('shows fewer stars on a partly cloudy night than on a clear night', () => {
    expect(countElements('partlyCloudy', 'animate-twinkle', false)).toBeLessThan(
      countElements('clear', 'animate-twinkle', false),
    )
  })

  it('hides the stars on an overcast night', () => {
    expect(countElements('cloudy', 'animate-twinkle', false)).toBe(0)
  })

  it('marks the current scene and time of day', () => {
    const { container } = render(<WeatherBackground scene="snow" isDay={false} />)

    expect(container.firstElementChild?.getAttribute('data-scene')).toBe('snow-night')
  })

  it('shows more clouds when overcast than on a clear day', () => {
    expect(countElements('cloudy', 'animate-float')).toBeGreaterThan(countElements('clear', 'animate-float'))
  })

  it('always shows the mountains on the horizon', () => {
    const { container } = render(<WeatherBackground scene="storm" isDay />)

    expect(container.querySelectorAll('svg path')).toHaveLength(2)
  })

  it('shows more raindrops for rain than for drizzle', () => {
    const drizzle = countElements('drizzle', 'animate-rain')

    expect(drizzle).toBeGreaterThan(0)
    expect(countElements('rain', 'animate-rain')).toBeGreaterThan(drizzle)
  })

  it('shows lightning only during a storm', () => {
    expect(countElements('rain', 'animate-flash')).toBe(0)
    expect(countElements('storm', 'animate-flash')).toBe(1)
    expect(countElements('storm', 'animate-flash', false)).toBe(1)
  })

  it('shows snowflakes when snowing', () => {
    expect(countElements('snow', 'animate-snow')).toBeGreaterThan(0)
  })
})
