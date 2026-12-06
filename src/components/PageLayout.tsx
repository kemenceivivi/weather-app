import type { ReactNode } from 'react'
import { APPLICANT_NAME } from '../constants'
import type { WeatherScene } from '../weatherConditions'
import { WeatherBackground } from './weatherBackground/WeatherBackground'

type PageLayoutProps = {
  scene: WeatherScene
  isDay: boolean
  children: ReactNode
}

export function PageLayout({ scene, isDay, children }: PageLayoutProps) {
  return (
    <div className="relative isolate flex min-h-svh flex-col px-9 pt-12 pb-4 font-light text-white lg:pt-24 lg:pb-10">
      <WeatherBackground scene={scene} isDay={isDay} />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-16 lg:grid lg:max-w-[54rem] lg:grid-cols-[1fr_36rem] lg:items-start lg:gap-0">
        {children}
      </main>

      <footer className="mt-10 text-center text-xs">{APPLICANT_NAME}</footer>
    </div>
  )
}
