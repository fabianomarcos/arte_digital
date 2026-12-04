import type { ComponentType, PropsWithChildren } from 'react'
import { MarketplaceLayout } from '@/app/layouts/marketplace-layout'
import NTFCatalog from '@/features/ntf-catalog/components/ntf-catalog'

export function HomePage() {
  const Layout = MarketplaceLayout as ComponentType<PropsWithChildren>

  return (
    <Layout>
      <NTFCatalog />
    </Layout>
  )
}
