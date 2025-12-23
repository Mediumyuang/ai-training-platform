'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'

interface MagnetProps {
  children: React.ReactNode
}

export const Magnet = ({ children }: MagnetProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const shouldReduceMotion = useReducedMotion()

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    // Skip magnet effect for reduced motion
    if (shouldReduceMotion) return
    
    const { clientX, clientY } = e
    const rect = ref.current?.getBoundingClientRect()
    
    if (!rect) return

    const x = (clientX - (rect.left + rect.width / 2)) / 15
    const y = (clientY - (rect.top + rect.height / 2)) / 15
    
    setPosition({ x, y })
  }

  const resetPosition = () => {
    setPosition({ x: 0, y: 0 })
  }

  // For reduced motion, just render children without animation
  if (shouldReduceMotion) {
    return <div ref={ref}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={resetPosition}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  )
}

