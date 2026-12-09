import { Outlet } from '@tanstack/react-router'

import { MarketplaceHeader } from '@/features/marketplace/components/marketplace-header'
import { Footer } from './footer'

export function MarketplaceLayout() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="app-container">
        <MarketplaceHeader />

        <div className="mx-auto flex w-full max-w-[1600px]">
          <main className="min-w-0 flex-1 py-6">
            <Outlet />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  )
}
