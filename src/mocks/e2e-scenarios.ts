import { http, HttpResponse } from 'msw'

export function createE2EHandlers(scenario: string | null) {
  if (scenario !== 'nft-error-recovery') {
    return []
  }

  let attempts = 0

  return [
    http.get('/api/nfts', async () => {
      attempts++

      if (attempts <= 2) {
        return HttpResponse.json(
          { message: 'Erro interno do servidor' },
          { status: 500 },
        )
      }

      return HttpResponse.json({
        items: [],
        total: 0,
        page: 1,
        limit: 9,
        totalPages: 0,
      })
    }),
  ]
}
