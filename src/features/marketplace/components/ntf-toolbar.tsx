import type { NFTSort } from '../types/marketplace'

interface NFTToolbarProps {
  sort: NFTSort
  onSortChange: (sort: NFTSort) => void
}

export function NFTToolbar({ sort, onSortChange }: NFTToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border/60 bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="text-lg font-bold text-fg">Explorar NFTs</h2>

      <div className="flex items-center gap-3">
        <label htmlFor="nft-sort" className="text-sm text-fg-secondary">
          Ordenar por
        </label>

        <select
          id="nft-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as NFTSort)}
          className="min-h-10 rounded-md border border-border bg-background px-3 text-sm text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="recent">Mais recentes</option>
          <option value="oldest">Mais antigos</option>
          <option value="price-asc">Menor preço</option>
          <option value="price-desc">Maior preço</option>
          <option value="trending">Em alta</option>
        </select>
      </div>
    </div>
  )
}
