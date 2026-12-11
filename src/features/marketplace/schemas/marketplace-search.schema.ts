import type { MarketplaceFilters } from '../types/marketplace'

export const DEFAULT_FILTERS: MarketplaceFilters = {
  categories: [],
  networks: [],
  minPrice: 0,
  maxPrice: 12.3,
  sort: 'recent',
  page: 1,
  limit: 9,
  tab: 'trending',
}

export function validateMarketplaceSearch(
  search: Record<string, unknown>,
): MarketplaceFilters {
  return {
    ...DEFAULT_FILTERS,
    categories: parseList(search.categories),
    networks: parseList(search.networks),
    minPrice: parseNumber(search.minPrice, DEFAULT_FILTERS.minPrice as number),
    maxPrice: parseNumber(search.maxPrice, DEFAULT_FILTERS.maxPrice as number),
    sort: parseSort(search.sort),
    page: Math.max(
      1,
      Math.floor(parseNumber(search.page, DEFAULT_FILTERS.page)),
    ),
    limit: 9,
    tab: parseTab(search.tab),
  }
}

function parseTab(value: unknown): MarketplaceFilters['tab'] {
  const validTabs: MarketplaceFilters['tab'][] = ['all', 'newest', 'trending']

  return validTabs.includes(value as MarketplaceFilters['tab'])
    ? (value as MarketplaceFilters['tab'])
    : DEFAULT_FILTERS.tab
}

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string')
  }

  if (typeof value === 'string' && value.length > 0) {
    return value.split(',').filter(Boolean)
  }

  return []
}

function parseNumber(value: unknown, fallback: number): number {
  const parsed = typeof value === 'number' ? value : Number(value)

  return Number.isFinite(parsed) ? parsed : fallback
}

function parseSort(value: unknown): MarketplaceFilters['sort'] {
  const validSorts: MarketplaceFilters['sort'][] = [
    'recent',
    'oldest',
    'price-asc',
    'price-desc',
    'trending',
  ]

  return validSorts.includes(value as MarketplaceFilters['sort'])
    ? (value as MarketplaceFilters['sort'])
    : DEFAULT_FILTERS.sort
}
