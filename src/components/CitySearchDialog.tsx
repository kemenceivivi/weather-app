import { MapPin, Search, X } from 'lucide-react'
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

  function clearQuery() {
    setQuery('')
    inputRef.current?.focus()
  }

  function renderResults() {
    if (!isEnabled) {
      return <p className="px-3 py-2 text-sm text-white/70">Írj be legalább 2 karaktert.</p>
    }
    if (isError) {
      return <p className="px-3 py-2 text-sm text-red-200">Nem sikerült a keresés. Próbáld újra!</p>
    }
    if (!cities) {
      return <p className="px-3 py-2 text-sm text-white/70">Keresés...</p>
    }
    if (cities.length === 0) {
      return <p className="px-3 py-2 text-sm text-white/70">Nincs találat.</p>
    }

    return (
      <ul className={`flex flex-col gap-1 transition-opacity ${isFetching ? 'opacity-60' : ''}`}>
        {cities.map((city) => (
          <li key={city.id}>
            <button
              type="button"
              onClick={() => handleSelect(city)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left outline-none hover:bg-white/10 focus-visible:bg-white/15 focus-visible:ring-1 focus-visible:ring-white/40"
            >
              <MapPin className="size-4 shrink-0 text-white/60" aria-hidden />
              <span>
                <span className="block">{city.name}</span>
                <span className="block text-sm text-white/65">
                  {[city.region, city.country].filter(Boolean).join(', ')}
                </span>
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
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-white/20 bg-slate-900/55 text-white shadow-2xl shadow-black/30 backdrop-blur-2xl backdrop:bg-slate-950/40 backdrop:backdrop-blur-sm open:animate-dialog-in motion-reduce:open:animate-none"
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Város kiválasztása</h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Bezárás"
            className="cursor-pointer rounded-full p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white/60"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/60" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Város keresése..."
            aria-label="Város keresése"
            className="w-full rounded-xl border border-white/25 bg-white/10 py-2.5 pr-10 pl-10 text-white outline-none placeholder:text-white/50 focus:border-white/60 focus:ring-2 focus:ring-white/20 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={clearQuery}
              aria-label="Keresés törlése"
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="mt-4 -mr-2 max-h-72 overflow-y-auto pr-2 [scrollbar-color:rgba(255,255,255,0.3)_transparent] [scrollbar-width:thin]">
          {renderResults()}
        </div>
      </div>
    </dialog>
  )
}
