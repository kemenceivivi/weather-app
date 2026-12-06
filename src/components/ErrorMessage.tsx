import { CloudOff, RotateCw } from 'lucide-react'

type ErrorMessageProps = {
  title: string
  description: string
  onRetry: () => void
  isRetrying: boolean
}

export function ErrorMessage({ title, description, onRetry, isRetrying }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex w-full max-w-sm flex-col items-center rounded-3xl border border-red-200/60 bg-red-500/25 px-6 py-7 text-center shadow-lg shadow-red-950/20 backdrop-blur-sm lg:col-span-2"
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-red-500 shadow-md shadow-red-950/30">
        <CloudOff className="size-6" aria-hidden />
      </span>
      <p className="mt-4 text-lg font-medium">{title}</p>
      <p className="mt-1 text-sm text-white/85">{description}</p>
      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-red-600 shadow-sm transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-wait disabled:opacity-80"
      >
        <RotateCw className={`size-4 ${isRetrying ? 'animate-spin' : ''}`} aria-hidden />
        {isRetrying ? 'Újrapróbálás...' : 'Újrapróbálás'}
      </button>
    </div>
  )
}
