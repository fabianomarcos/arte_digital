import { useQuery } from '@tanstack/react-query'

import { marketplaceService } from '../services/marketplace-service'
import { marketplaceKeys } from './use-nft-categories'

export function useNftNetworks() {
  return useQuery({
    queryKey: marketplaceKeys.networks(),
    queryFn: ({ signal }) => marketplaceService.getNetworks(signal),
    staleTime: 5 * 60 * 1000,
  })
}
