import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { StatusMessage } from '../../src/components/StatusMessage'

afterEach(() => {
  cleanup()
})

describe('StatusMessage', () => {
  it('shows the message without a button when there is no action', () => {
    render(<StatusMessage message="Előrejelzés betöltése..." />)

    expect(screen.getByRole('status').textContent).toBe('Előrejelzés betöltése...')
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('calls the action when its button is clicked', () => {
    const onClick = vi.fn()
    render(<StatusMessage message="Nem sikerült betölteni." action={{ label: 'Újrapróbálás', onClick }} />)

    fireEvent.click(screen.getByRole('button', { name: 'Újrapróbálás' }))

    expect(onClick).toHaveBeenCalledOnce()
  })
})
