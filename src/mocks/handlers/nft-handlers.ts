import { nftFixtures } from '@/features/nft-catalog/mocks/nft-fixtures'
import { http, HttpResponse, delay } from 'msw'
import { featuredNftMock, nftsMock } from '../data/nfts'
import type { NFTCatalogTab } from '@/features/nft-catalog/types/nft'

function parseArrayParam(params: URLSearchParams, key: string): string[] {
  const values = [...params.getAll(key), ...params.getAll(`${key}[]`)]

  return values.flatMap((value) => {
    try {
      const parsed: unknown = JSON.parse(value)

      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string')
      }

      if (typeof parsed === 'string') {
        return [parsed]
      }

      return []
    } catch {
      return [value]
    }
  })
}

export const nftHandlers = [
  http.get('/api/nfts', async ({ request }) => {
    await delay(2500)

    const url = new URL(request.url)
    const params = url.searchParams

    function parseTab(value: string | null): NFTCatalogTab {
      const validTabs: NFTCatalogTab[] = ['all', 'newest', 'trending']

      return validTabs.includes(value as NFTCatalogTab)
        ? (value as NFTCatalogTab)
        : 'trending'
    }

    const categories = parseArrayParam(params, 'categories')
    const networks = parseArrayParam(params, 'networks')

    const minPrice = Number(params.get('minPrice') ?? 0)
    const maxPriceParam = params.get('maxPrice')
    const maxPrice = maxPriceParam !== null ? Number(maxPriceParam) : Infinity

    const tab = parseTab(params.get('tab'))
    const sort = params.get('sort') ?? 'recent'
    const page = Math.max(1, Number(params.get('page') ?? 1))
    const limit = Math.max(1, Number(params.get('limit') ?? 9))

    let filteredNfts = [...nftFixtures]

    if (categories.length > 0) {
      filteredNfts = filteredNfts.filter((nft) =>
        categories.includes(nft.category),
      )
    }

    if (networks.length > 0) {
      filteredNfts = filteredNfts.filter((nft) =>
        networks.includes(nft.network),
      )
    }

    filteredNfts = filteredNfts.filter(
      (nft) => nft.price >= minPrice && nft.price <= maxPrice,
    )

    if (tab === 'newest') {
      filteredNfts.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
    } else if (tab === 'trending') {
      filteredNfts.sort((a, b) => (b.reviewsCount ?? 0) - (a.reviewsCount ?? 0))
    } else {
      switch (sort) {
        case 'recent':
          filteredNfts.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          )
          break

        case 'oldest':
          filteredNfts.sort(
            (a, b) =>
              new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
          )
          break

        case 'price-asc':
          filteredNfts.sort((a, b) => a.price - b.price)
          break

        case 'price-desc':
          filteredNfts.sort((a, b) => b.price - a.price)
          break

        case 'trending':
          filteredNfts.sort(
            (a, b) => (b.reviewsCount ?? 0) - (a.reviewsCount ?? 0),
          )
          break
      }
    }

    const total = filteredNfts.length
    const totalPages = Math.ceil(total / limit)

    const startIndex = (page - 1) * limit
    const items = filteredNfts.slice(startIndex, startIndex + limit)

    return HttpResponse.json({
      items,
      total,
      page,
      limit,
      totalPages,
    })
  }),

  http.get('/api/nfts/featured', async () => {
    await delay(2000)

    return HttpResponse.json(featuredNftMock)
  }),

  http.get('/api/nfts/:id', async ({ params }) => {
    await delay(2000)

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
