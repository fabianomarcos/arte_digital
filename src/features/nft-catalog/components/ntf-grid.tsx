import { Link, useSearch } from '@tanstack/react-router'

import { useNfts } from '@/features/nft-catalog/hooks/use-nfts'

import type { MarketplaceFilters } from '@/features/marketplace/types/marketplace'
import { NftPagination } from './ntf-pagination'
import { NftGridSkeleton } from './nft-grid-skeleton'

interface NFTGridProps {
  filters: MarketplaceFilters
  onPageChange: (page: number) => void
}

export function NFTGrid({ filters, onPageChange }: NFTGridProps) {
  const { data, isPending, isFetching, isError, isPlaceholderData, refetch } =
    useNfts(filters)

  const search = useSearch({ from: '/_marketplace' })

  if (isPending || isFetching) {
    return <NftGridSkeleton />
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
            <Link
              to="/marketplace/nft/$nftId"
              search={search}
              params={{ nftId: nft.id }}
              data-testid="nft-card-link"
              data-nft-id={nft.id}
              className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Ver detalhes de ${nft.name}`}
            >
              <img
                src={nft.image}
                alt={nft.name}
                loading="lazy"
                data-testid="nft-card-image"
                className="aspect-square w-full object-cover"
              />

              <div className="space-y-2 p-4">
                <h3
                  data-testid="nft-card-name"
                  className="font-semibold text-fg"
                >
                  {nft.name}
                </h3>

                <p className="text-sm text-fg-muted">{nft.collection.name}</p>

                <p
                  data-testid="nft-card-price"
                  className="text-sm font-semibold text-primary"
                >
                  {nft.price} {nft.currency}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <NftPagination
        page={data.page}
        totalPages={data.totalPages}
        onPageChange={onPageChange}
      />
    </section>
  )
}
