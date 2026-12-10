import { NftCatalogSection } from '../marketplace/components/nft-catalog-section'

export function MarketplacePage() {
  return (
    <main className="app-container space-y-6 py-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Mercado</h1>

        <p className="text-sm text-fg-muted">
          Explore NFTs, descubra coleções e encontre novas obras digitais.
        </p>
      </header>

      <NftCatalogSection from="/_marketplace/marketplace" />
    </main>
  )
}
