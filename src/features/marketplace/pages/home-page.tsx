import { useNavigate, useSearch } from '@tanstack/react-router'

import { HeroBanner } from '../components/hero-banner'
import { NftSidebar } from '../components/sidebar/nft-sidebar'
import { NFTToolbar } from '../components/ntf-toolbar'
import { PromoBanners } from '../components/promo-banners'
import { NFTCatalogHeader } from '../../nft-catalog/components/nft-catalog-header'
import { NFTGrid } from '@/features/nft-catalog/components/ntf-grid'

import type { MarketplaceFilters } from '../types/marketplace'

import { useNftCategories } from '../hooks/use-marketplace-filters'
import { useNftNetworks } from '../hooks/use-nft-networks'

const DEFAULT_FILTERS: MarketplaceFilters = {
  categories: [],
  networks: [],
  minPrice: 0,
  maxPrice: 12.3,
  sort: 'recent',
  page: 1,
  limit: 9,
}

export function HomePage() {
  const filters = useSearch({
    from: '/_marketplace/',
  })

  const navigate = useNavigate({
    from: '/',
  })

  const categoriesQuery = useNftCategories()
  const networksQuery = useNftNetworks()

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
                sort:
                  tab === 'trending'
                    ? 'trending'
                    : tab === 'newest'
                      ? 'recent'
                      : 'recent',
              })
            }}
            onSortChange={(sort) => updateFilters({ sort })}
          />

          <NFTGrid
            filters={filters}
            onPageChange={(page) => {
              void navigate({
                search: (previous) => ({
                  ...previous,
                  page,
                }),
              })
            }}
          />
        </div>
      </section>

      <div className="py-16">
        <PromoBanners />
      </div>
    </>
  )
}
