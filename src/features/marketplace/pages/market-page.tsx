import { NftCatalog } from '@/features/nft-catalog/components/nft-catalog'

export function MarketplacePage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold">KURIO Marketplace</h1>

        <p className="mt-2 text-fg-muted">
          Descubra e explore ativos digitais exclusivos.
        </p>
      </section>

      <NftCatalog />
    </div>
  )
}
