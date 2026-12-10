import { useState } from 'react'
import type { NFT } from '@/features/nft-catalog/types/nft'

interface NftGalleryProps {
  nft: NFT
}

export function NftGallery({ nft }: NftGalleryProps) {
  const images = nft.images?.length ? nft.images : [nft.image]

  const [activeIndex, setActiveIndex] = useState(0)

  const activeImage = images[activeIndex] ?? images[0]

  return (
    <section
      aria-label={`Galeria de imagens de ${nft.name}`}
      className="
        mx-auto grid w-full max-h-[444px]
        grid-cols-[clamp(64px,20%,100px)_minmax(0,444px)]
        items-stretch gap-1 sm:gap-4
      "
    >
      <div
        role="group"
        aria-label="Selecionar imagem"
        className="grid h-full min-h-0 grid-rows-[repeat(var(--image-count),minmax(0,1fr))] gap-2 sm:gap-3"
        style={{ '--image-count': images.length } as React.CSSProperties}
      >
        {images.map((image, index) => {
          const isActive = activeIndex === index

          return (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Visualizar imagem ${index + 1} de ${images.length}`}
              aria-pressed={isActive}
              className={`
                aspect-square min-h-0 w-full overflow-hidden rounded-md
                border-2 transition-colors
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-ring focus-visible:ring-offset-2
                focus-visible:ring-offset-bg
                ${
                  isActive
                    ? 'border-primary'
                    : 'border-border hover:border-primary/60'
                }
              `}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          )
        })}
      </div>

      <div
        className="
        flex justify-center items-center
        aspect-square w-full max-w-[444px] max-h-[444px]
        min-w-0 overflow-hidden rounded-lg
        border border-border/60 bg-card p-2
      "
      >
        <img
          src={activeImage}
          alt={`${nft.name} — imagem ${activeIndex + 1}`}
          className="h-full w-full rounded-md object-cover max-w-[404px] max-h-[404px]"
        />
      </div>
    </section>
  )
}
