import { nftHandlers } from './handlers/nft-handlers'
import { marketplaceHandlers } from './handlers/marketplace-handlers'

export const handlers = [...nftHandlers, ...marketplaceHandlers]
