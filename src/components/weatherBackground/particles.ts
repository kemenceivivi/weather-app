export function createParticles(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    position: (index * 61) % 100,
    delay: ((index * 37) % 100) / 100,
    variation: ((index * 23) % 100) / 100,
  }))
}

export const RAIN_PARTICLES = createParticles(90)

export const SNOW_PARTICLES = createParticles(50)

export const STAR_PARTICLES = createParticles(80).map((star, index) => ({
  ...star,
  top: ((index * index * 17 + index * 29) % 100) * 0.65,
}))
