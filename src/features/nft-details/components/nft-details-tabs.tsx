import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { NFT } from '@/features/nft-catalog/types/nft'

interface NftTabsProps {
  nft: NFT
  reviewsCount?: number
}

type TabId = 'details' | 'reviews'

export function NftTabs({ nft, reviewsCount = 0 }: NftTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>('details')

  const detailsRef = useRef<HTMLButtonElement>(null)
  const reviewsRef = useRef<HTMLButtonElement>(null)

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()

      const nextTab = activeTab === 'details' ? 'reviews' : 'details'

      setActiveTab(nextTab)

      if (nextTab === 'details') {
        detailsRef.current?.focus()
      } else {
        reviewsRef.current?.focus()
      }
    }

    if (event.key === 'Home') {
      event.preventDefault()
      setActiveTab('details')
      detailsRef.current?.focus()
    }

    if (event.key === 'End') {
      event.preventDefault()
      setActiveTab('reviews')
      reviewsRef.current?.focus()
    }
  }

  return (
    <section className="w-full space-y-4">
      <div
        role="tablist"
        aria-label="Informações do NFT"
        className="flex flex-wrap gap-8 border-b border-border"
      >
        <button
          ref={detailsRef}
          id="tab-details"
          type="button"
          role="tab"
          aria-selected={activeTab === 'details'}
          aria-controls="panel-details"
          tabIndex={activeTab === 'details' ? 0 : -1}
          onClick={() => setActiveTab('details')}
          onKeyDown={handleKeyDown}
          className={`
            cursor-pointer border-b-2 pb-2 text-sm font-medium transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
            ${
              activeTab === 'details'
                ? 'border-primary text-primary'
                : 'border-transparent text-fg hover:text-primary'
            }
          `}
        >
          Detalhes do NFT
        </button>

        <button
          ref={reviewsRef}
          id="tab-reviews"
          type="button"
          role="tab"
          aria-selected={activeTab === 'reviews'}
          aria-controls="panel-reviews"
          tabIndex={activeTab === 'reviews' ? 0 : -1}
          onClick={() => setActiveTab('reviews')}
          onKeyDown={handleKeyDown}
          className={`
            cursor-pointer border-b-2 pb-2 text-sm font-medium transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
            ${
              activeTab === 'reviews'
                ? 'border-primary text-primary'
                : 'border-transparent text-fg hover:text-primary'
            }
          `}
        >
          Avaliações de colecionadores ({reviewsCount})
        </button>
      </div>

      {activeTab === 'details' && (
        <div
          id="panel-details"
          role="tabpanel"
          aria-labelledby="tab-details"
          tabIndex={0}
          className="space-y-6 text-sm leading-relaxed text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <p className="pb-4">{nft.description}</p>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-fg">Rede:</h3>
              <p>
                Cunhado na rede {nft.network}, com procedência e metadados
                associados ao ativo digital.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-fg">Contrato:</h3>
              <p>
                {nft.contractAddress || 'Endereço do contrato não informado.'}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-fg">Direitos autorais:</h3>
              <p>
                {nft.royaltyPercentage != null
                  ? `${nft.royaltyPercentage}% nas vendas secundárias.`
                  : 'Informação de direitos autorais não disponível.'}
              </p>
            </div>
          </div>

          {nft.attributes && nft.attributes.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-fg">Atributos:</h3>

              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {nft.attributes.map((attribute, index) => (
                  <div
                    key={`${attribute.traitType}-${index}`}
                    className="rounded-md border border-border bg-card p-3"
                  >
                    <dt className="text-xs text-fg-muted">
                      {attribute.traitType}
                    </dt>
                    <dd className="mt-1 font-medium text-fg">
                      {attribute.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div
          id="panel-reviews"
          role="tabpanel"
          aria-labelledby="tab-reviews"
          tabIndex={0}
          className="space-y-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h2 className="font-semibold text-fg">
            Avaliações de colecionadores
          </h2>

          {reviewsCount > 0 ? (
            <p className="text-sm text-fg-muted">
              Existem {reviewsCount} avaliações registradas para esta obra. As
              avaliações serão exibidas aqui.
            </p>
          ) : (
            <p className="text-sm text-fg-muted">
              Este NFT ainda não possui avaliações.
            </p>
          )}
        </div>
      )}
    </section>
  )
}
