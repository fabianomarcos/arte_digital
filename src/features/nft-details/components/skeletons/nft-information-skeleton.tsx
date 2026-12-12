import { Skeleton } from '@/components/ui/skeleton'

export function NftInformationSkeleton() {
  return (
    <section
      aria-label="Carregando informações do NFT"
      aria-busy="true"
      className="w-full space-y-2"
    >
      <span className="sr-only">Carregando informações do NFT...</span>

      {/* Título e preço */}
      <header className="space-y-2">
        <Skeleton className="h-9 w-3/4 sm:h-10" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-7 w-32 sm:h-8" />

          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-36" />
          </div>
        </div>

        <div className="border-b border-border/70" />
      </header>

      {/* Descrição */}
      <div className="space-y-2">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-2/3" />
      </div>

      {/* Edição */}
      <div className="space-y-2">
        <Skeleton className="h-5 w-20" />

        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-7 w-16 rounded-full" />
          <Skeleton className="h-7 w-28 rounded-full" />
          <Skeleton className="h-7 w-20 rounded-full" />
        </div>
      </div>

      {/* Quantidade e ações */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="h-5 w-5" />
          <Skeleton className="size-9 rounded-full" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-10 w-32.5 rounded-md" />
          <Skeleton className="h-10 w-32.5 rounded-md" />
        </div>
      </div>

      {/* Informações adicionais */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>

      {/* Compartilhamento */}
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="size-5 rounded-sm" />
        <Skeleton className="size-5 rounded-sm" />
        <Skeleton className="size-5 rounded-sm" />
      </div>
    </section>
  )
}
