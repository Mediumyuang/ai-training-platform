interface AmbientGlowProps {
  position?: 'top' | 'center' | 'bottom' | 'top-left' | 'top-right'
  size?: { width: number; height: number }
  opacity?: number
  color?: string
}

export const AmbientGlow = ({
  position = 'center',
  size = { width: 600, height: 300 },
  opacity = 0.1,
  color = 'rgba(255,255,255,0.3)',
}: AmbientGlowProps) => {
  const positionClasses = {
    top: 'top-0 left-1/2 -translate-x-1/2',
    center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    bottom: 'bottom-0 left-1/2 -translate-x-1/2',
    'top-left': 'top-0 left-0',
    'top-right': 'top-1/3 right-0',
  }

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${positionClasses[position]} blur-3xl`}
      style={{
        width: `${size.width}px`,
        height: `${size.height}px`,
        opacity,
        backgroundImage: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
    />
  )
}




