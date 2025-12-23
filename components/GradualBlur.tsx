'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

interface GradualBlurProps {
  text: string
  className?: string
  delay?: number
  duration?: number
}

export const GradualBlur = ({
  text,
  className = '',
  delay = 0,
  duration = 1,
}: GradualBlurProps) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const shouldReduceMotion = useReducedMotion()

  const words = text.split(' ')

  // For reduced motion, animate all words at once without blur
  if (shouldReduceMotion) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={className}
      >
        {text}
      </motion.div>
    )
  }

  return (
    <div ref={ref} className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={
            isInView
              ? { opacity: 1, filter: 'blur(0px)' }
              : { opacity: 0, filter: 'blur(10px)' }
          }
          transition={{
            duration: duration,
            delay: delay + index * 0.04,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </div>
  )
}

