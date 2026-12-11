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
        'gap-2 cursor-pointer p-4 text-bg text-sm font-medium rounded-md bg-primary uppercase transition-colors',
        'hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
        variant === 'outline' &&
          '!bg-bg !text-primary border !border-primary normal-case hover:opacity-80',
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
