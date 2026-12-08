import { useQuery } from '@tanstack/react-query'

import { nftService } from '../services/nft-service'
import type { NFTFilters } from '../types/nft'

export const nftKeys = {
  all: ['nfts'] as const,

  lists: () => [...nftKeys.all, 'list'] as const,

  list: (filters: NFTFilters) => [...nftKeys.lists(), filters] as const,
}

export function useNfts(filters: NFTFilters) {
  return useQuery({
    queryKey: nftKeys.list(filters),

    queryFn: ({ signal }) => nftService.getAll(filters, signal),

    placeholderData: (previousData) => previousData,
  })
}
