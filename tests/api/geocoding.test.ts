import { afterEach, describe, expect, it, vi } from 'vitest'
import { searchCities } from '../../src/api/geocoding'

function mockFetchResponse(body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body)))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('searchCities', () => {
  it('searches by name in Hungarian', async () => {
    const fetchMock = mockFetchResponse({ results: [] })

    await searchCities('Szeged')

    const url = new URL(fetchMock.mock.calls[0][0])
    expect(url.searchParams.get('name')).toBe('Szeged')
    expect(url.searchParams.get('language')).toBe('hu')
  })

  it('maps results to cities', async () => {
    mockFetchResponse({
      results: [{ id: 715429, name: 'Szeged', latitude: 46.253, longitude: 20.14824, country: 'Magyarország', admin1: 'Csongrád-Csanád' }],
    })

    expect(await searchCities('Szeged')).toEqual([
      { id: 715429, name: 'Szeged', region: 'Csongrád-Csanád', country: 'Magyarország', latitude: 46.253, longitude: 20.14824 },
    ])
  })

  it('returns an empty list when the response has no results', async () => {
    mockFetchResponse({ generationtime_ms: 0.5 })

    expect(await searchCities('xyzxyz')).toEqual([])
  })
})
