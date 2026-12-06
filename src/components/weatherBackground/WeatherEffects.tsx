import { RAIN_PARTICLES, SNOW_PARTICLES } from './particles'

export function Fog() {
  return (
    <>
      <div className="absolute top-[20%] -inset-x-1/4 h-32 animate-drift bg-white/25 blur-2xl [animation-duration:40s] motion-reduce:animate-none" />
      <div className="absolute top-[50%] -inset-x-1/4 h-40 animate-drift bg-white/20 blur-3xl [animation-direction:alternate-reverse] [animation-duration:55s] motion-reduce:animate-none" />
      <div className="absolute top-[78%] -inset-x-1/4 h-36 animate-drift bg-white/30 blur-2xl [animation-duration:48s] motion-reduce:animate-none" />
    </>
  )
}

export function Rain({ count }: { count: number }) {
  return (
    <div className="motion-reduce:hidden">
      {RAIN_PARTICLES.slice(0, count).map((drop, index) => (
        <span
          key={index}
          className="absolute top-0 h-14 w-px animate-rain bg-linear-to-b from-transparent to-white/45"
          style={{
            left: `${drop.position * 1.25}%`,
            animationDuration: `${0.55 + drop.variation * 0.4}s`,
            animationDelay: `-${drop.delay * 2}s`,
          }}
        />
      ))}
    </div>
  )
}

export function Snow() {
  return (
    <div className="motion-reduce:hidden">
      {SNOW_PARTICLES.map((flake, index) => (
        <span
          key={index}
          className="absolute top-0 animate-snow rounded-full bg-white/80"
          style={{
            left: `${flake.position}%`,
            width: `${3 + flake.variation * 4}px`,
            height: `${3 + flake.variation * 4}px`,
            animationDuration: `${8 + flake.variation * 8}s`,
            animationDelay: `-${flake.delay * 16}s`,
          }}
        />
      ))}
    </div>
  )
}

export function Lightning() {
  return <div className="absolute inset-0 animate-flash bg-white opacity-0 motion-reduce:hidden" />
}
