import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

const results = [
  { id: 1, name: 'Budapest', region: 'Budapest', country: 'Magyarország' },
  { id: 2, name: 'Budaörs', region: 'Pest', country: 'Magyarország' },
  { id: 3, name: 'Budakeszi', region: 'Pest', country: 'Magyarország' },
]

type CitySearchDialogProps = {
  open: boolean
  onClose: () => void
}

export function CitySearchDialog({ open, onClose }: CitySearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white text-slate-800 shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Város kiválasztása</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Bezárás"
            className="cursor-pointer rounded-full p-1 text-slate-500 hover:bg-slate-100"
          >
            <X className="size-5" />
          </button>
        </div>

        <input
          type="search"
          placeholder="Város keresése..."
          className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />

        <ul className="mt-4 max-h-72 divide-y divide-slate-100 overflow-y-auto">
          {results.map((city) => (
            <li key={city.id}>
              <button
                type="button"
                onClick={onClose}
                className="w-full cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-sky-50"
              >
                <span className="block">{city.name}</span>
                <span className="block text-sm text-slate-500">
                  {city.region}, {city.country}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
