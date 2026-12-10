import { api } from '@/app/lib/axios'

import type { NFTFilters, NFTResponse, NFT } from '../types/nft'

export const nftService = {
  async getAll(
    filters: NFTFilters,
    signal?: AbortSignal,
  ): Promise<NFTResponse> {
    const { data } = await api.get<NFTResponse>('/nfts', {
      params: filters,
      signal,
    })

    return data
  },

  async getById(id: string, signal?: AbortSignal): Promise<NFT> {
    const { data } = await api.get<NFT>(`/nfts/${id}`, {
      signal,
    })

    return data
  },

  async getFeatured(signal?: AbortSignal): Promise<NFT> {
    const { data } = await api.get<NFT>('/nfts/featured', {
      signal,
    })

    return data
  },
}
