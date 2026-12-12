import { Link, useParams, useSearch } from '@tanstack/react-router'

import { useNftById } from '@/features/nft-catalog/hooks/use-nft-by-id'
import { useNftsByCollection } from '../nft-catalog/hooks/use-nfts-by-collection'

import { NftGallery } from '../nft-details/components/nft-gallery'
import { NftInformation } from '../nft-details/components/nft-information'
import { Breadcrumbs } from '@/components/layouts/breadcrumbs'
import { NftTabs } from '../nft-details/components/nft-details-tabs'
import { MoreFromCollection } from '../nft-details/components/more-from-collection'
import { MoreFromCollectionSkeleton } from '../nft-details/components/skeletons/more-from-collection-skeleton'
import { NftDetailsPageSkeletons } from '../nft-details/components'

export function NftDetailsPage() {
  const { nftId } = useParams({
    from: '/_marketplace/marketplace/nft/$nftId',
  })

  const search = useSearch({
    from: '/_marketplace',
  })

  const { data: nft, isPending, isError, refetch } = useNftById(nftId)

  const { data: collectionData, isPending: isCollectionPending } =
    useNftsByCollection(nft?.collection.id)

  if (isPending) return <NftDetailsPageSkeletons />

  if (isError || !nft) {
    return (
      <main className="app-container space-y-4 py-12">
        <p role="alert" className="text-fg-muted">
          Não foi possível encontrar este NFT.
        </p>

        {isError && (
          <button
            type="button"
            onClick={() => void refetch()}
            className="text-sm text-primary underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Tentar novamente
          </button>
        )}

        <Link
          search={search}
          to="/"
          className="block text-sm text-primary underline"
        >
          Voltar para o início
        </Link>
      </main>
    )
  }

  return (
    <main className="space-y-8 py-1">
      <Breadcrumbs currentPage={nft.name} />

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <NftGallery nft={nft} />

        <NftInformation nft={nft} />
      </section>

      <NftTabs nft={nft} reviewsCount={nft?.reviewsCount || 0} />

      {!isCollectionPending && collectionData ? (
        <MoreFromCollection
          nfts={collectionData.items}
          currentNftId={nft.id}
          collectionId={nft.collection.id}
          collectionName={nft.collection.name}
        />
      ) : (
        <MoreFromCollectionSkeleton />
      )}
    </main>
  )
}
