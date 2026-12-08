import type {
  CategoryOption,
  NetworkOption,
} from '@/features/marketplace/types/marketplace'

export const nftCategories: CategoryOption[] = [
  { id: 'digital-art', name: 'Arte digital', count: 33 },
  { id: 'photography', name: 'Fotografia', count: 12 },
  { id: 'music', name: 'Música', count: 65 },
  { id: '3d-art', name: 'Arte 3D', count: 39 },
  { id: 'collectibles', name: 'Colecionáveis', count: 23 },
  { id: 'generative', name: 'Generativa', count: 17 },
  { id: 'games', name: 'Jogos', count: 19 },
  { id: 'subscriptions', name: 'Assinaturas', count: 13 },
  { id: 'utility', name: 'Utilidade', count: 18 },
]

export const nftNetworks: NetworkOption[] = [
  { id: 'ethereum', name: 'Ethereum', count: 119 },
  { id: 'polygon', name: 'Polygon', count: 78 },
  { id: 'solana', name: 'Solana', count: 86 },
]
