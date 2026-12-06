type StatusMessageProps = {
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}

export function StatusMessage({ message, action }: StatusMessageProps) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 text-center lg:col-span-2">
      <p>{message}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="cursor-pointer rounded-full border border-white px-4 py-1 text-sm hover:bg-white/20"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
