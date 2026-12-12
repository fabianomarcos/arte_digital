import { Breadcrumbs } from '@/components/layouts/breadcrumbs'
import { NftGallerySkeleton } from './skeletons/nft-gallery-skeleton'
import { NftInformationSkeleton } from './skeletons/nft-information-skeleton'
import { NftTabsSkeleton } from './skeletons/nft-tabs-skeleton'
import { MoreFromCollectionSkeleton } from './skeletons/more-from-collection-skeleton'

export function NftDetailsPageSkeletons() {
  return (
    <main className="space-y-8 py-1">
      <Breadcrumbs currentPage="Detalhes" />

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <NftGallerySkeleton />
        <NftInformationSkeleton />
      </section>

      <NftTabsSkeleton />

      <MoreFromCollectionSkeleton />
    </main>
  )
}
