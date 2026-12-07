import { api } from '@/app/lib/axios'

import type { NFTFilters, NFTResponse } from '../types/nft'

export const nftService = {
  async getAll(filters: NFTFilters = {}): Promise<NFTResponse> {
    const { data } = await api.get<NFTResponse>('/nfts', {
      params: filters,
    })

    return data
  },
}
