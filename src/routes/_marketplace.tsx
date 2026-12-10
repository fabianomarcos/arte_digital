import { createFileRoute } from '@tanstack/react-router'

import { validateMarketplaceSearch } from '@/features/marketplace/schemas/marketplace-search.schema'
import { MarketplaceLayout } from '@/components/layouts/layout'

export const Route = createFileRoute('/_marketplace')({
  validateSearch: validateMarketplaceSearch,
  component: MarketplaceLayout,
})
