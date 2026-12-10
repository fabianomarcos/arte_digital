import { Outlet } from '@tanstack/react-router'

import { Header } from '@/components/layouts/header'
import { Footer } from './footer'

export function MarketplaceLayout() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="app-container">
        <Header />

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
