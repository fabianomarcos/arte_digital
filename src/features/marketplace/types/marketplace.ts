export interface FilterOption {
  id: string
  name: string
  count: number
}

export type NFTCategory = string

export type NFTNetwork = string

export type NFTSort =
  'recent' | 'oldest' | 'price-asc' | 'price-desc' | 'trending'

export interface MarketplaceFilters {
  categories: NFTCategory[]
  networks: NFTNetwork[]
  minPrice: number | null
  maxPrice: number | null
  sort: NFTSort
  page: number
  limit: number
}

export type CategoryOption = FilterOption
export type NetworkOption = FilterOption
