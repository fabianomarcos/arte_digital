import { Link } from '@tanstack/react-router'
import monkey_1 from '@/assets/images/monkey_1.png'
import monkey_2 from '@/assets/images/monkey_2.png'
import { DEFAULT_FILTERS } from '../schemas/marketplace-search.schema'

interface PromoBannerItem {
  id: string
  image: string
  imageAlt: string
  title: string
  description: string
  href: '/'
  cta: string
}

const promos: PromoBannerItem[] = [
  {
    id: 'genesis',
    image: monkey_1,
    imageAlt: 'Personagem da coleção Genesis',
    title: 'Lançamentos gênesis de edição limitada',
    description:
      'Colecione edições escassas diretamente dos criadores antes da revelação pública.',
    href: '/',
    cta: 'Explorar',
  },
  {
    id: 'digital-art',
    image: monkey_2,
    imageAlt: 'Personagem de uma coleção de arte digital',
    title: 'Arte digital selecionada e muito mais',
    description:
      'Explore novos artistas, coleções verificadas e obras digitais que definem a cultura.',
    href: '/',
    cta: 'Explorar',
  },
]

export function PromoBanners() {
  return (
    <section
      aria-label="Descubra mais no Kurio"
      className="grid grid-cols-1 gap-5 md:grid-cols-2 py-16"
    >
      {promos.map((promo) => (
        <article
          key={promo.id}
          className="
            flex min-w-0 overflow-hidden rounded-md
            border border-border/60 bg-bg-secondary
          "
        >
          <div className="w-[42%] shrink-0">
            <img
              src={promo.image}
              alt={promo.imageAlt}
              loading="lazy"
              className="h-full min-h-42.5 w-full object-cover"
            />
          </div>

          <div
            className="
              flex min-w-0 flex-1 flex-col
              items-center justify-center
              gap-2 p-3 text-center
            "
          >
            <h2 className="text-xs font-bold leading-relaxed text-fg">
              {promo.title}
            </h2>

            <p className="text-[10px] leading-relaxed text-fg-muted">
              {promo.description}
            </p>

            <Link
              search={DEFAULT_FILTERS}
              to={promo.href}
              className="
                inline-flex items-center gap-1 rounded-sm
                bg-primary px-4 py-1.5
                text-[10px] font-semibold text-primary-foreground
                transition-colors hover:bg-primary-hover
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-ring focus-visible:ring-offset-2
                focus-visible:ring-offset-bg-secondary
              "
            >
              {promo.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </section>
  )
}
