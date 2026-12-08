import { api } from '@/app/lib/axios'

import type { NFTFilters, NFTResponse } from '../types/nft'
import type { NetworkOption } from '@/features/marketplace/types/marketplace'

export const nftService = {
  async getAll(filters: NFTFilters = {} as NFTFilters): Promise<NFTResponse> {
    const { data } = await api.get<NFTResponse>('/nfts', {
      params: filters,
    })

    return data
  },

  async getNetworks(signal?: AbortSignal): Promise<NetworkOption[]> {
    const { data } = await api.get<NetworkOption[]>('/nft-networks', { signal })

    return data
  },
}
