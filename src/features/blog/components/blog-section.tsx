import { BlogCard } from './blog-card'
import type { BlogPost } from './blog-card'
import monkey_1 from '@/assets/images/monkey_1.png'
import monkey_2 from '@/assets/images/monkey_2.png'
import monkey_3 from '@/assets/images/monkey_3.png'
import monkey_4 from '@/assets/images/monkey_4.png'

const blogPosts: BlogPost[] = [
  {
    id: 'nft-ownership',
    image: monkey_1,
    imageAlt: 'Ilustração de um macaco com roupa social',
    date: '12 de setembro',
    readingTime: 6,
    title: 'Como funciona a propriedade de NFTs',
    description: 'Aprenda a colecionar, negociar e verificar ativos digitais.',
    href: '/blog/nft-ownership',
  },
  {
    id: 'digital-artists',
    image: monkey_2,
    imageAlt: 'Ilustração de um artista digital',
    date: '13 de setembro',
    readingTime: 2,
    title: '10 artistas digitais para acompanhar',
    description: 'Conheça criadores que moldam a cultura digital.',
    href: '/blog/digital-artists',
  },
  {
    id: 'rarity',
    image: monkey_3,
    imageAlt: 'Ilustração de um NFT de edição especial',
    date: '15 de setembro',
    readingTime: 3,
    title: 'Raridade, atributos e procedência',
    description:
      'Entenda raridade, procedência, direitos autorais e utilidade.',
    href: '/blog/nft-rarity',
  },
  {
    id: 'wallet-security',
    image: monkey_4,
    imageAlt: 'Ilustração de um personagem com fones de ouvido',
    date: '15 de setembro',
    readingTime: 2,
    title: 'Como proteger sua carteira',
    description: 'Proteja sua carteira, seus ativos e sua identidade.',
    href: '/blog/wallet-security',
  },
]

export function BlogSection() {
  return (
    <section aria-labelledby="blog-section-title" className="space-y-6">
      <header className="space-y-2 text-center">
        <h2 id="blog-section-title" className="text-xl font-bold text-fg">
          Diário da Cunhagem
        </h2>

        <p className="text-xs text-fg-muted">
          Histórias, guias e insights para colecionadores sobre o universo da
          propriedade digital.
        </p>
      </header>

      <div
        className="
        grid grid-cols-1 gap-3
        sm:grid-cols-2
        xl:grid-cols-4
      "
      >
        {blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}
