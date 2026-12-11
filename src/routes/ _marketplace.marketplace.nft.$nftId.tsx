import { createFileRoute } from '@tanstack/react-router'

import { NftDetailsPage } from '@/features/pages/nft-details-page'

export const Route = createFileRoute('/ _marketplace/marketplace/nft/$nftId')({
  component: NftDetailsPage,
})
