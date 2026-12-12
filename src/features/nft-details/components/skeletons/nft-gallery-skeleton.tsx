import { Skeleton } from '@/components/ui/skeleton'

export function NftGallerySkeleton() {
  const thumbnailCount = 4

  return (
    <section
      aria-label="Carregando galeria do NFT"
      aria-busy="true"
      className="
        mx-auto grid w-full max-h-[444px]
        grid-cols-[clamp(64px,20%,100px)_minmax(0,444px)]
        items-stretch gap-1 sm:gap-4
      "
    >
      {/* Miniaturas */}
      <div
        aria-hidden="true"
        className="
          grid h-full min-h-0
          grid-rows-[repeat(4,minmax(0,1fr))]
          gap-2 sm:gap-3
        "
      >
        {Array.from({ length: thumbnailCount }).map((_, index) => (
          <Skeleton
            key={index}
            className="aspect-square min-h-0 w-full rounded-md"
          />
        ))}
      </div>

      {/* Imagem principal */}
      <div
        className="
          flex aspect-square max-h-[444px] w-full max-w-[444px]
          min-w-0 items-center justify-center
          overflow-hidden rounded-lg border border-border/60
          bg-card p-2
        "
      >
        <Skeleton className="h-full w-full max-h-[404px] max-w-[404px] rounded-md" />
      </div>

      <span className="sr-only">Carregando imagens do NFT...</span>
    </section>
  )
}
