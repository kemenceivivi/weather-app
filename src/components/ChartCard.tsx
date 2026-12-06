import type { ReactNode } from 'react'

type ChartCardProps = {
  children: ReactNode
  className?: string
}

export function ChartCard({ children, className = '' }: ChartCardProps) {
  return <figure className={`glass-card flex h-52 flex-col lg:h-80 ${className}`}>{children}</figure>
}
