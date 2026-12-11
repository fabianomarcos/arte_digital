import type {
  NFTCategory,
  NFTNetwork,
} from '@/features/marketplace/types/marketplace'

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
