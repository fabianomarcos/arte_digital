import { useQuery } from '@tanstack/react-query'

import { nftService } from '../services/nft-service'
import { nftKeys } from './nft-keys'
import type { MarketplaceFilters } from '@/features/marketplace/types/marketplace'

export function useNftsByCollection(collectionId?: string) {
  const filters: MarketplaceFilters = {
    categories: [],
    networks: [],
    minPrice: null,
    maxPrice: null,
    sort: 'recent',
    page: 1,
    limit: 15,
    collectionId,
    tab: 'all',
  }

  return useQuery({
    queryKey: [...nftKeys.all, 'collection', collectionId],
    queryFn: ({ signal }) => nftService.getAll(filters, signal),
    enabled: Boolean(collectionId),
  })
}
