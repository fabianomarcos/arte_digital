import { api } from '@/app/lib/axios'

import type { CategoryOption, NetworkOption } from '../types/marketplace'

export const marketplaceService = {
  async getCategories(signal?: AbortSignal): Promise<CategoryOption[]> {
    const { data } = await api.get<CategoryOption[]>('/nft-categories', {
      signal,
    })

    return data
  },

  async getNetworks(signal?: AbortSignal): Promise<NetworkOption[]> {
    const { data } = await api.get<NetworkOption[]>('/nft-networks', {
      signal,
    })

    return data
  },
}
