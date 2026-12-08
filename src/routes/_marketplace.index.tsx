import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/features/marketplace/pages/home-page'
import { validateMarketplaceSearch } from '@/features/marketplace/schemas/marketplace-search.schema'

export const Route = createFileRoute('/_marketplace/')({
  component: HomePage,
  validateSearch: validateMarketplaceSearch,
})
