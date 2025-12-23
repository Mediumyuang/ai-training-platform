import { ReactNode } from 'react'
import { GradualBlur } from './GradualBlur'
import { GradualBlurSection } from './GradualBlurSection'
import { AmbientGlow } from './AmbientGlow'

interface ContentSectionProps {
  id?: string
  title: string
  subtitle: string
  children: ReactNode
  showGlow?: boolean
  glowPosition?: 'top' | 'center' | 'bottom' | 'top-right'
  glowSize?: { width: number; height: number }
  className?: string
}

export const ContentSection = ({
  id,
  title,
  subtitle,
  children,
  showGlow = false,
  glowPosition = 'top',
  glowSize,
  className = '',
}: ContentSectionProps) => {
  return (
    <section
      id={id}
      className={`relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 md:py-28 lg:py-32 ${className}`}
    >
      {showGlow && (
        <AmbientGlow
          position={glowPosition}
          size={glowSize}
          opacity={glowPosition === 'top-right' ? 0.08 : 0.1}
        />
      )}

      <GradualBlur
        text={title}
        className="text-center font-serif text-[28px] sm:text-[32px] md:text-[44px] lg:text-[56px] text-white/90 font-normal tracking-[-0.01em]"
        delay={0.1}
      />

      <GradualBlurSection delay={0.3}>
        <p className="mt-4 sm:mt-6 md:mt-8 mx-auto max-w-[680px] text-center text-white/55 text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed px-2">
          {subtitle}
        </p>
      </GradualBlurSection>

      {children}
    </section>
  )
}




