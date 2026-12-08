import { useState } from 'react'

import { HeroBanner } from '../components/hero-banner'
import { NftSidebar } from '../components/sidebar/nft-sidebar'
import { NFTToolbar } from '../components/ntf-toolbar'
import { NFTGrid } from '../components/ntf-grid'

import type { MarketplaceFilters } from '../types/marketplace'
import { useNftCategories } from '../hooks/use-marketplace-filters'
import { useNftNetworks } from '../hooks/use-nft-networks'

export function HomePage() {
  const [filters, setFilters] = useState<MarketplaceFilters>({
    categories: [],
    minPrice: 0,
    maxPrice: 12.3,
    sort: 'recent',
    page: 1,
    limit: 12,
    networks: [],
  } as MarketplaceFilters)

  const categoriesQuery = useNftCategories()
  const networksQuery = useNftNetworks()

  function updateFilters(changes: Partial<MarketplaceFilters>) {
    setFilters((current) => ({
      ...current,
      ...changes,
      page: 1,
    }))
  }

  function clearFilters() {
    setFilters({
      categories: [],
      minPrice: 0,
      maxPrice: 12.3,
      sort: 'recent',
      page: 1,
      limit: 12,
      networks: [],
    })
  }

  return (
    <>
      <HeroBanner />

      <section
        aria-label="Explorar NFTs"
        className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]"
      >
        <div className="min-w-0">
          {categoriesQuery.isPending || networksQuery.isPending ? (
            <p role="status" className="text-sm text-fg-muted">
              Carregando filtros...
            </p>
          ) : categoriesQuery.isError || networksQuery.isError ? (
            <div role="alert" className="space-y-2">
              <p className="text-sm text-fg-muted">
                Não foi possível carregar os filtros.
              </p>

              <button
                type="button"
                onClick={() => {
                  void categoriesQuery.refetch()
                  void networksQuery.refetch()
                }}
                className="text-sm text-primary underline
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-ring"
              >
                Tentar novamente
              </button>
            </div>
          ) : (
            <NftSidebar
              filters={filters}
              categories={categoriesQuery.data}
              networks={networksQuery.data}
              availableMin={0}
              availableMax={12.3}
              onCategoriesChange={(categories) => updateFilters({ categories })}
              onNetworksChange={(networks) => updateFilters({ networks })}
              onPriceApply={(minPrice, maxPrice) =>
                updateFilters({ minPrice, maxPrice })
              }
              onClear={clearFilters}
            />
          )}
        </div>

        <div className="min-w-0 space-y-6">
          <NFTToolbar />
          <NFTGrid />
        </div>
      </section>
    </>
  )
}
