import { PromoBanners } from '../marketplace/components/promo-banners'
import { HeroBanner } from '../marketplace/components/hero-banner'
import { BlogSection } from '@/features/blog/components/blog-section'
import { NftCatalogSection } from '../marketplace/components/nft-catalog-section'

export function HomePage() {
  return (
    <>
      <HeroBanner />

      <NftCatalogSection from="/_marketplace" />

      <PromoBanners />

      <BlogSection />
    </>
  )
}
