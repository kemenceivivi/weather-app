import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query'
import { searchCities } from '../api/geocoding'

const MIN_QUERY_LENGTH = 2

export function useCitySearch(query: string) {
  const trimmedQuery = query.trim()
  const isEnabled = trimmedQuery.length >= MIN_QUERY_LENGTH

  const result = useQuery({
    queryKey: ['cities', trimmedQuery],
    queryFn: isEnabled ? ({ signal }) => searchCities(trimmedQuery, signal) : skipToken,
    placeholderData: keepPreviousData,
  })

  return { ...result, isEnabled }
}
