import { HeroBanner } from '../components/hero-banner'
import { MarketplaceSidebar } from '../components/marketplace-sidebar'
import { NFTToolbar } from '../components/ntf-toolbar'
import { NFTGrid } from '../components/ntf-grid'

export function HomePage() {
  return (
    <div className="">
      <HeroBanner />

      <section aria-labelledby="nft-catalog-title">
        <h2 id="nft-catalog-title" className="sr-only">
          Catálogo de NFTs
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside aria-label="Filtros do catálogo">
            <MarketplaceSidebar />
          </aside>

          <div className="min-w-0 space-y-6">
            <NFTToolbar />
            <NFTGrid />
          </div>
        </div>
      </section>
    </div>
  )
}
