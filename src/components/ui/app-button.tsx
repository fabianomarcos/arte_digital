import { cn } from '@/app/lib/utils'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

interface AppButtonProps {
  children: ReactNode
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  disabled?: boolean
  loading?: boolean
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export function AppButton({
  children,
  icon,
  iconPosition = 'left',
  variant = 'default',
  size = 'default',
  disabled = false,
  loading = false,
  className,
  onClick,
  type = 'button',
}: AppButtonProps) {
  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      disabled={disabled || loading}
      onClick={onClick}
      className={cn(
        'gap-2 cursor-pointer bg-primary px-3 py-2 text-xs font-semibold text-color-link transition-colors hover:bg-opacity-80 sm:px-4 sm:text-sm',
        'hover:bg-primary-hover',
        className,
      )}
    >
      {loading ? (
        <span className="animate-spin">⏳</span>
      ) : (
        iconPosition === 'left' && icon
      )}

      {children}

      {iconPosition === 'right' && icon && !loading && icon}
    </Button>
  )
}
