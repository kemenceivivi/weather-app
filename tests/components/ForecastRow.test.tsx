import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ForecastRow } from '../../src/components/ForecastRow'
import type { DailyForecast } from '../../src/types'

const monday: DailyForecast = {
  date: '2026-12-07',
  day: 'Hétfő',
  shortDay: 'H',
  weatherCode: 61,
  precipitation: 80,
  min: -1,
  max: 5,
}

afterEach(() => {
  cleanup()
})

function renderRow() {
  render(
    <ul>
      <ForecastRow forecast={monday} />
    </ul>,
  )
  return screen.getByRole('listitem')
}

describe('ForecastRow', () => {
  it('shows the day name and the temperature range', () => {
    const row = renderRow()

    expect(row.textContent).toContain('Hétfő')
    expect(row.textContent).toContain('-1 °C / 5 °C')
  })

  it('labels the condition icon', () => {
    renderRow()

    expect(screen.getByRole('img', { name: 'Gyenge eső' })).toBeDefined()
  })

  it('labels the precipitation probability', () => {
    renderRow()

    const precipitation = screen.getByTitle('Csapadék valószínűsége')
    expect(precipitation.textContent).toBe('Csapadék valószínűsége: 80%')
  })
})
