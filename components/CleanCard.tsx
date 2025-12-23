import { ReactNode } from 'react'

interface CleanCardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'subtle'
}

export const CleanCard = ({
  children,
  className = '',
  variant = 'default',
}: CleanCardProps) => {
  const bgOpacity = variant === 'subtle' ? 'bg-white/[0.008]' : 'bg-white/[0.015]'
  
  const shadowStyle = variant === 'subtle'
    ? '0 0 0 1px rgba(255,255,255,0.02), 0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)'
    : '0 0 0 1px rgba(255,255,255,0.03), 0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)'

  return (
    <div
      className={`relative rounded-2xl ${bgOpacity} backdrop-blur-xl overflow-hidden ${className}`}
      style={{ boxShadow: shadowStyle }}
    >
      {children}
    </div>
  )
}

