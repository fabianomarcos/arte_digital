import { cn } from '@/app/lib/utils'
import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'

interface LinkButtonProps {
  to: string
  children: ReactNode
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  className?: string
}

export function LinkButton({
  to,
  children,
  icon,
  iconPosition = 'left',
  className,
}: LinkButtonProps) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md',
        'bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground',
        'transition-colors hover:bg-primary-hover',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        className,
      )}
    >
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </Link>
  )
}
