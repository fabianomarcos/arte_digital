import { Skeleton } from '@/components/ui/skeleton'

interface MoreFromCollectionSkeletonProps {
  items?: number
}

export function MoreFromCollectionSkeleton({
  items = 5,
}: MoreFromCollectionSkeletonProps) {
  return (
    <section
      aria-label="Carregando NFTs da coleção"
      aria-busy="true"
      className="space-y-6"
    >
      <span className="sr-only">Carregando outros NFTs desta coleção...</span>

      {/* Título e navegação */}
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-6 w-48" />

        <div className="flex gap-2">
          <Skeleton className="size-9 rounded-md" />
          <Skeleton className="size-9 rounded-md" />
        </div>
      </div>

      {/* Cards do carrossel */}
      <div
        aria-hidden="true"
        className="flex snap-x snap-mandatory gap-5 overflow-hidden pb-3"
      >
        {Array.from({ length: items }).map((_, index) => (
          <article
            key={index}
            className="
              w-[48%] shrink-0 snap-start
              sm:w-[31%] lg:w-[23%] xl:w-[18.5%]
            "
          >
            <Skeleton className="aspect-square w-full rounded-lg" />

            <div className="mt-3 space-y-2">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-2/5" />
            </div>
          </article>
        ))}
      </div>

      {/* Indicadores */}
      <div aria-hidden="true" className="flex justify-center gap-2">
        {Array.from({ length: items }).map((_, index) => (
          <Skeleton key={index} className="size-2.5 rounded-full" />
        ))}
      </div>
    </section>
  )
}
