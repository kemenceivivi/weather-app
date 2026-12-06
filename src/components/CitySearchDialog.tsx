import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useCitySearch } from '../hooks/useCitySearch'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import type { City } from '../types'

type CitySearchDialogProps = {
  open: boolean
  onClose: () => void
  onSelect: (city: City) => void
}

export function CitySearchDialog({ open, onClose, onSelect }: CitySearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 300)
  const { data: cities, isEnabled, isFetching, isError } = useCitySearch(debouncedQuery)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      inputRef.current?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleClose() {
    setQuery('')
    onClose()
  }

  function handleSelect(city: City) {
    onSelect(city)
    handleClose()
  }

  function renderResults() {
    if (!isEnabled) {
      return <p className="px-3 py-2 text-sm text-slate-500">Írj be legalább 2 karaktert.</p>
    }
    if (isError) {
      return <p className="px-3 py-2 text-sm text-red-600">Nem sikerült a keresés. Próbáld újra!</p>
    }
    if (!cities) {
      return <p className="px-3 py-2 text-sm text-slate-500">Keresés...</p>
    }
    if (cities.length === 0) {
      return <p className="px-3 py-2 text-sm text-slate-500">Nincs találat.</p>
    }

    return (
      <ul className={`divide-y divide-slate-100 ${isFetching ? 'opacity-60' : ''}`}>
        {cities.map((city) => (
          <li key={city.id}>
            <button
              type="button"
              onClick={() => handleSelect(city)}
              className="w-full cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-sky-50"
            >
              <span className="block">{city.name}</span>
              <span className="block text-sm text-slate-500">
                {[city.region, city.country].filter(Boolean).join(', ')}
              </span>
            </button>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(event) => event.target === event.currentTarget && handleClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white text-slate-800 shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Város kiválasztása</h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Bezárás"
            className="cursor-pointer rounded-full p-1 text-slate-500 hover:bg-slate-100"
          >
            <X className="size-5" />
          </button>
        </div>

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Város keresése..."
          className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />

        <div className="mt-4 max-h-72 overflow-y-auto">{renderResults()}</div>
      </div>
    </dialog>
  )
}
