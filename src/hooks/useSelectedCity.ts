import { useState } from 'react'
import type { City } from '../types'

const STORAGE_KEY = 'weather-app:selected-city'

function isCity(value: unknown): value is City {
  if (typeof value !== 'object' || value === null) return false

  const city = value as Record<string, unknown>
  return (
    typeof city.id === 'number' &&
    typeof city.name === 'string' &&
    typeof city.latitude === 'number' &&
    typeof city.longitude === 'number'
  )
}

function readStoredCity(): City | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null

    const parsed: unknown = JSON.parse(stored)
    return isCity(parsed) ? parsed : null
  } catch {
    return null
  }
}

function storeCity(city: City) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(city))
  } catch {
    return
  }
}

export function useSelectedCity() {
  const [city, setCity] = useState<City | null>(readStoredCity)

  function selectCity(nextCity: City) {
    setCity(nextCity)
    storeCity(nextCity)
  }

  return [city, selectCity] as const
}
