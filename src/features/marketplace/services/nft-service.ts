import axios from 'axios'

import type { CategoryOption, NetworkOption } from '../types/marketplace'

const api = axios.create({
  baseURL: '/api',
  timeout: 10_000,
})

export const marketplaceService = {
  async getCategories(signal?: AbortSignal): Promise<CategoryOption[]> {
    const { data } = await api.get<CategoryOption[]>('/nft-categories', {
      signal,
    })

    return data
  },

  async getNetworks(signal?: AbortSignal): Promise<NetworkOption[]> {
    const { data } = await api.get<NetworkOption[]>('/nft-networks', { signal })

    return data
  },
}
