import { useQuery } from '@tanstack/react-query'
import { getForecast } from '../api/forecast'
import type { City } from '../types'

export function useForecast(city: City) {
  return useQuery({
    queryKey: ['forecast', city.latitude, city.longitude],
    queryFn: ({ signal }) => getForecast(city.latitude, city.longitude, signal),
  })
}
