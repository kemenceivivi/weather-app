import { STAR_PARTICLES } from './particles'
import { CLOUD_PUFFS, type CloudCover, type HorizonVariant } from './scenes'

export function Stars({ count }: { count: number }) {
  return STAR_PARTICLES.slice(0, count).map((star, index) => (
    <span
      key={index}
      className="absolute animate-twinkle rounded-full bg-white motion-reduce:animate-none"
      style={{
        top: `${star.top}%`,
        left: `${star.position}%`,
        width: `${1 + star.variation * 2}px`,
        height: `${1 + star.variation * 2}px`,
        animationDuration: `${2 + star.variation * 3}s`,
        animationDelay: `-${star.delay * 5}s`,
      }}
    />
  ))
}

export function Moon() {
  return (
    <div className="absolute bottom-[24vh] left-[12%] size-12 rounded-full bg-[#f5f1e3] shadow-[0_0_50px_18px_rgba(210,222,255,0.3)] lg:bottom-[36vh] lg:size-14" />
  )
}

export function Horizon({ variant }: { variant: HorizonVariant }) {
  return (
    <>
      <div className={`absolute inset-0 ${variant === 'soft' ? 'opacity-50' : ''}`}>
        <div className="absolute inset-0 animate-glow bg-[radial-gradient(ellipse_at_88%_100%,rgba(255,183,107,0.7),rgba(255,214,153,0.25)_30%,transparent_60%)] motion-reduce:animate-none" />
      </div>
      {variant === 'sunset' && (
        <div className="absolute right-[9%] bottom-[11vh] size-14 rounded-full bg-[#fff4d6] shadow-[0_0_60px_30px_rgba(255,200,120,0.55)] lg:bottom-[17vh] lg:size-16" />
      )}
    </>
  )
}

export function Clouds({ cover, tone = 'bg-white' }: { cover: CloudCover; tone?: string }) {
  return CLOUD_PUFFS[cover].map((puff, index) => (
    <div
      key={index}
      className="absolute animate-float motion-reduce:animate-none"
      style={{ top: puff.top, left: puff.left, opacity: puff.opacity, animationDuration: `${puff.duration}s` }}
    >
      <div className="relative h-20 w-56 origin-top-left blur-[6px]" style={{ transform: `scale(${puff.scale})` }}>
        <span className={`absolute bottom-0 left-0 h-10 w-56 rounded-full ${tone}`} />
        <span className={`absolute bottom-3 left-10 size-16 rounded-full ${tone}`} />
        <span className={`absolute bottom-2 left-24 size-20 rounded-full ${tone}`} />
        <span className={`absolute bottom-1 left-40 size-12 rounded-full ${tone}`} />
      </div>
    </div>
  ))
}
