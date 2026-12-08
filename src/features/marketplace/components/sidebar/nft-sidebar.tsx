import { useState } from 'react'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'

import { CategoryFilter } from './category-filter'
import { NetworkFilter } from './network-filter'
import { PriceFilter } from './price-filter'

import type {
  FilterOption,
  MarketplaceFilters,
  NFTCategory,
  NFTNetwork,
} from '../../types/marketplace'
import { FeaturedNft } from './nft-featured-item'

interface NftSidebarProps {
  filters: MarketplaceFilters
  categories: FilterOption[]
  networks: FilterOption[]
  availableMin: number
  availableMax: number
  onCategoriesChange: (categories: NFTCategory[]) => void
  onNetworksChange: (networks: NFTNetwork[]) => void
  onPriceApply: (min: number | null, max: number | null) => void
  onClear: () => void
}

export function NftSidebar({
  filters,
  categories,
  networks,
  availableMin,
  availableMax,
  onCategoriesChange,
  onNetworksChange,
  onPriceApply,
  onClear,
}: NftSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const activeCount =
    filters.categories.length +
    filters.networks.length +
    Number(filters.minPrice !== null) +
    Number(filters.maxPrice !== null)

  const filterContent = (
    <div className="space-y-8">
      <CategoryFilter
        options={categories}
        selected={filters.categories}
        onChange={onCategoriesChange}
      />

      <div className="border-t border-border/60" />

      <PriceFilter
        key={`${filters.minPrice}-${filters.maxPrice}`}
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        availableMin={availableMin}
        availableMax={availableMax}
        onApply={onPriceApply}
      />

      <div className="border-t border-border/60" />

      <NetworkFilter
        options={networks}
        selected={filters.networks}
        onChange={onNetworksChange}
      />

      <FeaturedNft />

      {activeCount > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="w-full text-left text-xs font-medium pt-9
            text-primary transition-colors hover:text-primary-hover
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-ring"
        >
          Limpar todos os filtros
        </button>
      )}
    </div>
  )

  return (
    <>
      {/* Acesso aos filtros no mobile */}
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nft-filters"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex w-full items-center justify-between
            rounded-md border border-border bg-card px-4 py-3
            text-sm text-fg transition-colors
            hover:border-primary/50
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-ring"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal size={16} aria-hidden="true" />
            Filtros
            {activeCount > 0 && (
              <span
                className="rounded-full bg-primary px-2 py-0.5
                text-xs text-primary-foreground"
              >
                {activeCount}
              </span>
            )}
          </span>

          <ChevronDown
            size={16}
            aria-hidden="true"
            className={
              mobileOpen
                ? 'rotate-180 transition-transform'
                : 'transition-transform'
            }
          />
        </button>

        {mobileOpen && (
          <div
            id="mobile-nft-filters"
            className="mt-3 rounded-md border border-border
              bg-card p-4"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-semibold text-fg">Filtrar NFTs</h2>

              <button
                type="button"
                aria-label="Fechar filtros"
                onClick={() => setMobileOpen(false)}
                className="rounded p-1 text-fg-muted
                  hover:text-fg focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {filterContent}
          </div>
        )}
      </div>

      {/* Sidebar desktop */}
      <aside
        aria-label="Filtros do catálogo"
        className="hidden rounded-md border border-border/60
          bg-card p-4 lg:block"
      >
        {filterContent}
      </aside>
    </>
  )
}
