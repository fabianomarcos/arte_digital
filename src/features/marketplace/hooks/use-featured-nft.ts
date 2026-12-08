import { useQuery } from '@tanstack/react-query'

import { nftService } from '../../nft-catalog/services/nft-service'

export function useFeaturedNft() {
  return useQuery({
    queryKey: ['nfts', 'featured'],
    queryFn: ({ signal }) => nftService.getFeatured(signal),
    staleTime: 5 * 60 * 1000,
  })
}
