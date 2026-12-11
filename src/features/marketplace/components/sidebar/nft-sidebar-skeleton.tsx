import { Skeleton } from '@/components/ui/skeleton'

export function NftSidebarSkeleton() {
  return (
    <div aria-hidden="true">
      {/* Mobile */}
      <div className="mb-4 lg:hidden">
        <Skeleton className="h-12 w-full rounded-md" />
      </div>

      {/* Desktop */}
      <aside className="hidden space-y-8 rounded-md border border-border/60 bg-card p-4 lg:block">
        {/* Categorias */}
        <section className="space-y-4">
          <Skeleton className="h-5 w-28" />

          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton className="size-4 rounded-sm" />
              <Skeleton className="h-4 w-28" />
            </div>
          ))}
        </section>

        <div className="border-t border-border/60" />

        {/* Preço */}
        <section className="space-y-4">
          <Skeleton className="h-5 w-32" />

          <Skeleton className="h-2 w-full rounded-full" />

          <div className="flex justify-between gap-3">
            <Skeleton className="h-10 w-1/2" />
            <Skeleton className="h-10 w-1/2" />
          </div>

          <Skeleton className="h-10 w-full" />
        </section>

        <div className="border-t border-border/60" />

        {/* Redes */}
        <section className="space-y-4">
          <Skeleton className="h-5 w-24" />

          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton className="size-4 rounded-sm" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </section>

        {/* NFT em destaque */}
        <section className="space-y-3">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="aspect-square w-full rounded-lg" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-9 w-full" />
        </section>
      </aside>
    </div>
  )
}
