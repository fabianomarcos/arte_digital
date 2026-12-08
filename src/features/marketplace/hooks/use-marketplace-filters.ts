import { useQuery } from '@tanstack/react-query'
import { marketplaceService } from '../services/marketplace-service'

export function useNftCategories() {
  return useQuery({
    queryKey: ['marketplace', 'categories'],
    queryFn: ({ signal }) => marketplaceService.getCategories(signal),
    staleTime: 5 * 60 * 1000,
  })
}
