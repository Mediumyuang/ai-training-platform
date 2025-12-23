import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) => {
  const baseClasses =
    'rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-xl text-white/80 tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-white/[0.06] hover:border-white/15 transition-all'

  const sizeClasses = {
    sm: 'px-5 py-2.5 text-[13px]',
    md: 'px-7 py-3.5 text-[14px]',
    lg: 'px-9 py-4 text-[15px]',
  }

  const variantClasses = {
    primary: '',
    secondary: 'bg-white/[0.02] border-white/8',
  }

  const widthClass = fullWidth ? 'w-full' : ''

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}




