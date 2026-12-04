import type { ComponentType, PropsWithChildren } from 'react'
import { MarketplaceLayout } from '@/app/layouts/marketplace-layout'

export function LearnPage() {
  const Layout = MarketplaceLayout as ComponentType<PropsWithChildren>

  return (
    <Layout>
      <main>
        <h1>KURIO Learn</h1>
        Learn Page
      </main>
    </Layout>
  )
}
