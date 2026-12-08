import type {
  NFTCategory,
  NFTNetwork,
  NFTSort,
} from '@/features/marketplace/types/marketplace'

export interface NFT {
  id: string
  name: string
  description: string
  image: string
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
