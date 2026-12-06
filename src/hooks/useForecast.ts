import { skipToken, useQuery } from '@tanstack/react-query'
import { getForecast } from '../api/forecast'
import type { City } from '../types'

export const FORECAST_REFETCH_INTERVAL = 10 * 60 * 1000

export function useForecast(city: City | null) {
  return useQuery({
    queryKey: ['forecast', city?.latitude, city?.longitude],
    queryFn: city ? ({ signal }) => getForecast(city.latitude, city.longitude, signal) : skipToken,
    refetchInterval: FORECAST_REFETCH_INTERVAL,
    refetchOnWindowFocus: true,
  })
}
