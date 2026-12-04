import type { PropsWithChildren } from 'react'

import { MarketplaceHeader } from '@/features/marketplace/components/marketplace-header'

import { MarketplaceSidebar } from '@/features/marketplace/components/marketplace-sidebar'

export function MarketplaceLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-[#130d0b] text-[#eee4d7]">
      <MarketplaceHeader />

      <div className="mx-auto flex w-full max-w-[1600px]">
        <aside className="hidden w-55 shrink-0 px-5 py-8 lg:block">
          <MarketplaceSidebar />
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  )
}
