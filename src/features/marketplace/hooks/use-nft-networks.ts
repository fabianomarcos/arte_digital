import { useQuery } from '@tanstack/react-query'
import { marketplaceService } from '../services/nft-service'

export function useNftNetworks() {
  return useQuery({
    queryKey: ['marketplace', 'networks'],
    queryFn: ({ signal }) => marketplaceService.getNetworks(signal),
    staleTime: 5 * 60 * 1000,
  })
}
