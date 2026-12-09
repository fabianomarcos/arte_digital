import facebook from '@/assets/svgs/facebook.svg'
import instagram from '@/assets/svgs/instagram.svg'
import x from '@/assets/svgs/x.svg'
import linkedin from '@/assets/svgs/linkedin.svg'
import youtube from '@/assets/svgs/youtube.svg'

export const benefits = [
  {
    letter: 'W',
    title: 'Segurança da carteira',
    description:
      'Proteja sua carteira e colecione arte digital verificada com confiança.',
  },
  {
    letter: 'C',
    title: 'Criadores em destaque',
    description:
      'Conheça artistas, estúdios e comunidades que moldam a cultura digital na rede.',
  },
  {
    letter: 'D',
    title: 'Alertas de lançamentos',
    description:
      'Receba calendários de cunhagem, novidades de listas de acesso e análises do mercado.',
  },
]

export const footerGroups = [
  {
    title: 'Meu perfil',
    links: [
      { label: 'Meu perfil', href: '/profile' },
      { label: 'Minha coleção', href: '/collection' },
      { label: 'Atividade', href: '/activity' },
      { label: 'Estúdio do criador', href: '/creator-studio' },
      { label: 'Lista de interesse', href: '/wishlist' },
    ],
  },
  {
    title: 'Central de ajuda',
    links: [
      { label: 'Central de ajuda', href: '/help' },
      { label: 'Como comprar NFTs', href: '/help/buying-nfts' },
      { label: 'Carteira e segurança', href: '/help/security' },
      { label: 'Política do mercado', href: '/market-policy' },
      { label: 'Denunciar item', href: '/report' },
    ],
  },
  {
    title: 'Coleções',
    links: [
      { label: 'Arte digital', href: '/marketplace?category=digital-art' },
      { label: 'Fotografia', href: '/marketplace?category=photography' },
      { label: 'Música', href: '/marketplace?category=music' },
      { label: 'Arte 3D', href: '/marketplace?category=3d-art' },
      { label: 'Utilidade', href: '/marketplace?category=utility' },
    ],
  },
]

export const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com', image: facebook },
  { label: 'Instagram', href: 'https://instagram.com', image: instagram },
  { label: 'X', href: 'https://x.com', image: x },
  { label: 'LinkedIn', href: 'https://linkedin.com', image: linkedin },
  { label: 'YouTube', href: 'https://youtube.com', image: youtube },
]
