import { useQuery } from '@tanstack/react-query'

import { nftService } from '../services/nft-service'
import { nftKeys } from './nft-keys'

export function useNftById(id: string) {
  return useQuery({
    queryKey: nftKeys.detail(id),

    queryFn: ({ signal }) => nftService.getById(id, signal),

    enabled: Boolean(id),

    staleTime: 60 * 1000,
  })
}
