import { Link, useParams, useSearch } from '@tanstack/react-router'

import { useNftById } from '@/features/nft-catalog/hooks/use-nft-by-id'
import { NftGallery } from '../nft-details/components/nft-gallery'
import { NftInformation } from '../nft-details/components/nft-information'
import { Breadcrumbs } from '@/components/layouts/breadcrumbs'

export function NftDetailsPage() {
  const { nftId } = useParams({
    from: '/_marketplace/marketplace/nft/$nftId',
  })

  const search = useSearch({
    from: '/_marketplace',
  })

  const { data: nft, isPending, isError, refetch } = useNftById(nftId)

  if (isPending) {
    return (
      <main className="app-container py-12">
        <p role="status" className="text-fg-muted">
          Carregando detalhes do NFT...
        </p>
      </main>
    )
  }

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

      <nav aria-label="Navegação estrutural" className="text-sm text-fg-muted">
        <Link search={search} to="/" className="hover:text-primary">
          Início
        </Link>

        <span aria-hidden="true"> / </span>

        <span>Mercado</span>

        <span aria-hidden="true"> / </span>

        <span aria-current="page">{nft.name}</span>
      </nav>

      {/*<section className="grid gap-8 md:grid-cols-2">
        <div>
          <img
            src={nft.image}
            alt={nft.name}
            className="aspect-square w-full rounded-lg object-cover"
          />
        </div>

        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-fg">{nft.name}</h1>

            <p className="mt-2 text-xl font-bold text-primary">
              {nft.price} {nft.currency}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-semibold">Sobre este NFT</h2>

            <p className="text-sm leading-relaxed text-fg-muted">
              {nft.description}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p>
              <span className="text-fg-muted">Criador:</span> {nft.creator.name}
            </p>

            <p>
              <span className="text-fg-muted">Coleção:</span>{' '}
              {nft.collection.name}
            </p>

            <p>
              <span className="text-fg-muted">Categoria:</span> {nft.category}
            </p>

            <p>
              <span className="text-fg-muted">Rede:</span> {nft.network}
            </p>
          </div>

          <button
            type="button"
            className="w-full rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Comprar
          </button>
        </div>
      </section>*/}
    </main>
  )
}
