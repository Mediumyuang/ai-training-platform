'use client'

import { AnimatePresence, motion, type Transition } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

type RotatingTextProps = {
  words: string[]
  /** ms */
  intervalMs?: number
  className?: string
}

// Check for reduced motion preference
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Typed transition configs
const reducedTransition: Transition = { duration: 0.2 }
const fullTransition: Transition = { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }

export function RotatingText({
  words,
  intervalMs = 2200,
  className = '',
}: RotatingTextProps) {
  const safeWords = useMemo(() => (words.length ? words : ['Smarter']), [words])
  const [index, setIndex] = useState(0)
  const [isDocumentVisible, setIsDocumentVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Check reduced motion preference
  useEffect(() => {
    setReducedMotion(prefersReducedMotion())
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Track document visibility to pause when tab is hidden
  useEffect(() => {
    const handleVisibility = () => setIsDocumentVisible(!document.hidden)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  useEffect(() => {
    // Skip rotation if reduced motion or only one word
    if (safeWords.length <= 1 || reducedMotion) return
    // Pause when document is hidden
    if (!isDocumentVisible) return
    
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % safeWords.length)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs, safeWords.length, isDocumentVisible, reducedMotion])

  const current = safeWords[index] ?? safeWords[0]!

  return (
    <span className={`inline-flex align-baseline ${className}`}>
      <span className="relative inline-block h-[1.05em] overflow-hidden align-baseline">
        <AnimatePresence mode="wait">
          <motion.span
            key={current}
            initial={reducedMotion ? { opacity: 0 } : { y: '80%', opacity: 0, filter: 'blur(8px)' }}
            animate={reducedMotion ? { opacity: 1 } : { y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={reducedMotion ? { opacity: 0 } : { y: '-70%', opacity: 0, filter: 'blur(8px)' }}
            transition={reducedMotion ? reducedTransition : fullTransition}
            className="inline-block whitespace-nowrap"
          >
            {current}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  )
}


