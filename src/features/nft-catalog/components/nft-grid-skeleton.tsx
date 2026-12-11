import { Skeleton } from '@/components/ui/skeleton'

interface NftGridSkeletonProps {
  count?: number
}

export function NftGridSkeleton({ count = 9 }: NftGridSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Carregando NFTs"
      aria-busy="true"
      className="space-y-8"
    >
      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
      >
        {Array.from({ length: count }).map((_, index) => (
          <article
            key={index}
            className="overflow-hidden rounded-lg border border-border/60 bg-card"
          >
            {/* Imagem */}
            <Skeleton className="aspect-square w-full rounded-none" />

            {/* Informações */}
            <div className="space-y-3 p-4">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-5 w-1/3" />
            </div>
          </article>
        ))}
      </div>

      {/* Paginação */}
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-2"
      >
        <Skeleton className="size-9 rounded-md" />
        <Skeleton className="size-9 rounded-md" />
        <Skeleton className="size-9 rounded-md" />
        <Skeleton className="size-9 rounded-md" />
        <Skeleton className="size-9 rounded-md" />
      </div>

      <span className="sr-only">Carregando resultados dos NFTs...</span>
    </div>
  )
}
