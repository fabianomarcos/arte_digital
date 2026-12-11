import { createFileRoute } from '@tanstack/react-router'

import { MarketplacePage } from '@/features/pages/marketplace-page'

export const Route = createFileRoute('/_marketplace/marketplace/')({
  component: MarketplacePage,
})
