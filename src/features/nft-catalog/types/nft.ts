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

export interface NFTFilters {
  search?: string
  category?: string
  page?: number
  limit?: number
}

export interface NFTResponse {
  items: NFT[]
  total: number
  page: number
  limit: number
  totalPages: number
}
