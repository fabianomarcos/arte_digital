import type { NFT, NFTCatalogTab } from '@/features/nft-catalog/types/nft'

export function sortNftsByTab(nfts: NFT[], tab: NFTCatalogTab): NFT[] {
  const items = [...nfts]

  switch (tab) {
    case 'newest':
      return items.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )

    case 'trending':
      return items.sort((a, b) => (b.reviewsCount ?? 0) - (a.reviewsCount ?? 0))

    case 'all':
    default:
      return items
  }
}
