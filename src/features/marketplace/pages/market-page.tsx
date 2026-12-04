import { Marketplace } from '..'
import type { ComponentType, PropsWithChildren } from 'react'
import { MarketplaceLayout } from '@/app/layouts/marketplace-layout'

export function MarketplacePage() {
  const Layout = MarketplaceLayout as ComponentType<PropsWithChildren>

  return (
    <Layout>
      <Marketplace />
    </Layout>
  )
}
