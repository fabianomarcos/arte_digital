import { useState } from 'react'
import Linkedin from '@/assets/svgs/linkedin_white.svg'
import Twitter from '@/assets/svgs/twitter.svg'
import { Heart, Minus, Plus, Star, Mail } from 'lucide-react'

import type { NFT } from '@/features/nft-catalog/types/nft'
import { AppButton } from '@/components/ui/app-button'

interface NftInformationProps {
  nft: NFT
  onBuy?: (quantity: number) => void
  onFavorite?: () => void
}

export function NftInformation({
  nft,
  onBuy,
  onFavorite,
}: NftInformationProps) {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(nft.isFavorite)

  const maxQuantity = nft.edition?.available ?? 1

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1))
  }

  function increaseQuantity() {
    setQuantity((current) => Math.min(maxQuantity, current + 1))
  }

  function toggleFavorite() {
    setIsFavorite((current) => !current)
    onFavorite?.()
  }

  function handleBuy() {
    onBuy?.(quantity)
  }

  return (
    <section aria-labelledby="nft-title" className="w-full space-y-2">
      <header className="space-y-1.5">
        <h1
          id="nft-title"
          className="text-2xl font-bold tracking-wide text-fg sm:text-3xl"
        >
          {nft.name}
          {nft.tokenId && <span className="ml-2">{`#${nft.tokenId}`}</span>}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xl font-bold text-primary sm:text-2xl">
            {nft.price.toFixed(2)} {nft.currency}
          </p>

          <div className="flex items-center gap-1.5">
            <div
              className="flex items-center gap-0.5 text-primary"
              aria-label="Avaliação não informada"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={14}
                  aria-hidden="true"
                  className={
                    index < Math.round(nft.rating!)
                      ? 'fill-current'
                      : 'fill-none'
                  }
                />
              ))}
            </div>

            <span className="text-xs text-fg">
              {nft.reviewsCount || '0'} Avaliações de colecionadores
            </span>
          </div>
        </div>

        <div className="border-b border-border/70" />
      </header>

      <div className="space-y-2">
        <h2 className="text-[1rem] font-bold text-fg">Sobre este NFT:</h2>

        <p className="text-sm leading-relaxed text-fg-secondary">
          {nft.description}
        </p>
      </div>

      {nft.edition && (
        <div className="space-y-2">
          <h2 className="text-[1rem] font-bold text-fg">Edição:</h2>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-border px-2 py-1 text-xs text-fg-muted">
              {nft.edition.total - nft.edition.available + 1}/
              {nft.edition.total}
            </span>

            <span className="rounded-full border border-border px-2 py-1 text-xs text-fg-muted">
              {nft.edition.available} disponíveis
            </span>

            <span className="rounded-full border border-primary/40 px-2 py-1 text-xs uppercase text-primary">
              Aberta
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
            aria-label="Diminuir quantidade"
            className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Minus size={18} aria-hidden="true" />
          </button>

          <output
            aria-label="Quantidade selecionada"
            className="min-w-4 text-center text-sm font-semibold text-fg"
          >
            {quantity}
          </output>

          <button
            type="button"
            onClick={increaseQuantity}
            disabled={quantity >= maxQuantity}
            aria-label="Aumentar quantidade"
            className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Plus size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <AppButton className="h-10 w-32.5" onClick={handleBuy}>
            Comprar
          </AppButton>
          <AppButton
            className="h-10 w-32.5"
            variant="outline"
            onClick={toggleFavorite}
            aria-pressed={isFavorite}
          >
            <Heart
              size={17}
              aria-hidden="true"
              className={isFavorite ? 'fill-current' : ''}
            />
            Favoritar
          </AppButton>
        </div>
      </div>

      <div className="space-y-2 text-sm text-text-secondary">
        {nft.tokenId && (
          <p>
            ID do token: <span>#{nft.tokenId}</span>
          </p>
        )}

        <p>
          Coleção: <span>{nft.collection.name}</span>
        </p>

        {nft.attributes && nft.attributes.length > 0 && (
          <p>
            Atributos:{' '}
            <span>
              {nft.attributes.map((attribute) => attribute.value).join(', ')}
            </span>
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm text-fg">
        <span className="font-bold">Compartilhar este NFT:</span>

        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Compartilhar no LinkedIn"
          className="text-fg-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img src={Linkedin} alt="LinkedIn Icon" aria-hidden="true" />
        </a>

        <a
          href={`mailto:?subject=${encodeURIComponent(nft.name)}`}
          aria-label="Compartilhar por e-mail"
          className="text-fg-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Mail size={16} aria-hidden="true" />
        </a>

        <a
          href={`https://x.com/intent/tweet?text=${encodeURIComponent(nft.name)}&url=${encodeURIComponent(window.location.href)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Compartilhar no Twitter"
          className="text-fg-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img src={Twitter} alt="Twitter Icon" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
