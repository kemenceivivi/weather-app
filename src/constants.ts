import type { City } from './types'

export const APPLICANT_NAME = 'Kemencei Vivien'

export const DEFAULT_CITY: City = {
  id: 3054643,
  name: 'Budapest',
  region: 'Budapest',
  country: 'Magyarország',
  latitude: 47.49835,
  longitude: 19.04045,
}

export const DAY_ABBREVIATIONS: Record<string, string> = {
  Hétfő: 'H',
  Kedd: 'K',
  Szerda: 'Sze',
  Csütörtök: 'Cs',
  Péntek: 'P',
  Szombat: 'Szo',
  Vasárnap: 'V',
}
