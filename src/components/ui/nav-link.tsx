import { Link, type LinkProps } from '@tanstack/react-router'
import { cn } from '@/app/lib/utils'

type NavLinkProps = LinkProps & {
  children: React.ReactNode
  className?: string
  disableActive?: boolean
}

export function NavLink({
  children,
  className,
  disableActive = false,
  ...props
}: NavLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        'relative py-2 text-sm font-medium transition-colors',
        'after:absolute after:bottom-0 after:left-0',
        'after:h-0.5 after:w-full after:origin-left',
        'after:bg-primary-hover after:transition-transform',
        'hover:text-primary-hover',
        className,
      )}
      activeProps={
        disableActive
          ? { className: 'text-fg-muted after:scale-x-0' }
          : { className: 'text-primary-hover after:scale-x-100' }
      }
      inactiveProps={{
        className: 'text-fg-muted after:scale-x-0',
      }}
    >
      {children}
    </Link>
  )
}
