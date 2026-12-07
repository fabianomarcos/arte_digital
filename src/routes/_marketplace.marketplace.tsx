import { createFileRoute } from '@tanstack/react-router'
import { MarketplacePage } from '@/features/marketplace/pages/market-page'

export const Route = createFileRoute('/_marketplace/marketplace')({
  component: MarketplacePage,
})
