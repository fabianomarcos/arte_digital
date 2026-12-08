import { http, HttpResponse } from 'msw'

import { nftCategories, nftNetworks } from '../data/marketplace-filters'

export const marketplaceHandlers = [
  http.get('/api/nft-categories', () => {
    return HttpResponse.json(nftCategories)
  }),

  http.get('/api/nft-networks', () => {
    return HttpResponse.json(nftNetworks)
  }),
]
