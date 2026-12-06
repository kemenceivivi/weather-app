import { ChartCard } from './ChartCard'

type ChartPlaceholderProps = {
  message: string
}

export function ChartPlaceholder({ message }: ChartPlaceholderProps) {
  return (
    <ChartCard className="items-center justify-center text-xs">
      <p>{message}</p>
    </ChartCard>
  )
}
