import { useNavigate, useSearch } from '@tanstack/react-router'

import { NftSidebar } from './sidebar/nft-sidebar'
import { NFTCatalogHeader } from '@/features/nft-catalog/components/nft-catalog-header'
import { NFTGrid } from '@/features/nft-catalog/components/ntf-grid'

import { DEFAULT_FILTERS, type MarketplaceFilters } from '../types/marketplace'

import { useNftCategories } from '../hooks/use-marketplace-filters'
import { useNftNetworks } from '../hooks/use-nft-networks'

export function NftCatalogSection({
  from,
}: {
  from: '/_marketplace' | '/_marketplace/marketplace'
}) {
  const categoriesQuery = useNftCategories()
  const networksQuery = useNftNetworks()

  const filters = useSearch({
    from,
  })

  const navigate = useNavigate({
    from: '/',
  })

  function changePage(page: number) {
    void navigate({
      search: (previous) => ({
        ...previous,
        page,
      }),
    })
  }

  function updateFilters(changes: Partial<MarketplaceFilters>) {
    void navigate({
      search: (previous) => ({
        ...previous,
        ...changes,
        page: 1,
      }),
    })
  }

  function clearFilters() {
    void navigate({
      search: (previous) => ({
        ...previous,
        ...DEFAULT_FILTERS,
      }),
    })
  }

  const isLoading = categoriesQuery.isPending || networksQuery.isPending

  const hasError = categoriesQuery.isError || networksQuery.isError

  function retryFilters() {
    void categoriesQuery.refetch()
    void networksQuery.refetch()
  }

  return (
    <section
      aria-label="Explorar NFTs"
      className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]"
    >
      <div className="min-w-0">
        {isLoading ? (
          <p role="status" className="text-sm text-fg-muted">
            Carregando filtros...
          </p>
        ) : hasError ? (
          <div role="alert" className="space-y-2">
            <p className="text-sm text-fg-muted">
              Não foi possível carregar os filtros.
            </p>

            <button
              type="button"
              onClick={retryFilters}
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
            categories={categoriesQuery.data ?? []}
            networks={networksQuery.data ?? []}
            availableMin={DEFAULT_FILTERS.minPrice as number}
            availableMax={DEFAULT_FILTERS.maxPrice as number}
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
        <NFTCatalogHeader
          activeTab={filters.sort === 'trending' ? 'trending' : 'all'}
          sort={filters.sort}
          onTabChange={(tab) => {
            updateFilters({
              sort: tab === 'trending' ? 'trending' : 'recent',
            })
          }}
          onSortChange={(sort) => updateFilters({ sort })}
        />

        <NFTGrid filters={filters} onPageChange={changePage} />
      </div>
    </section>
  )
}
