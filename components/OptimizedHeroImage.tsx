import Image from 'next/image'

export const OptimizedHeroImage = () => {
  return (
    <div className="relative w-full overflow-visible h-[62vh] max-h-[760px] min-h-[440px] lg:h-[76vh]">
      <div className="absolute inset-0">
          {/* Radial gradient glow - positioned right and lower */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 35% 55% at 58% 55%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 35%, rgba(255,255,255,0.03) 60%, transparent 80%)',
            }}
          />

          {/* Image - fixed position, no responsive changes */}
          <Image
            src="/hero-athlete.png"
            alt="Athlete"
            fill
            priority
            quality={80}
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 50vw, 48vw"
            className="object-cover object-[82%_10%]"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.6) 75%, rgba(0,0,0,0) 100%)',
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.6) 75%, rgba(0,0,0,0) 100%)'
            }}
          />
      </div>
    </div>
  )
}

