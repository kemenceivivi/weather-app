import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorMessage } from '../../src/components/ErrorMessage'

afterEach(() => {
  cleanup()
})

function renderErrorMessage(isRetrying = false, onRetry = vi.fn()) {
  render(
    <ErrorMessage
      title="Nem sikerült betölteni az előrejelzést."
      description="Ellenőrizd az internetkapcsolatot, majd próbáld újra."
      onRetry={onRetry}
      isRetrying={isRetrying}
    />,
  )
  return onRetry
}

describe('ErrorMessage', () => {
  it('announces the title and description as an alert', () => {
    renderErrorMessage()

    const alert = screen.getByRole('alert')
    expect(alert.textContent).toContain('Nem sikerült betölteni az előrejelzést.')
    expect(alert.textContent).toContain('Ellenőrizd az internetkapcsolatot, majd próbáld újra.')
  })

  it('retries when the button is clicked', () => {
    const onRetry = renderErrorMessage()

    fireEvent.click(screen.getByRole('button', { name: 'Újrapróbálás' }))

    expect(onRetry).toHaveBeenCalledOnce()
  })

  it('disables the button while retrying', () => {
    const onRetry = renderErrorMessage(true)

    const button = screen.getByRole('button', { name: 'Újrapróbálás...' })
    fireEvent.click(button)

    expect(button).toHaveProperty('disabled', true)
    expect(onRetry).not.toHaveBeenCalled()
  })
})
