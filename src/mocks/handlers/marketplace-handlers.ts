import { delay, http, HttpResponse } from 'msw'

import { nftCategories, nftNetworks } from '../data/marketplace-filters'

export const marketplaceHandlers = [
  http.get('/api/nft-categories', async () => {
    await delay(2000)
    return HttpResponse.json(nftCategories)
  }),

  http.get('/api/nft-networks', async () => {
    await delay(2000)
    return HttpResponse.json(nftNetworks)
  }),
]
