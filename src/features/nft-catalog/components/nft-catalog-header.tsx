import { ChevronDown } from 'lucide-react'
import type { NFTSort } from '../../marketplace/types/marketplace'
import type { NFTCatalogTab } from '../types/nft'

interface NFTCatalogHeaderProps {
  activeTab: NFTCatalogTab
  sort: NFTSort
  onTabChange: (tab: NFTCatalogTab) => void
  onSortChange: (sort: NFTSort) => void
}

const tabs = [
  { id: 'all', label: 'Todos os NFTs' },
  { id: 'newest', label: 'Novos lançamentos' },
  { id: 'trending', label: 'Em alta' },
] as const

const sortOptions: { value: NFTSort; label: string }[] = [
  { value: 'recent', label: 'Listados recentemente' },
  { value: 'oldest', label: 'Mais antigos' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'trending', label: 'Mais populares' },
]

export function NFTCatalogHeader({
  activeTab,
  sort,
  onTabChange,
  onSortChange,
}: NFTCatalogHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
      <nav aria-label="Categorias de exploração">
        <ul className="flex flex-wrap items-center gap-5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id

            return (
              <li key={tab.id} className="cursor-pointer">
                <button
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onTabChange(tab.id)}
                  className={`
                    border-b-2 pb-2 text-sm font-medium
                    transition-colors
                    focus-visible:outline-none focus-visible:ring-2
                    focus-visible:ring-ring
                    ${
                      active
                        ? 'border-primary text-primary'
                        : 'border-transparent text-fg hover:text-primary'
                    }
                  `}
                >
                  {tab.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <label htmlFor="nft-sort" className="shrink-0 text-sm text-fg">
          Ordenar por:
        </label>

        <div className="relative min-w-0">
          <select
            id="nft-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as NFTSort)}
            className="
              w-full appearance-none bg-transparent
              py-2 pr-7 text-sm text-fg
              outline-none cursor-pointer
              focus-visible:ring-2 focus-visible:ring-ring
            "
          >
            {sortOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-bg-secondary text-fg"
              >
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted"
          />
        </div>
      </div>
    </div>
  )
}
