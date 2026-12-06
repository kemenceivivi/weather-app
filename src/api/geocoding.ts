import type { City } from '../types'
import { fetchJson } from './fetchJson'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'

type GeocodingResponse = {
  results?: {
    id: number
    name: string
    latitude: number
    longitude: number
    country?: string
    admin1?: string
  }[]
}

export async function searchCities(query: string, signal?: AbortSignal): Promise<City[]> {
  const params = new URLSearchParams({
    name: query,
    count: '10',
    language: 'hu',
    format: 'json',
  })

  const { results = [] } = await fetchJson<GeocodingResponse>(`${GEOCODING_URL}?${params.toString()}`, signal)

  return results.map((result) => ({
    id: result.id,
    name: result.name,
    region: result.admin1,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
  }))
}
