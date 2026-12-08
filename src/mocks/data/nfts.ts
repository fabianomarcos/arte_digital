import type { NFT } from '@/features/nft-catalog/types/nft'
import image from '@/assets/images/monkey_1.png'

export interface FeaturedNFT extends NFT {
  badge: string
}

export const nftsMock: NFT[] = [
  {
    id: 'nft-001',
    name: 'Cosmic Guardian',
    description: 'Uma edição especial da coleção Cosmic Apes.',
    image: image,
    price: 1.29,
    badge: 'Oferta limitada',
    currency: 'ETH',
    creator: {
      id: 'creator-001',
      name: 'Crypto Artist',
      avatar: '/images/avatars/creator.png',
    },
    collection: {
      id: 'collection-001',
      name: 'Cosmic Apes',
    },
    category: 'collectibles',
    network: 'Ethereum',
    isFavorite: false,
    createdAt: '2026-12-01T10:00:00Z',
  },
]

export const featuredNftMock: FeaturedNFT = {
  ...nftsMock[0],
  badge: 'Oferta limitada',
}
