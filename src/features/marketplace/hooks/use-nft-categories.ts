import { useQuery } from '@tanstack/react-query'

import { marketplaceService } from '../services/marketplace-service'

export const marketplaceKeys = {
  all: ['marketplace'] as const,
  categories: () => [...marketplaceKeys.all, 'categories'] as const,
  networks: () => [...marketplaceKeys.all, 'networks'] as const,
}

export function useNftCategories() {
  return useQuery({
    queryKey: marketplaceKeys.categories(),
    queryFn: ({ signal }) => marketplaceService.getCategories(signal),
    staleTime: 5 * 60 * 1000,
  })
}
