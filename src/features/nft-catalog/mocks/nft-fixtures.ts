import type { NFT } from '../types/nft'

export const nftFixtures: NFT[] = [
  {
    id: 'nft-001',
    name: 'Golden Abstract',
    description: 'Arte digital abstrata com detalhes dourados.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4',
    price: 1.25,
    currency: 'ETH',
    creator: {
      id: 'creator-001',
      name: 'Lucas Art',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    collection: {
      id: 'collection-001',
      name: 'Abstract World',
    },
    category: 'Art',
    isFavorite: false,
    createdAt: '2026-10-10T10:00:00Z',
    network: 'Ethereum',
  },
  {
    id: 'nft-002',
    name: 'Digital Dreams',
    description: 'Uma composição digital futurista.',
    image: 'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d',
    price: 0.85,
    currency: 'ETH',
    creator: {
      id: 'creator-002',
      name: 'Marina Studio',
      avatar: 'https://i.pravatar.cc/150?img=47',
    },
    collection: {
      id: 'collection-002',
      name: 'Digital Dreams',
    },
    category: 'Art',
    isFavorite: true,
    createdAt: '2026-10-12T12:00:00Z',
    network: 'Ethereum',
  },
  {
    id: 'nft-003',
    name: 'Cyber Monkey',
    description: 'Personagem digital da coleção Cyber.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe',
    price: 2.4,
    currency: 'MATIC',
    creator: {
      id: 'creator-003',
      name: 'NFT Factory',
      avatar: 'https://i.pravatar.cc/150?img=33',
    },
    collection: {
      id: 'collection-003',
      name: 'Cyber Collection',
    },
    category: 'Collectibles',
    isFavorite: false,
    createdAt: '2026-10-15T14:00:00Z',
    network: 'Polygon',
  },
]
