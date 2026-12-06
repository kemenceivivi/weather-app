import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useSelectedCity } from '../../src/hooks/useSelectedCity'
import type { City } from '../../src/types'

const STORAGE_KEY = 'weather-app:selected-city'

const budapest: City = {
  id: 3054643,
  name: 'Budapest',
  region: 'Budapest',
  country: 'Magyarország',
  latitude: 47.49835,
  longitude: 19.04045,
}

afterEach(() => {
  localStorage.clear()
})

describe('useSelectedCity', () => {
  it('starts with no city when nothing is stored', () => {
    const { result } = renderHook(() => useSelectedCity())

    expect(result.current[0]).toBeNull()
  })

  it('restores the stored city', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(budapest))

    const { result } = renderHook(() => useSelectedCity())

    expect(result.current[0]).toEqual(budapest)
  })

  it('ignores invalid JSON in storage', () => {
    localStorage.setItem(STORAGE_KEY, '{not json')

    const { result } = renderHook(() => useSelectedCity())

    expect(result.current[0]).toBeNull()
  })

  it('ignores stored values that are not cities', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ name: 'Budapest' }))

    const { result } = renderHook(() => useSelectedCity())

    expect(result.current[0]).toBeNull()
  })

  it('updates and stores the selected city', () => {
    const { result } = renderHook(() => useSelectedCity())

    act(() => result.current[1](budapest))

    expect(result.current[0]).toEqual(budapest)
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(budapest)
  })
})
