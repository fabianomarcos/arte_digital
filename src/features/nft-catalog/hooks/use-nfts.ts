import { useQuery } from '@tanstack/react-query'

import { nftService } from '../services/nft-service'
import type { MarketplaceFilters } from '@/features/marketplace/types/marketplace'

export const nftKeys = {
  all: ['nfts'] as const,

  lists: () => [...nftKeys.all, 'list'] as const,

  list: (filters: MarketplaceFilters) => [...nftKeys.lists(), filters] as const,
}

export function useNfts(filters: MarketplaceFilters) {
  return useQuery({
    queryKey: nftKeys.list(filters),

    queryFn: ({ signal }) => nftService.getAll(filters, signal),

    placeholderData: (previousData) => previousData,
  })
}
