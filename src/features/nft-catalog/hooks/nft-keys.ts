export const nftKeys = {
  all: ['nfts'] as const,

  lists: () => [...nftKeys.all, 'list'] as const,

  list: (filters: unknown) => [...nftKeys.lists(), filters] as const,

  details: () => [...nftKeys.all, 'detail'] as const,

  detail: (id: string) => [...nftKeys.details(), id] as const,

  featured: () => [...nftKeys.all, 'featured'] as const,
}
