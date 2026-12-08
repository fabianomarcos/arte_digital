export const NFT_CATEGORIES = [
  'digital-art',
  'photography',
  'music',
  '3d-art',
  'collectibles',
  'generative',
  'games',
  'subscriptions',
  'utility',
] as const

export interface FilterOption<T extends string = string> {
  id: T
  name: string
  count: number
}

export type NFTCategory = (typeof NFT_CATEGORIES)[number]

export const NFT_NETWORKS = ['ethereum', 'polygon', 'solana'] as const

export type NFTNetwork = (typeof NFT_NETWORKS)[number]

export interface MarketplaceFilters {
  categories: NFTCategory[]
  networks: NFTNetwork[]
  minPrice: number | null
  maxPrice: number | null
  sort: 'recent' | 'oldest' | 'price-asc' | 'price-desc' | 'trending'
  page: number
  limit: number
}

export type CategoryOption = FilterOption<NFTCategory>
export type NetworkOption = FilterOption<NFTNetwork>
