import { useRef, useState } from 'react'
import type { UIEvent } from 'react'
import { Link, useSearch } from '@tanstack/react-router'

import type { NFT } from '@/features/nft-catalog/types/nft'

interface MoreFromCollectionProps {
  nfts: NFT[]
  currentNftId: string
  collectionId: string
  collectionName: string
}

export function MoreFromCollection({
  nfts,
  currentNftId,
  collectionId,
  collectionName,
}: MoreFromCollectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const search = useSearch({
    from: '/_marketplace/marketplace/nft/$nftId',
  })

  const relatedNfts = nfts.filter(
    (nft) => nft.id !== currentNftId && nft.collection.id === collectionId,
  )

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const container = event.currentTarget
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>('[data-collection-card]'),
    )

    if (!cards.length) return

    let closestIndex = 0
    let closestDistance = Infinity

    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - container.scrollLeft)

      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }

  function scrollToCard(index: number) {
    const container = scrollRef.current
    const card = container?.querySelectorAll<HTMLElement>(
      '[data-collection-card]',
    )[index]

    card?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'start',
    })
  }

  function scrollByPage(direction: 'prev' | 'next') {
    const container = scrollRef.current

    if (!container) return

    container.scrollBy({
      left:
        direction === 'next' ? container.clientWidth : -container.clientWidth,
      behavior: 'smooth',
    })
  }

  if (relatedNfts.length === 0) return null

  return (
    <section aria-labelledby="more-collection-title" className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2
          id="more-collection-title"
          className="text-lg font-bold text-primary"
        >
          Mais desta coleção
        </h2>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByPage('prev')}
            aria-label="Ver NFTs anteriores"
            className="rounded-md border border-border p-2 text-fg transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden="true">←</span>
          </button>

          <button
            type="button"
            onClick={() => scrollByPage('next')}
            aria-label="Ver próximos NFTs"
            className="rounded-md border border-border p-2 text-fg transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3"
        aria-label={`NFTs da coleção ${collectionName}`}
      >
        {relatedNfts.map((nft) => (
          <article
            key={nft.id}
            data-collection-card
            className="w-[48%] shrink-0 snap-start sm:w-[31%] lg:w-[23%] xl:w-[18.5%]"
          >
            <Link
              to="/marketplace/nft/$nftId"
              params={{ nftId: nft.id }}
              search={search}
              aria-label={`Ver ${nft.name}, ${nft.price} ${nft.currency}`}
              className="group block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="overflow-hidden rounded-lg bg-card">
                <img
                  src={nft.image}
                  alt={nft.name}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="mt-3 space-y-1">
                <h3 className="truncate text-sm font-medium text-fg">
                  {nft.name}
                </h3>

                <p className="text-sm font-bold text-primary">
                  {nft.price} {nft.currency}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div
        className="flex justify-center gap-2"
        aria-label="Navegação do carrossel"
      >
        {relatedNfts.map((nft, index) => (
          <button
            key={nft.id}
            type="button"
            onClick={() => scrollToCard(index)}
            aria-label={`Ir para ${nft.name}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={`size-2.5 rounded-full border border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              activeIndex === index
                ? 'bg-primary'
                : 'bg-transparent hover:bg-primary/40'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
