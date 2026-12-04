import type { ComponentType, PropsWithChildren } from 'react'
import { MarketplaceLayout } from '@/app/layouts/marketplace-layout'

export function CreatorsPage() {
  const Layout = MarketplaceLayout as ComponentType<PropsWithChildren>

  return (
    <Layout>
      <main>
        <h1>KURIO Creators</h1>
        Creators Page
      </main>
    </Layout>
  )
}
