import { getIngredient } from '@/data'

import { TASTE_FAMILIES, type TasteFamily } from './tastes'
import type { Cuisine, IngredientEntry, MatchMode, SortKey, TasteGroup } from './types'

function createEntry(cuisine: Cuisine, ingredientId: string, matchCount = 0): IngredientEntry {
  return {
    ingredient: getIngredient(ingredientId),
    pairingCount: cuisine.pairings.get(ingredientId)?.size ?? 0,
    matchCount,
  }
}

/** Every ingredient commonly used in the cuisine */
export function getCuisineIngredients(cuisine: Cuisine): IngredientEntry[] {
  return cuisine.ingredientIds.map((id) => createEntry(cuisine, id))
}

/**
 * Ingredients that pair well with the selected ones.
 * Selected ingredients are never suggested back.
 */
export function getPairingSuggestions(
  cuisine: Cuisine,
  selectedIds: readonly string[],
  matchMode: MatchMode,
): IngredientEntry[] {
  if (selectedIds.length === 0) {
    return []
  }

  const matchCounts = new Map<string, number>()
  for (const selectedId of selectedIds) {
    for (const partnerId of cuisine.pairings.get(selectedId) ?? []) {
      matchCounts.set(partnerId, (matchCounts.get(partnerId) ?? 0) + 1)
    }
  }

  const requiredMatches = matchMode === 'all' ? selectedIds.length : 1

  return [...matchCounts]
    .filter(([id, count]) => !selectedIds.includes(id) && count >= requiredMatches)
    .map(([id, count]) => createEntry(cuisine, id, count))
}

export interface IngredientFilters {
  query: string
  /** Taste families to keep. An empty list keeps every family. */
  tastes: readonly TasteFamily[]
}

export function filterIngredients(
  entries: readonly IngredientEntry[],
  { query, tastes }: IngredientFilters,
): IngredientEntry[] {
  const normalizedQuery = query.trim().toLowerCase()

  return entries.filter(({ ingredient }) => {
    const matchesQuery = ingredient.name.toLowerCase().includes(normalizedQuery)
    const matchesTaste = tastes.length === 0 || tastes.includes(ingredient.taste)
    return matchesQuery && matchesTaste
  })
}

const byName = (a: IngredientEntry, b: IngredientEntry) =>
  a.ingredient.name.localeCompare(b.ingredient.name)

const comparators: Record<SortKey, (a: IngredientEntry, b: IngredientEntry) => number> = {
  'best-match': (a, b) =>
    b.matchCount - a.matchCount || b.pairingCount - a.pairingCount || byName(a, b),
  'most-pairings': (a, b) => b.pairingCount - a.pairingCount || byName(a, b),
  'name-asc': byName,
  'name-desc': (a, b) => byName(b, a),
}

export function sortIngredients(entries: readonly IngredientEntry[], sortKey: SortKey): IngredientEntry[] {
  return [...entries].sort(comparators[sortKey])
}

/** Groups entries by taste family, keeping their order and skipping empty families */
export function groupByTaste(entries: readonly IngredientEntry[]): TasteGroup[] {
  return TASTE_FAMILIES
    .map((taste) => ({
      taste,
      entries: entries.filter(({ ingredient }) => ingredient.taste === taste),
    }))
    .filter((group) => group.entries.length > 0)
}

/** How many entries belong to each taste family */
export function countByTaste(entries: readonly IngredientEntry[]): Record<TasteFamily, number> {
  const counts = Object.fromEntries(TASTE_FAMILIES.map((taste) => [taste, 0])) as Record<TasteFamily, number>
  for (const { ingredient } of entries) {
    counts[ingredient.taste] += 1
  }
  return counts
}

export function countEntries(groups: readonly TasteGroup[]): number {
  return groups.reduce((total, group) => total + group.entries.length, 0)
}
