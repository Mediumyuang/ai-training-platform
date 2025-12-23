'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

interface GradualBlurSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export const GradualBlurSection = ({
  children,
  className = '',
  delay = 0,
}: GradualBlurSectionProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const shouldReduceMotion = useReducedMotion()

  // Simplified animation for reduced motion
  const initialState = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, filter: 'blur(10px)', y: 20 }
  
  const animateState = shouldReduceMotion
    ? { opacity: 1 }
    : isInView
      ? { opacity: 1, filter: 'blur(0px)', y: 0 }
      : { opacity: 0, filter: 'blur(10px)', y: 20 }

  return (
    <motion.div
      ref={ref}
      initial={initialState}
      animate={animateState}
      transition={{
        duration: shouldReduceMotion ? 0.3 : 0.8,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      style={{ willChange: isInView ? 'auto' : 'opacity, transform, filter' }}
    >
      {children}
    </motion.div>
  )
}

