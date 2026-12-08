import { http, HttpResponse } from 'msw'
import { nftFixtures } from '@/features/nft-catalog/mocks/nft-fixtures'
import { featuredNftMock } from '../data/nfts'

export const nftHandlers = [
  http.get('/api/nfts', ({ request }) => {
    const url = new URL(request.url)

    const search = url.searchParams.get('search')?.toLowerCase()
    const category = url.searchParams.get('category')

    const page = Number(url.searchParams.get('page') || 1)
    const limit = Number(url.searchParams.get('limit') || 9)

    let items = [...nftFixtures]

    if (search) {
      items = items.filter((nft) => nft.name.toLowerCase().includes(search))
    }

    if (category) {
      items = items.filter((nft) => nft.category === category)
    }

    const total = items.length
    const totalPages = Math.ceil(total / limit)

    const paginatedItems = items.slice((page - 1) * limit, page * limit)

    return HttpResponse.json({
      items: paginatedItems,
      total,
      page,
      limit,
      totalPages,
    })
  }),

  http.get('/api/nfts/featured', () => {
    return HttpResponse.json(featuredNftMock)
  }),
]
