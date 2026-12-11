import { Breadcrumbs } from '@/components/layouts/breadcrumbs'
import { NftCatalogSection } from '../marketplace/components/nft-catalog-section'

export function MarketplacePage() {
  return (
    <main className="app-container space-y-6">
      <Breadcrumbs currentPage="Mercado" />

      <header className="space-y-2 flex justify-center flex-col items-center text-center p-6 gap-4">
        <h1 className="text-2xl font-bold">Mercado</h1>

        <h1 className="text-md text-fg-muted max-w-2xl">
          Explore NFTs, descubra coleções e encontre novas obras digitais. Fique
          por dentro das últimas tendências e aproveite a experiência de compra
          e venda de NFTs. Clique nos cards abaixo para explorar mais.
        </h1>
      </header>

      <NftCatalogSection from="/_marketplace/marketplace" />
    </main>
  )
}
