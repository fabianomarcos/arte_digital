import { useNfts } from '../hooks/use-nfts'

export function NftCatalog() {
  const { data, isPending, isError, error, refetch } = useNfts()

  if (isPending) {
    return <p>Carregando NFTs...</p>
  }

  if (isError) {
    return (
      <div>
        <p>Erro ao carregar NFTs: {error.message}</p>
        <button onClick={() => refetch()}>Tentar novamente</button>
      </div>
    )
  }

  if (!data.items.length) {
    return <p>Nenhum NFT encontrado.</p>
  }

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Explorar NFTs</h2>

        <span className="text-sm text-fg-muted">{data.total} resultados</span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.items.map((nft) => (
          <article
            key={nft.id}
            className="overflow-hidden rounded-lg border border-border bg-bg-secondary"
          >
            <img
              src={nft.image}
              alt={nft.name}
              className="aspect-square w-full object-cover"
            />

            <div className="space-y-3 p-4">
              <div>
                <h3 className="font-semibold">{nft.name}</h3>
                <p className="text-sm text-fg-muted">{nft.collection.name}</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-fg-muted">
                  {nft.creator.name}
                </span>

                <strong className="text-primary-hover">
                  {nft.price} {nft.currency}
                </strong>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
