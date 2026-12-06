import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CitySearchDialog } from '../../src/components/CitySearchDialog'

const geocodingResponse = {
  results: [
    { id: 3054643, name: 'Budapest', latitude: 47.49835, longitude: 19.04045, country: 'Magyarország', admin1: 'Budapest' },
    { id: 4184530, name: 'Budapest', latitude: 34.5, longitude: -84.1, country: 'USA', admin1: 'Georgia' },
  ],
}

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation(() => Promise.resolve(new Response(JSON.stringify(geocodingResponse)))),
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function renderDialog(onSelect = vi.fn(), onClose = vi.fn()) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={queryClient}>
      <CitySearchDialog open onClose={onClose} onSelect={onSelect} />
    </QueryClientProvider>,
  )
  return { onSelect, onClose }
}

function getSearchInput() {
  return screen.getByRole('searchbox', { name: 'Város keresése' })
}

function typeQuery(value: string) {
  fireEvent.change(getSearchInput(), { target: { value } })
}

describe('CitySearchDialog', () => {
  it('asks for at least two characters before searching', () => {
    renderDialog()

    expect(screen.getByText('Írj be legalább 2 karaktert.')).toBeDefined()
  })

  it('shows matching cities with their region and country', async () => {
    renderDialog()

    typeQuery('Budapest')

    expect(await screen.findByText('Georgia, USA')).toBeDefined()
    expect(screen.getByText('Budapest, Magyarország')).toBeDefined()
  })

  it('selects a city and closes', async () => {
    const { onSelect, onClose } = renderDialog()

    typeQuery('Budapest')
    fireEvent.click(await screen.findByText('Georgia, USA'))

    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 4184530, region: 'Georgia' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('clears the query with the clear button', () => {
    renderDialog()

    expect(screen.queryByRole('button', { name: 'Keresés törlése' })).toBeNull()

    typeQuery('Bud')
    fireEvent.click(screen.getByRole('button', { name: 'Keresés törlése' }))

    expect(getSearchInput()).toHaveProperty('value', '')
  })
})
