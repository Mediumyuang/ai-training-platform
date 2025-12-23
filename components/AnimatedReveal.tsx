'use client'

import { motion, type MotionProps, useReducedMotion } from 'framer-motion'
import type { PropsWithChildren } from 'react'

type AnimatedRevealProps = PropsWithChildren<{
  className?: string
  delay?: number
  duration?: number
  y?: number
  blurPx?: number
  once?: boolean
}>

export function AnimatedReveal({
  children,
  className,
  delay = 0,
  duration = 0.7,
  y = 0,
  blurPx = 10,
  once = true,
}: AnimatedRevealProps) {
  const shouldReduceMotion = useReducedMotion()

  // Simplified animation for reduced motion
  const motionProps: MotionProps = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once, amount: 0.2 },
        transition: { duration: 0.3 },
      }
    : {
        initial: { opacity: 0, y, filter: `blur(${blurPx}px)` },
        whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once, amount: 0.2 },
        transition: { duration, delay, ease: [0.16, 1, 0.3, 1] },
      }

  return (
    <motion.div {...motionProps} className={className}>
      {children}
    </motion.div>
  )
}


