import { test, expect } from '@playwright/test'

test.describe('Filtros do Marketplace', () => {
  test('deve combinar categoria, rede e faixa de preço', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })

    const sidebar = page.getByRole('complementary', {
      name: 'Filtros do catálogo',
    })

    await expect(sidebar).toBeVisible({ timeout: 15000 })

    await sidebar
      .getByRole('checkbox', {
        name: 'Arte digital',
      })
      .check()

    await sidebar
      .getByRole('checkbox', {
        name: 'Ethereum',
      })
      .check()

    await sidebar
      .getByRole('spinbutton', {
        name: 'Mínimo (ETH)',
      })
      .fill('1')

    await sidebar
      .getByRole('spinbutton', {
        name: 'Máximo (ETH)',
      })
      .fill('4')

    await sidebar
      .getByRole('button', {
        name: 'Aplicar',
      })
      .click()

    await expect
      .poll(() => {
        const url = new URL(page.url())

        return {
          categories: url.searchParams.get('categories'),
          networks: url.searchParams.get('networks'),
          minPrice: url.searchParams.get('minPrice'),
          maxPrice: url.searchParams.get('maxPrice'),
        }
      })
      .toEqual({
        categories: JSON.stringify(['digital-art']),
        networks: JSON.stringify(['ethereum']),
        minPrice: '1',
        maxPrice: '4',
      })
  })

  test.describe('Estados dos filtros', () => {
    test('deve limpar todos os filtros selecionados', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar
        .getByRole('checkbox', {
          name: 'Arte digital',
        })
        .check()

      await sidebar
        .getByRole('checkbox', {
          name: 'Ethereum',
        })
        .check()

      await sidebar
        .getByRole('spinbutton', {
          name: 'Mínimo (ETH)',
        })
        .fill('1')

      await sidebar
        .getByRole('spinbutton', {
          name: 'Máximo (ETH)',
        })
        .fill('4')

      await sidebar
        .getByRole('button', {
          name: 'Aplicar',
        })
        .click()

      await sidebar
        .getByRole('button', {
          name: 'Limpar todos os filtros',
        })
        .click()

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: url.searchParams.get('categories'),
            networks: url.searchParams.get('networks'),
            minPrice: url.searchParams.get('minPrice'),
            maxPrice: url.searchParams.get('maxPrice'),
          }
        })
        .toEqual({
          categories: JSON.stringify([]),
          networks: JSON.stringify([]),
          minPrice: '0',
          maxPrice: '12.3',
        })

      await expect(
        sidebar.getByRole('checkbox', { name: 'Arte digital' }),
      ).not.toBeChecked()

      await expect(
        sidebar.getByRole('checkbox', { name: 'Ethereum' }),
      ).not.toBeChecked()
    })

    test('deve preservar os filtros após recarregar a página', async ({
      page,
    }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar
        .getByRole('checkbox', {
          name: 'Arte digital',
        })
        .check()

      await sidebar
        .getByRole('checkbox', {
          name: 'Ethereum',
        })
        .check()

      await sidebar
        .getByRole('spinbutton', {
          name: 'Mínimo (ETH)',
        })
        .fill('1')

      await sidebar
        .getByRole('spinbutton', {
          name: 'Máximo (ETH)',
        })
        .fill('4')

      await sidebar
        .getByRole('button', {
          name: 'Aplicar',
        })
        .click()

      await page.reload({ waitUntil: 'domcontentloaded' })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await expect(
        sidebar.getByRole('checkbox', { name: 'Arte digital' }),
      ).toBeChecked()

      await expect(
        sidebar.getByRole('checkbox', { name: 'Ethereum' }),
      ).toBeChecked()

      await expect(
        sidebar.getByRole('spinbutton', { name: 'Mínimo (ETH)' }),
      ).toHaveValue('1')

      await expect(
        sidebar.getByRole('spinbutton', { name: 'Máximo (ETH)' }),
      ).toHaveValue('4')
    })

    test('deve preservar os filtros ao mudar de página', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.getAll('categories[]').includes('digital-art') &&
          url.searchParams.getAll('networks[]').includes('ethereum')
        )
      })

      await sidebar.getByRole('checkbox', { name: 'Ethereum' }).check()

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.totalPages).toBeGreaterThan(1)

      await expect(
        page.getByRole('region', { name: 'Resultados dos NFTs' }),
      ).toBeVisible({ timeout: 20000 })

      const pagination = page.getByRole('navigation', {
        name: 'Paginação do catálogo',
      })

      const nextPage = pagination.locator(
        'a[aria-label="Ir para a próxima página"]',
      )

      await expect(nextPage).toBeVisible()

      await nextPage.click()

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: url.searchParams.get('categories'),
            networks: url.searchParams.get('networks'),
            page: url.searchParams.get('page'),
          }
        })
        .toEqual({
          categories: JSON.stringify(['digital-art']),
          networks: JSON.stringify(['ethereum']),
          page: '2',
        })
    })

    test('deve voltar para a primeira página ao aplicar um filtro', async ({
      page,
    }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await expect(
        page.getByRole('region', { name: 'Resultados dos NFTs' }),
      ).toBeVisible({ timeout: 20000 })

      const pagination = page.getByRole('navigation', {
        name: 'Paginação do catálogo',
      })

      const nextPage = pagination.locator(
        'a[aria-label="Ir para a próxima página"]',
      )

      await expect(nextPage).toBeVisible()
      await nextPage.click()

      await expect
        .poll(() => new URL(page.url()).searchParams.get('page'))
        .toBe('2')

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.getAll('categories[]').includes('digital-art') &&
          url.searchParams.get('page') === '1'
        )
      })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()
      expect(data.page).toBe(1)

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: url.searchParams.get('categories'),
            page: url.searchParams.get('page'),
          }
        })
        .toEqual({
          categories: JSON.stringify(['digital-art']),
          page: '1',
        })
    })

    test('deve preservar os filtros ao trocar de aba', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      await sidebar.getByRole('checkbox', { name: 'Ethereum' }).check()

      const newestTab = page.getByRole('button', {
        name: 'Novos lançamentos',
      })

      await newestTab.click()

      await expect(newestTab).toHaveAttribute('aria-current', 'page')

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: url.searchParams.get('categories'),
            networks: url.searchParams.get('networks'),
            tab: url.searchParams.get('tab'),
          }
        })
        .toEqual({
          categories: JSON.stringify(['digital-art']),
          networks: JSON.stringify(['ethereum']),
          tab: 'newest',
        })
    })

    test('deve manter os filtros na API ao trocar para novos lançamentos', async ({
      page,
    }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      await sidebar.getByRole('checkbox', { name: 'Ethereum' }).check()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'newest' &&
          url.searchParams.getAll('categories[]').includes('digital-art') &&
          url.searchParams.getAll('networks[]').includes('ethereum')
        )
      })

      await page
        .getByRole('button', {
          name: 'Novos lançamentos',
        })
        .click()

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(0)

      expect(
        data.items.every(
          (nft: { category: string; network: string }) =>
            nft.category === 'digital-art' && nft.network === 'ethereum',
        ),
      ).toBeTruthy()
    })

    test('deve manter os filtros na API ao trocar para em alta', async ({
      page,
    }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      await sidebar.getByRole('checkbox', { name: 'Ethereum' }).check()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'trending' &&
          url.searchParams.getAll('categories[]').includes('digital-art') &&
          url.searchParams.getAll('networks[]').includes('ethereum')
        )
      })

      await page
        .getByRole('button', {
          name: 'Em alta',
        })
        .click()

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(0)

      expect(
        data.items.every(
          (nft: { category: string; network: string }) =>
            nft.category === 'digital-art' && nft.network === 'ethereum',
        ),
      ).toBeTruthy()
    })

    test('deve limpar os filtros na aba em alta', async ({ page }) => {
      await page.goto('/?tab=trending', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      await sidebar.getByRole('checkbox', { name: 'Ethereum' }).check()

      await sidebar
        .getByRole('button', {
          name: 'Limpar todos os filtros',
        })
        .click()

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: url.searchParams.get('categories'),
            networks: url.searchParams.get('networks'),
            tab: url.searchParams.get('tab'),
          }
        })
        .toEqual({
          categories: JSON.stringify([]),
          networks: JSON.stringify([]),
          tab: 'trending',
        })

      await expect(
        sidebar.getByRole('checkbox', { name: 'Arte digital' }),
      ).not.toBeChecked()

      await expect(
        sidebar.getByRole('checkbox', { name: 'Ethereum' }),
      ).not.toBeChecked()
    })

    test('deve limpar os filtros na aba novos lançamentos', async ({
      page,
    }) => {
      await page.goto('/?tab=newest', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      await sidebar.getByRole('checkbox', { name: 'Ethereum' }).check()

      await sidebar
        .getByRole('button', {
          name: 'Limpar todos os filtros',
        })
        .click()

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: url.searchParams.get('categories'),
            networks: url.searchParams.get('networks'),
            tab: url.searchParams.get('tab'),
          }
        })
        .toEqual({
          categories: JSON.stringify([]),
          networks: JSON.stringify([]),
          tab: 'newest',
        })

      await expect(
        sidebar.getByRole('checkbox', { name: 'Arte digital' }),
      ).not.toBeChecked()

      await expect(
        sidebar.getByRole('checkbox', { name: 'Ethereum' }),
      ).not.toBeChecked()
    })

    test('deve limpar os filtros na aba todos os NFTs', async ({ page }) => {
      await page.goto('/?tab=all', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      await sidebar.getByRole('checkbox', { name: 'Arte digital' }).check()

      await sidebar.getByRole('checkbox', { name: 'Ethereum' }).check()

      await sidebar
        .getByRole('button', {
          name: 'Limpar todos os filtros',
        })
        .click()

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: url.searchParams.get('categories'),
            networks: url.searchParams.get('networks'),
            tab: url.searchParams.get('tab'),
          }
        })
        .toEqual({
          categories: JSON.stringify([]),
          networks: JSON.stringify([]),
          tab: 'all',
        })
    })

    test('deve exibir o estado vazio quando não existem NFTs', async ({
      page,
    }) => {
      await page.addInitScript(() => {
        sessionStorage.setItem('__E2E_SCENARIO__', 'nft-empty')
      })

      await page.goto('/', { waitUntil: 'domcontentloaded' })

      await expect(page.getByText('Nenhum NFT encontrado')).toBeVisible({
        timeout: 20000,
      })

      await expect(
        page.getByText('Experimente alterar os filtros da pesquisa.'),
      ).toBeVisible()
    })
  })

  test.describe('Ordenação', () => {
    test('deve atualizar a ordenação dos NFTs', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sortSelect = page.getByRole('combobox', {
        name: 'Ordenar por:',
      })

      await expect(sortSelect).toBeVisible()

      const options = [
        { label: 'Listados recentemente', value: 'recent' },
        { label: 'Mais antigos', value: 'oldest' },
        { label: 'Menor preço', value: 'price-asc' },
        { label: 'Maior preço', value: 'price-desc' },
        { label: 'Mais populares', value: 'trending' },
      ]

      for (const option of options) {
        await sortSelect.selectOption(option.value)

        await expect(sortSelect).toHaveValue(option.value)

        await expect
          .poll(() => new URL(page.url()).searchParams.get('sort'))
          .toBe(option.value)
      }
    })

    test('deve ordenar os NFTs corretamente por preço', async ({ page }) => {
      await page.goto('/?tab=all', { waitUntil: 'domcontentloaded' })

      const sortSelect = page.getByRole('combobox', {
        name: 'Ordenar por:',
      })

      await expect(sortSelect).toBeVisible()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'all' &&
          url.searchParams.get('sort') === 'price-asc'
        )
      })

      await sortSelect.selectOption('price-asc')

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(1)

      const prices = data.items.map((nft: { price: number }) => nft.price)

      expect(prices).toEqual([...prices].sort((a, b) => a - b))
    })

    test('deve ordenar os NFTs por preço decrescente', async ({ page }) => {
      await page.goto('/?tab=all', { waitUntil: 'domcontentloaded' })

      const sortSelect = page.getByRole('combobox', {
        name: 'Ordenar por:',
      })

      await expect(sortSelect).toBeVisible()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'all' &&
          url.searchParams.get('sort') === 'price-desc'
        )
      })

      await sortSelect.selectOption('price-desc')

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(1)

      const prices = data.items.map((nft: { price: number }) => nft.price)

      expect(prices).toEqual([...prices].sort((a, b) => b - a))
    })

    test('deve ordenar os NFTs pelos mais recentes', async ({ page }) => {
      await page.goto('/?tab=all', { waitUntil: 'domcontentloaded' })

      const sortSelect = page.getByRole('combobox', {
        name: 'Ordenar por:',
      })

      await expect(sortSelect).toBeVisible()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'all' &&
          url.searchParams.get('sort') === 'recent'
        )
      })

      await sortSelect.selectOption('recent')

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(1)

      const dates = data.items.map((nft: { createdAt: string }) =>
        new Date(nft.createdAt).getTime(),
      )

      expect(dates).toEqual([...dates].sort((a, b) => b - a))
    })

    test('deve ordenar os NFTs pelos mais antigos', async ({ page }) => {
      await page.goto('/?tab=all', { waitUntil: 'domcontentloaded' })

      const sortSelect = page.getByRole('combobox', {
        name: 'Ordenar por:',
      })

      await expect(sortSelect).toBeVisible()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'all' &&
          url.searchParams.get('sort') === 'oldest'
        )
      })

      await sortSelect.selectOption('oldest')

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(1)

      const dates = data.items.map((nft: { createdAt: string }) =>
        new Date(nft.createdAt).getTime(),
      )

      expect(dates).toEqual([...dates].sort((a, b) => a - b))
    })

    test('deve ordenar os NFTs pelos mais populares', async ({ page }) => {
      await page.goto('/?tab=all', { waitUntil: 'domcontentloaded' })

      const sortSelect = page.getByRole('combobox', {
        name: 'Ordenar por:',
      })

      await expect(sortSelect).toBeVisible()

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'all' &&
          url.searchParams.get('sort') === 'trending'
        )
      })

      await sortSelect.selectOption('trending')

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(1)

      const reviews = data.items.map(
        (nft: { reviewsCount?: number }) => nft.reviewsCount ?? 0,
      )

      expect(reviews).toEqual([...reviews].sort((a, b) => b - a))
    })

    test('deve ordenar os novos lançamentos por data', async ({ page }) => {
      await page.goto('/?tab=newest', { waitUntil: 'domcontentloaded' })

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'newest'
        )
      })

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(1)

      const dates = data.items.map((nft: { createdAt: string }) =>
        new Date(nft.createdAt).getTime(),
      )

      expect(dates).toEqual([...dates].sort((a, b) => b - a))
    })

    test('deve ordenar os NFTs em alta por popularidade', async ({ page }) => {
      await page.goto('/?tab=trending', { waitUntil: 'domcontentloaded' })

      const responsePromise = page.waitForResponse((response) => {
        const url = new URL(response.url())

        return (
          url.pathname === '/api/nfts' &&
          url.searchParams.get('tab') === 'trending'
        )
      })

      const response = await responsePromise

      expect(response.ok()).toBeTruthy()

      const data = await response.json()

      expect(data.items.length).toBeGreaterThan(1)

      const reviews = data.items.map(
        (nft: { reviewsCount?: number }) => nft.reviewsCount ?? 0,
      )

      expect(reviews).toEqual([...reviews].sort((a, b) => b - a))
    })
  })

  test.describe('Categorias', () => {
    test('deve filtrar NFTs por categoria', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      const category = sidebar.getByRole('checkbox', {
        name: /^Arte digital\b/,
      })

      await expect(category).toBeVisible()

      await category.check()

      await expect(category).toBeChecked()

      await expect(page).toHaveURL(/categories=/)
    })
  })

  test.describe('Redes', () => {
    test('deve filtrar NFTs por rede', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      const network = sidebar.getByRole('checkbox', {
        name: 'Ethereum',
      })

      await expect(network).toBeVisible()
      await network.check()

      await expect(network).toBeChecked()

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            categories: JSON.parse(url.searchParams.get('categories') ?? '[]'),
            networks: JSON.parse(url.searchParams.get('networks') ?? '[]'),
          }
        })
        .toEqual({
          categories: [],
          networks: ['ethereum'],
        })

      await expect(
        page.getByRole('region', {
          name: 'Resultados dos NFTs',
        }),
      ).toBeVisible({ timeout: 20000 })

      const results = page.getByRole('region', {
        name: 'Resultados dos NFTs',
      })

      const cards = results.locator('article')

      await expect(cards.first()).toBeVisible()
    })
  })

  test.describe('Preço', () => {
    test('deve filtrar NFTs por faixa de preço', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' })

      const sidebar = page.getByRole('complementary', {
        name: 'Filtros do catálogo',
      })

      await expect(sidebar).toBeVisible({ timeout: 15000 })

      const minPrice = sidebar.getByRole('spinbutton', {
        name: 'Mínimo (ETH)',
      })

      const maxPrice = sidebar.getByRole('spinbutton', {
        name: 'Máximo (ETH)',
      })

      await expect(minPrice).toBeVisible()
      await expect(maxPrice).toBeVisible()

      await minPrice.fill('1')
      await maxPrice.fill('4')

      await sidebar.getByRole('button', { name: 'Aplicar' }).click()

      await expect
        .poll(() => {
          const url = new URL(page.url())

          return {
            minPrice: url.searchParams.get('minPrice'),
            maxPrice: url.searchParams.get('maxPrice'),
          }
        })
        .toEqual({
          minPrice: '1',
          maxPrice: '4',
        })
    })
  })
})
