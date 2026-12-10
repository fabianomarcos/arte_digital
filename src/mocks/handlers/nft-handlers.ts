import { http, HttpResponse } from 'msw'

import { nftsMock, featuredNftMock } from '../data/nfts'

export const nftHandlers = [
  http.get('/api/nfts', () => {
    return HttpResponse.json({
      items: nftsMock,
      total: nftsMock.length,
      page: 1,
      limit: 9,
      totalPages: 1,
    })
  }),

  http.get('/api/nfts/featured', () => {
    return HttpResponse.json(featuredNftMock)
  }),

  http.get('/api/nfts/:id', ({ params }) => {
    const nft = nftsMock.find((item) => item.id === params.id)

    if (!nft) {
      return HttpResponse.json(
        { message: 'NFT não encontrado.' },
        { status: 404 },
      )
    }

    return HttpResponse.json(nft)
  }),
]
