import { createFileRoute } from '@tanstack/react-router'
import { MarketplaceLayout } from '@/components/layouts/marketplace-layout'

export const Route = createFileRoute('/_marketplace')({
  component: MarketplaceLayout,
})
