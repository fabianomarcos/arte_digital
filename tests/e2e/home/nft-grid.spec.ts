import { test, expect } from '@playwright/test'

test.describe('Grid de NFTs na Home', () => {
  test.describe('Carregamentos', () => {
    test('deve exibir carregamento enquanto busca os NFTs', async ({
      page,
    }) => {
      await page.route('**/api/nfts**', async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 2000))
        await route.continue()
      })

      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const loading = page.getByRole('status', {
        name: 'Carregando NFTs',
      })

      await expect(loading).toBeVisible()

      await expect(loading).toBeHidden({ timeout: 15000 })

      await expect(
        page.getByRole('region', { name: 'Resultados dos NFTs' }),
      ).toBeVisible()
    })

    test('deve exibir mensagem quando nenhum NFT for encontrado', async ({
      page,
    }) => {
      await page.goto('/?categories=__categoria_inexistente__', {
        waitUntil: 'domcontentloaded',
      })

      await expect(page.getByText('Nenhum NFT encontrado')).toBeVisible({
        timeout: 15000,
      })

      await expect(
        page.getByText('Experimente alterar os filtros da pesquisa.'),
      ).toBeVisible()

      await expect(
        page.getByRole('region', {
          name: 'Resultados dos NFTs',
        }),
      ).not.toBeVisible()
    })

    test('deve permitir tentar novamente quando a consulta falhar', async ({
      page,
    }) => {
      await page.addInitScript(() => {
        sessionStorage.setItem('__E2E_SCENARIO__', 'nft-error-recovery')
      })

      await page.goto('/', {
        waitUntil: 'domcontentloaded',
      })

      const errorMessage = page.getByRole('alert')

      await expect(errorMessage).toContainText(
        'Não foi possível carregar os NFTs.',
        { timeout: 15000 },
      )

      await page
        .getByRole('button', {
          name: 'Tentar novamente',
        })
        .click()

      await expect(page.getByText('Nenhum NFT encontrado')).toBeVisible({
        timeout: 15000,
      })
    })

    test('deve exibir a seção de resultados dos NFTs', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const results = page.getByRole('region', {
        name: 'Resultados dos NFTs',
      })

      await expect(results).toBeVisible({ timeout: 15000 })
    })

    test('deve exibir um NFT com nome, imagem e preço', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const nftCard = page.locator('[data-testid="nft-card-link"]').first()

      await expect(nftCard).toBeVisible()

      const image = nftCard.getByTestId('nft-card-image')

      await expect(image).toBeVisible()

      await expect
        .poll(() =>
          image.evaluate((element) => {
            const img = element as HTMLImageElement
            return img.complete && img.naturalWidth > 0
          }),
        )
        .toBe(true)

      await expect(nftCard.getByTestId('nft-card-name')).not.toBeEmpty()
      await expect(nftCard.getByTestId('nft-card-price')).not.toBeEmpty()
    })

    test('deve direcionar para os detalhes do NFT ao clicar no card', async ({
      page,
    }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const nftCard = page.locator('[data-testid="nft-card-link"]').first()

      await expect(nftCard).toBeVisible()

      const nftId = await nftCard.getAttribute('data-nft-id')

      await nftCard.click()

      await expect(page).toHaveURL(
        new RegExp(`/marketplace/nft/${nftId}(\\?|$)`),
      )
    })

    test('deve recuperar os NFTs após limpar os filtros no estado vazio', async ({
      page,
    }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      await page.evaluate(() => {
        sessionStorage.setItem('__E2E_SCENARIO__', 'nft-empty')
      })

      await page.reload()

      await expect(page.getByText('Nenhum NFT encontrado')).toBeVisible({
        timeout: 20000,
      })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await sidebar
        .getByRole('button', {
          name: 'Limpar todos os filtros',
        })
        .click()

      await expect(page.getByText('Nenhum NFT encontrado')).not.toBeVisible()

      await expect(
        page.getByRole('region', { name: 'Resultados dos NFTs' }),
      ).toBeVisible({ timeout: 20000 })
    })
  })

  test.describe('Paginação', () => {
    test('deve exibir os controles de paginação', async ({ page }) => {
      await page.goto('/?tab=all&page=1', {
        waitUntil: 'domcontentloaded',
      })

      const pagination = page.getByRole('navigation', {
        name: 'Paginação do catálogo',
      })

      await expect(pagination).toBeVisible({ timeout: 15000 })

      for (const pageNumber of [1, 2, 3, 12]) {
        await expect(
          pagination.locator(
            `a[data-slot="pagination-link"]:text-is("${pageNumber}")`,
          ),
        ).toBeVisible()
      }

      await expect(pagination.locator('a[aria-current="page"]')).toHaveText('1')

      await expect(
        pagination.locator('a[aria-label="Ir para a próxima página"]'),
      ).toBeVisible()

      await expect(
        pagination.locator('a[aria-label="Ir para a página anterior"]'),
      ).toHaveCount(0)
    })

    test('deve navegar para a próxima página', async ({ page }) => {
      await page.goto('/?tab=all&page=1', {
        waitUntil: 'domcontentloaded',
      })

      const pagination = page.getByRole('navigation', {
        name: 'Paginação do catálogo',
      })

      await expect(pagination).toBeVisible({ timeout: 15000 })

      const nextPage = pagination.locator(
        'a[aria-label="Ir para a próxima página"]',
      )

      await expect(nextPage).toBeVisible()
      await expect(nextPage).toHaveAttribute('href', '?page=2')

      await nextPage.click()

      await expect(page).toHaveURL(/page=2/)

      await expect(pagination.locator('a[aria-current="page"]')).toHaveText('2')
    })

    test('deve preservar filtros e ordenação ao mudar de página', async ({
      page,
    }) => {
      await page.goto('/?tab=all&sort=price-asc&page=1', {
        waitUntil: 'domcontentloaded',
      })

      const pagination = page.getByRole('navigation', {
        name: 'Paginação do catálogo',
      })

      await expect(pagination).toBeVisible({ timeout: 15000 })

      const nextPage = pagination.locator(
        'a[aria-label="Ir para a próxima página"]',
      )

      await expect(nextPage).toBeVisible()
      await nextPage.click()

      await expect(page).toHaveURL(/page=2/)

      const url = new URL(page.url())

      expect(url.searchParams.get('tab')).toBe('all')
      expect(url.searchParams.get('sort')).toBe('price-asc')
      expect(url.searchParams.get('page')).toBe('2')
    })
  })
})
