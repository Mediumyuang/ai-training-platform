interface SimpleTransitionProps {
  position?: 'top' | 'bottom'
  intensity?: 'subtle' | 'medium' | 'strong'
}

export const SimpleTransition = ({
  position = 'bottom',
  intensity = 'medium',
}: SimpleTransitionProps) => {
  const heights = {
    subtle: 'h-32',
    medium: 'h-48',
    strong: 'h-64',
  }

  const gradients = {
    top: {
      subtle: 'linear-gradient(to bottom, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.4) 40%, transparent 80%)',
      medium: 'linear-gradient(to bottom, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 35%, rgba(10,10,10,0.3) 60%, transparent 85%)',
      strong: 'linear-gradient(to bottom, rgba(10,10,10,1) 0%, rgba(10,10,10,0.75) 30%, rgba(10,10,10,0.4) 55%, rgba(10,10,10,0.15) 75%, transparent 90%)',
    },
    bottom: {
      subtle: 'linear-gradient(to top, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.4) 40%, transparent 80%)',
      medium: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 35%, rgba(10,10,10,0.3) 60%, transparent 85%)',
      strong: 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.75) 30%, rgba(10,10,10,0.4) 55%, rgba(10,10,10,0.15) 75%, transparent 90%)',
    },
  }

  const isBottom = position === 'bottom'

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 ${
        isBottom ? 'bottom-0' : 'top-0'
      } ${heights[intensity]} z-20`}
      style={{
        backgroundImage: gradients[position][intensity],
      }}
    />
  )
}

