import { Skeleton } from '@/components/ui/skeleton'

export function NftTabsSkeleton() {
  return (
    <section
      aria-label="Carregando detalhes e avaliações do NFT"
      aria-busy="true"
      className="w-full space-y-4"
    >
      <span className="sr-only">Carregando conteúdo das abas...</span>

      {/* Cabeçalho das abas */}
      <div
        aria-hidden="true"
        className="flex flex-wrap gap-8 border-b border-border"
      >
        <div className="border-b-2 border-primary pb-2">
          <Skeleton className="h-5 w-32" />
        </div>

        <div className="border-b-2 border-transparent pb-2">
          <Skeleton className="h-5 w-64" />
        </div>
      </div>

      {/* Conteúdo da aba de detalhes */}
      <div aria-hidden="true" className="space-y-6">
        {/* Descrição */}
        <div className="space-y-3 pb-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>

        {/* Rede */}
        <div className="space-y-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-4 w-4/5" />
        </div>

        {/* Contrato */}
        <div className="space-y-2">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        {/* Direitos autorais */}
        <div className="space-y-2">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        {/* Atributos */}
        <div className="space-y-3">
          <Skeleton className="h-5 w-24" />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="space-y-2 rounded-md border border-border bg-card p-3"
              >
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
