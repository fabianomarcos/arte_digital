import type {
  NFTCategory,
  NFTNetwork,
  NFTSort,
} from '@/features/marketplace/types/marketplace'

export type NFTCatalogTab = 'all' | 'newest' | 'trending'

export interface NFTAttribute {
  traitType: string
  value: string
}

export interface NFTEdition {
  total: number
  available: number
}

export interface NFT {
  id: string
  name: string
  rating: number
  reviewsCount: number
  description: string
  image: string
  images?: string[]
  badge: string | null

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

  category: NFTCategory
  network: NFTNetwork
  isFavorite: boolean
  createdAt: string

  edition?: NFTEdition
  attributes?: NFTAttribute[]
  contractAddress?: string
  tokenId?: string
  royaltyPercentage?: number
}

export interface NFTFilters {
  categories: NFTCategory[]
  networks: NFTNetwork[]
  minPrice: number | null
  maxPrice: number | null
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

export interface NFT {
  id: string
  name: string
  description: string
  image: string
  price: number
  currency: 'ETH' | 'MATIC' | 'SOL'
  badge: string | null
  isFeatured?: boolean
  collection: {
    id: string
    name: string
  }
}
