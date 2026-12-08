import { useFeaturedNft } from '@/features/marketplace/hooks/use-featured-nft'

export function FeaturedNft() {
  const { data, isPending, isError } = useFeaturedNft()

  if (isPending) {
    return <p role="status">Carregando destaque...</p>
  }

  if (isError || !data) {
    return null
  }

  return (
    <section aria-labelledby="featured-nft-title" className="space-y-3 bg-card">
      <div>
        <h2
          id="featured-nft-title"
          className="text-sm font-bold uppercase text-accent"
        >
          NFT em destaque
        </h2>

        <p className="text-sm flex justify-center font-semibold text-fg pt-2">
          {data.badge ?? 'Oferta especial'}
        </p>
      </div>

      <article className="overflow-hidden rounded-lg">
        <img
          src={data.image}
          alt={data.name}
          className="aspect-square w-full object-cover"
          loading="lazy"
        />

        <div className="space-y-2 p-3">
          <h3 className="font-semibold text-fg">{data.name}</h3>

          <p className="text-sm text-primary-hover">
            {data.price} {data.currency}
          </p>
        </div>
      </article>
    </section>
  )
}
