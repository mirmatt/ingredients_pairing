import { useMemo, useState } from 'react'

import { getCuisine, getIngredient } from '@/data'
import {
  countByTaste,
  countEntries,
  filterIngredients,
  getCuisineIngredients,
  getPairingSuggestions,
  groupByTaste,
  sortIngredients,
  type IngredientFilters,
} from '@/lib/pairings'
import type { TasteFamily } from '@/lib/tastes'
import type { MatchMode, SortKey } from '@/lib/types'

const DEFAULT_FILTERS: IngredientFilters = { query: '', tastes: [] }
const DEFAULT_SORT_KEY: SortKey = 'best-match'

/**
 * All the state of the pairing explorer, plus the lists derived from it.
 * Derived data is computed during render, never synced through effects.
 */
export function usePairingExplorer() {
  const [cuisineId, setCuisineId] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [filters, setFilters] = useState<IngredientFilters>(DEFAULT_FILTERS)
  const [sortKey, setSortKey] = useState<SortKey>(DEFAULT_SORT_KEY)
  const [matchMode, setMatchMode] = useState<MatchMode>('any')

  const cuisine = cuisineId ? getCuisine(cuisineId) : undefined

  /** Number of ingredients of each taste family in the cuisine, before filtering */
  const tasteCounts = useMemo(
    () => countByTaste(cuisine ? getCuisineIngredients(cuisine) : []),
    [cuisine],
  )

  const ingredientGroups = useMemo(() => {
    if (!cuisine) return []
    const entries = filterIngredients(getCuisineIngredients(cuisine), filters)
    return groupByTaste(sortIngredients(entries, sortKey))
  }, [cuisine, filters, sortKey])

  const pairingGroups = useMemo(() => {
    if (!cuisine) return []
    const entries = filterIngredients(getPairingSuggestions(cuisine, selectedIds, matchMode), filters)
    return groupByTaste(sortIngredients(entries, sortKey))
  }, [cuisine, selectedIds, matchMode, filters, sortKey])

  const selectedIngredients = selectedIds.map(getIngredient)
  const ingredientCount = countEntries(ingredientGroups)
  const pairingCount = countEntries(pairingGroups)

  /** Taste filters and a non-default sort: the settings tucked away in the filters panel */
  const activeFilterCount = filters.tastes.length + (sortKey === DEFAULT_SORT_KEY ? 0 : 1)
  const hasActiveFilters = filters.query !== '' || activeFilterCount > 0

  function selectCuisine(id: string) {
    if (id === cuisineId) return
    setCuisineId(id)
    // The previous selection may not exist in the new cuisine
    setSelectedIds([])
  }

  function toggleIngredient(id: string) {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((selectedId) => selectedId !== id)
      }
      return [...current, id]
    })
  }

  function clearSelection() {
    setSelectedIds([])
  }

  function setQuery(query: string) {
    setFilters((current) => ({ ...current, query }))
  }

  function setTastes(tastes: TasteFamily[]) {
    setFilters((current) => ({ ...current, tastes }))
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS)
    setSortKey(DEFAULT_SORT_KEY)
  }

  return {
    cuisine,
    selectedIds,
    selectedIngredients,
    ingredientGroups,
    ingredientCount,
    pairingGroups,
    pairingCount,
    tasteCounts,
    filters,
    sortKey,
    matchMode,
    activeFilterCount,
    hasActiveFilters,
    selectCuisine,
    toggleIngredient,
    clearSelection,
    setQuery,
    setTastes,
    setSortKey,
    setMatchMode,
    resetFilters,
  }
}

export type PairingExplorer = ReturnType<typeof usePairingExplorer>
