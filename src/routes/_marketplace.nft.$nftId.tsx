import { NftDetailsPage } from '@/features/pages/nft-details-page'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_marketplace/nft/$nftId')({
  component: NftDetailsPage,
})
