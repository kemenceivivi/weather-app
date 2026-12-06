type ChartPlaceholderProps = {
  message: string
}

export function ChartPlaceholder({ message }: ChartPlaceholderProps) {
  return (
    <div className="flex h-52 items-center justify-center rounded-3xl border-2 border-white/90 text-xs lg:h-80">
      {message}
    </div>
  )
}
