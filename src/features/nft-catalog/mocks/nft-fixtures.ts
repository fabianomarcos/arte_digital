import type { NFT } from '../types/nft'
import monkey_1 from '@/assets/images/monkey_1.png'
import monkey_2 from '@/assets/images/monkey_2.png'
import monkey_3 from '@/assets/images/monkey_3.png'
import monkey_4 from '@/assets/images/monkey_4.png'
import monkey_5 from '@/assets/images/monkey_5.png'

function generateRandomReview() {
  return {
    rating: Number((Math.random() * 2 + 3).toFixed(1)),
    reviewsCount: Math.floor(Math.random() * 490) + 10,
    edition: {
      total: Math.floor(Math.random() * 1001),
      available: Math.floor(Math.random() * 101),
    },
  }
}

export const nftFixtures: NFT[] = [
  {
    id: 'nft-001',
    ...generateRandomReview(),
    name: 'Golden Abstract',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_1,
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
    badge: 'Oferta especial',
    images: [monkey_1, monkey_1, monkey_1, monkey_1],
    attributes: [
      { traitType: 'Olhos', value: 'Esmeralda' },
      { traitType: 'Raridade', value: 'Raro' },
      { traitType: 'Coleção', value: 'Cosmic Apes' },
    ],
    contractAddress: '0x7A42...19E8',
    tokenId: '001',
    royaltyPercentage: 5,
  },
  {
    id: 'nft-002',
    ...generateRandomReview(),
    name: 'Digital Dreams',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_2,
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
    badge: 'Oferta especial',
    edition: {
      total: 120,
      available: 15,
    },
    images: [monkey_2, monkey_2, monkey_2, monkey_2],
  },
  {
    id: 'nft-003',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_3,
    images: [monkey_3, monkey_3, monkey_3, monkey_3],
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
    badge: 'Oferta especial',
  },
  {
    id: 'nft-004',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_4,
    images: [monkey_4, monkey_4, monkey_4, monkey_4],
    price: 4.4,
    currency: 'MATIC',
    creator: {
      id: 'creator-004',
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
    badge: null,
  },
  {
    id: 'nft-005',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_5,
    images: [monkey_5, monkey_5, monkey_5, monkey_5],
    price: 6.4,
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
    badge: null,
  },
  {
    id: 'nft-006',
    ...generateRandomReview(),
    name: 'Golden Abstract',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_1,
    images: [monkey_1, monkey_1, monkey_1, monkey_1],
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
    badge: null,
  },
  {
    id: 'nft-007',
    ...generateRandomReview(),
    name: 'Digital Dreams',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_2,
    images: [monkey_2, monkey_2, monkey_2, monkey_2],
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
    badge: 'Oferta especial',
  },
  {
    id: 'nft-008',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_3,
    images: [monkey_3, monkey_3, monkey_3, monkey_3],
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
    badge: null,
  },
  {
    id: 'nft-009',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_4,
    images: [monkey_4, monkey_4, monkey_4, monkey_4],
    price: 4.4,
    currency: 'MATIC',
    creator: {
      id: 'creator-004',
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
    badge: null,
  },
  {
    id: 'nft-010',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_5,
    images: [monkey_5, monkey_5, monkey_5, monkey_5],
    price: 6.4,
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
    badge: null,
  },
  {
    id: 'nft-011',
    ...generateRandomReview(),
    name: 'Golden Abstract',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_1,
    images: [monkey_1, monkey_1, monkey_1, monkey_1],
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
    badge: null,
  },
  {
    id: 'nft-012',
    ...generateRandomReview(),
    name: 'Digital Dreams',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_2,
    images: [monkey_2, monkey_2, monkey_2, monkey_2],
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
    badge: null,
  },
  {
    id: 'nft-013',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_3,
    images: [monkey_3, monkey_3, monkey_3, monkey_3],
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
    badge: null,
  },
  {
    id: 'nft-014',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_4,
    images: [monkey_4, monkey_4, monkey_4, monkey_4],
    price: 4.4,
    currency: 'MATIC',
    creator: {
      id: 'creator-004',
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
    badge: null,
  },
  {
    id: 'nft-015',
    ...generateRandomReview(),
    name: 'Cyber Monkey',
    description:
      'Um colecionável digital finalizado à mão da coleção Kurio Editions, verificado na Ethereum, com arte desbloqueável e acesso para colecionadores.',
    image: monkey_5,
    images: [monkey_5, monkey_5, monkey_5, monkey_5],
    price: 6.4,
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
    badge: null,
  },

  ...Array.from({ length: 85 }, (_, index): NFT => {
    const tokenNumber = index + 16
    const id = `nft-${String(tokenNumber).padStart(3, '0')}`

    const imagePool = [monkey_1, monkey_2, monkey_3, monkey_4, monkey_5]
    const imageIndex = index % imagePool.length
    const image = imagePool[imageIndex]

    const collections = [
      {
        id: 'collection-001',
        name: 'Abstract World',
        itemName: 'Golden Abstract',
        creator: {
          id: 'creator-001',
          name: 'Lucas Art',
          avatar: 'https://i.pravatar.cc/150?img=12',
        },
        category: 'Art' as const,
        network: 'Ethereum' as const,
        currency: 'ETH' as const,
        basePrice: 0.75,
      },
      {
        id: 'collection-002',
        name: 'Digital Dreams',
        itemName: 'Digital Dreams',
        creator: {
          id: 'creator-002',
          name: 'Marina Studio',
          avatar: 'https://i.pravatar.cc/150?img=47',
        },
        category: 'Art' as const,
        network: 'Ethereum' as const,
        currency: 'ETH' as const,
        basePrice: 0.45,
      },
      {
        id: 'collection-003',
        name: 'Cyber Collection',
        itemName: 'Cyber Monkey',
        creator: {
          id: 'creator-003',
          name: 'NFT Factory',
          avatar: 'https://i.pravatar.cc/150?img=33',
        },
        category: 'Collectibles' as const,
        network: 'Polygon' as const,
        currency: 'MATIC' as const,
        basePrice: 1.2,
      },
    ]

    const collectionIndex = index < 27 ? 0 : index < 54 ? 1 : 2
    const selectedCollection = collections[collectionIndex]

    const description =
      `Uma obra digital exclusiva da coleção ${selectedCollection.name}, ` +
      'criada para colecionadores do universo Kurio Editions.'

    return {
      id,
      ...generateRandomReview(),

      name: `${selectedCollection.itemName} #${String(tokenNumber).padStart(3, '0')}`,
      description,

      image,

      images: [
        image,
        imagePool[(imageIndex + 1) % imagePool.length],
        imagePool[(imageIndex + 2) % imagePool.length],
        imagePool[(imageIndex + 3) % imagePool.length],
      ],

      price: Number(
        (selectedCollection.basePrice + (index % 20) * 0.17).toFixed(2),
      ),

      currency: selectedCollection.currency,

      creator: selectedCollection.creator,

      collection: {
        id: selectedCollection.id,
        name: selectedCollection.name,
      },

      category: selectedCollection.category,
      network: selectedCollection.network,

      isFavorite: index % 5 === 0,

      createdAt: new Date(
        Date.UTC(2026, 9, 16 + index, 10, 0, 0),
      ).toISOString(),

      badge: index % 4 === 0 ? 'Oferta especial' : null,

      tokenId: String(tokenNumber).padStart(3, '0'),
      royaltyPercentage: 5,
    }
  }),
]
