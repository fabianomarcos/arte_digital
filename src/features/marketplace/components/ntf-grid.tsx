import { useNfts } from '@/features/nft-catalog/hooks/use-nfts'

import type { MarketplaceFilters } from '../types/marketplace'

interface NFTGridProps {
  filters: MarketplaceFilters
  onPageChange: (page: number) => void
}

export function NFTGrid({ filters, onPageChange }: NFTGridProps) {
  const { data, isPending, isError, isPlaceholderData, refetch } =
    useNfts(filters)

  if (isPending) {
    return (
      <div role="status" className="py-12 text-center text-fg-muted">
        Carregando NFTs...
      </div>
    )
  }

  if (isError) {
    return (
      <div role="alert" className="space-y-3 py-12 text-center">
        <p className="text-fg-muted">Não foi possível carregar os NFTs.</p>

        <button
          type="button"
          onClick={() => void refetch()}
          className="text-sm text-primary underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  if (!data || data.items.length === 0) {
    return (
      <div className="rounded-lg border border-border/60 bg-card py-12 text-center">
        <p className="font-semibold text-fg">Nenhum NFT encontrado</p>
        <p className="mt-2 text-sm text-fg-muted">
          Experimente alterar os filtros da pesquisa.
        </p>
      </div>
    )
  }

  return (
    <section aria-label="Resultados dos NFTs" aria-busy={isPlaceholderData}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {data.items.map((nft) => (
          <article
            key={nft.id}
            className="overflow-hidden rounded-lg border border-border/60 bg-card"
          >
            <img
              src={nft.image}
              alt={nft.name}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />

            <div className="space-y-2 p-4">
              <h3 className="font-semibold text-fg">{nft.name}</h3>

              <p className="text-sm text-fg-muted">{nft.collection.name}</p>

              <p className="text-sm font-semibold text-primary">
                {nft.price} {nft.currency}
              </p>
            </div>
          </article>
        ))}
      </div>

      <nav
        aria-label="Paginação dos NFTs"
        className="mt-8 flex items-center justify-between gap-4"
      >
        <button
          type="button"
          disabled={filters.page <= 1}
          onClick={() => onPageChange(filters.page - 1)}
          className="rounded-md border border-border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Anterior
        </button>

        <span className="text-sm text-fg-secondary" aria-live="polite">
          Página {data.page} de {data.totalPages}
        </span>

        <button
          type="button"
          disabled={filters.page >= data.totalPages}
          onClick={() => onPageChange(filters.page + 1)}
          className="rounded-md border border-border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Próxima
        </button>
      </nav>
    </section>
  )
}
