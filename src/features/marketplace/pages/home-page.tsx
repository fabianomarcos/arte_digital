import { PromoBanners } from '../components/promo-banners'
import { HeroBanner } from '../components/hero-banner'
import { BlogSection } from '@/features/blog/components/blog-section'
import { NftCatalogSection } from '../components/nft-catalog-section'

export function HomePage() {
  return (
    <>
      <HeroBanner />

      <NftCatalogSection />

      <PromoBanners />

      <BlogSection />
    </>
  )
}
