type ChartPlaceholderProps = {
  message: string
}

export function ChartPlaceholder({ message }: ChartPlaceholderProps) {
  return (
    <div className="flex h-52 items-center justify-center rounded-3xl border border-white/60 bg-white/10 text-xs shadow-lg shadow-black/5 backdrop-blur-sm lg:h-80">
      {message}
    </div>
  )
}
