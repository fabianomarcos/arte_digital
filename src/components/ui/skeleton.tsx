import { cn } from '@/app/lib/utils'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative isolate overflow-hidden rounded-md bg-surface-dark/70',
        'before:absolute before:inset-0 before:-translate-x-full',
        'before:animate-[shimmer_1.8s_infinite]',
        'before:bg-linear-to-r before:from-transparent',
        'before:via-white/10 before:to-transparent',
        className,
      )}
    />
  )
}
