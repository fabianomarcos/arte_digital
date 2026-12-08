import { useNfts } from '../hooks/use-nfts'
import type { MarketplaceFilters } from '@/features/marketplace/types/marketplace'

interface NftCatalogProps {
  filters: MarketplaceFilters
}

export function NftCatalog({ filters }: NftCatalogProps) {
  const { data, isPending, isError, error, refetch } = useNfts(filters)

  if (isPending) {
    return (
      <p role="status" className="text-sm text-fg-muted">
        Carregando NFTs...
      </p>
    )
  }

  if (isError) {
    return (
      <div role="alert" className="space-y-3">
        <p className="text-sm text-fg-muted">
          Erro ao carregar NFTs: {error.message}
        </p>

        <button
          type="button"
          onClick={() => void refetch()}
          className="text-sm text-primary underline
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-ring"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  if (!data.items.length) {
    return <p className="text-sm text-fg-muted">Nenhum NFT encontrado.</p>
  }

  return (
    <section aria-labelledby="nft-catalog-title">
      <div className="mb-6 flex items-center justify-between">
        <h2 id="nft-catalog-title" className="text-2xl font-semibold text-fg">
          Explorar NFTs
        </h2>

        <span className="text-sm text-fg-muted" aria-live="polite">
          {data.total} resultados
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.items.map((nft) => (
          <article
            key={nft.id}
            className="overflow-hidden rounded-lg border border-border bg-bg-secondary"
          >
            <img
              src={nft.image}
              alt={nft.name}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />

            <div className="space-y-3 p-4">
              <div>
                <h3 className="font-semibold text-fg">{nft.name}</h3>

                <p className="text-sm text-fg-muted">{nft.collection.name}</p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-fg-muted">
                  {nft.creator.name}
                </span>

                <strong className="text-primary-hover">
                  {nft.price} {nft.currency}
                </strong>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
