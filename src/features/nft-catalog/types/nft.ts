export interface NFT {
  id: string
  name: string
  description: string
  image: string

  price: number
  currency: 'ETH' | 'MATIC' | 'SOL'

  creator: {
    id: string
    name: string
    avatar: string
  }

  collection: {
    id: string
    name: string
  }

  category: string
  isFavorite: boolean

  createdAt: string
}

export type NFTCategory =
  | 'digital-art'
  | 'photography'
  | 'music'
  | '3d-art'
  | 'collectibles'
  | 'generative'
  | 'games'
  | 'subscriptions'
  | 'utility'

export type NFTSort = 'recent' | 'newest' | 'trending'

export interface NFTFilters {
  categories: NFTCategory[]
  minPrice: number
  maxPrice: number
  sort: NFTSort
  page: number
  limit: number
}

export interface NFTResponse {
  items: NFT[]
  total: number
  page: number
  limit: number
  totalPages: number
}
