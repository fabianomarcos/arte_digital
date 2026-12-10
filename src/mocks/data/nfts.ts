import type { NFT } from '@/features/nft-catalog/types/nft'
import { nftFixtures } from '@/features/nft-catalog/mocks/nft-fixtures'

export interface FeaturedNFT extends NFT {
  badge: string
}

export const nftsMock: NFT[] = nftFixtures

export const featuredNftMock: FeaturedNFT = {
  ...nftsMock[0],
  badge: 'Oferta limitada',
}
