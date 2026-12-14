import { http, HttpResponse } from 'msw'

export type E2EScenario = 'nft-error-recovery' | 'nft-empty'

export function createE2EHandlers(scenario: E2EScenario | null) {
  if (scenario === 'nft-empty') {
    return [
      http.get('/api/nfts', () => {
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

  if (scenario === 'nft-error-recovery') {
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

  return []
}
